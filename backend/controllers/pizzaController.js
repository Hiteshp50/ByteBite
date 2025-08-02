import Pizza from '../models/pizzaModel.js';

export const getPizzas = async (req, res) => {
  try {
    const pizzas = await Pizza.find({});
    res.json(pizzas);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};


const calculateTrendingScore = (rating, numReviews, lastRated) => {
  const now = new Date();
  const daysSinceLastRating = lastRated ? (now - new Date(lastRated)) / (1000 * 60 * 60 * 24) : 30;
  
  let score = (rating * 0.6) + (Math.min(numReviews / 10, 5) * 0.4);
  
  if (daysSinceLastRating <= 7) {
    score += 0.5;
  }
  
  if (numReviews >= 20) {
    score += 0.3;
  }
  
  return Math.round(score * 100) / 100;
};

export const getTrendingPizzas = async (req, res) => {
  try {
    const { limit = 8, minReviews = 1 } = req.query;
    
    let trendingPizzas = await Pizza.find({ 
      rating: { $gt: 0 },
      numReviews: { $gte: parseInt(minReviews) }
    }).sort({ rating: -1, numReviews: -1 });
    
    trendingPizzas = trendingPizzas.map(pizza => {
      const trendingScore = calculateTrendingScore(
        pizza.rating, 
        pizza.numReviews, 
        pizza.lastRated
      );
      return { ...pizza.toObject(), trendingScore };
    }).sort((a, b) => b.trendingScore - a.trendingScore);
    
    if (trendingPizzas.length === 0) {
      const popularPizzas = await Pizza.find({})
        .sort({ numReviews: -1, rating: -1 })
        .limit(parseInt(limit));
      
      return res.json(popularPizzas);
    }
    
    res.json(trendingPizzas.slice(0, parseInt(limit)));
  } catch (error) {
    console.error('Error fetching trending pizzas:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const getPizzaById = async (req, res) => {
  try {
    const pizza = await Pizza.findById(req.params.id);
    if (pizza) {
      res.json(pizza);
    } else {
      res.status(404).json({ message: 'Pizza not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const createPizza = async (req, res) => {
    const { name, description, price, image } = req.body;
    const pizza = new Pizza({
        name,
        description,
        price,
        image,
    });
    const createdPizza = await pizza.save();
    res.status(201).json(createdPizza);
};

export const updatePizza = async (req, res) => {
    const { name, description, price, image } = req.body;
    const pizza = await Pizza.findById(req.params.id);

    if (pizza) {
        pizza.name = name;
        pizza.description = description;
        pizza.price = price;
        pizza.image = image;
        const updatedPizza = await pizza.save();
        res.json(updatedPizza);
    } else {
        res.status(404).json({ message: 'Pizza not found' });
    }
};


export const deletePizza = async (req, res) => {
    const pizza = await Pizza.findById(req.params.id);
    if (pizza) {
        await pizza.deleteOne();
        res.json({ message: 'Pizza removed' });
    } else {
        res.status(404).json({ message: 'Pizza not found' });
    }
};