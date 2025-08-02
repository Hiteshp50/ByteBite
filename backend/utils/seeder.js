import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDB from '../config/db.js';
import Pizza from '../models/pizzaModel.js';
import Rating from '../models/ratingModel.js';
import User from '../models/userModel.js';

dotenv.config();
connectDB();

const pizzas = [
  {
    name: 'Classic Margherita',
    description: 'A timeless classic with rich tomato sauce, fresh mozzarella, and aromatic basil on a crispy crust.',
    price: 299.99,
    image: 'https://images.unsplash.com/photo-1598021680925-92e3415c4544?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1760&q=80',
    rating: 4.8,
    numReviews: 156
  },
  {
    name: 'Pepperoni Power',
    description: 'Loaded with spicy pepperoni slices and gooey mozzarella cheese for a powerful flavor punch.',
    price: 349.99,
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1780&q=80',
    rating: 4.9,
    numReviews: 203
  },
  {
    name: 'BBQ Chicken Feast',
    description: 'Tangy BBQ sauce base, topped with grilled chicken, red onions, and cilantro. A savory delight.',
    price: 399.99,
    image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80',
    rating: 4.7,
    numReviews: 134
  },
  {
    name: 'Veggie Supreme',
    description: 'A garden on a pizza! Piled high with bell peppers, olives, onions, mushrooms, and fresh tomatoes.',
    price: 379.99,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1981&q=80',
    rating: 4.6,
    numReviews: 98
  },
  {
    name: 'Spicy Hawaiian',
    description: 'A controversial but delicious mix of sweet pineapple, savory ham, and a spicy kick of jalapeños.',
    price: 369.99,
    image: 'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1887&q=80',
    rating: 4.5,
    numReviews: 87
  },
  {
    name: 'Supreme Deluxe',
    description: 'The ultimate pizza experience with pepperoni, sausage, mushrooms, bell peppers, onions, and olives.',
    price: 459.99,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80',
    rating: 4.4,
    numReviews: 76
  },
  {
    name: 'Buffalo Chicken',
    description: 'Spicy buffalo sauce, grilled chicken, red onions, and ranch drizzle for a bold flavor experience.',
    price: 429.99,
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80',
    rating: 4.3,
    numReviews: 65
  },
  {
    name: 'Mediterranean',
    description: 'Fresh feta cheese, olives, sun-dried tomatoes, and artichoke hearts on a crispy thin crust.',
    price: 389.99,
    image: 'https://images.unsplash.com/photo-1565299624942-b15ea0b6c2c5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80',
    rating: 4.2,
    numReviews: 54
  }
];


const importData = async () => {
  try {
    // Clear existing data
    await Pizza.deleteMany();
    await Rating.deleteMany();

    // Insert new data
    const createdPizzas = await Pizza.insertMany(pizzas);
    console.log('Pizzas imported!');

    // Create sample ratings for trending data
    await createSampleRatings(createdPizzas);
    console.log('Sample ratings created!');

    console.log('All Data Imported! ');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
};

const createSampleRatings = async (pizzas) => {
  // Create a sample user for ratings
  let sampleUser = await User.findOne({ email: 'sample@example.com' });
  if (!sampleUser) {
    sampleUser = new User({
      name: 'Sample User',
      email: 'sample@example.com',
      password: 'password123'
    });
    await sampleUser.save();
  }

  // Create sample ratings for each pizza
  const ratings = [];
  for (let i = 0; i < pizzas.length; i++) {
    const pizza = pizzas[i];
    const numRatings = Math.floor(Math.random() * 20) + 5; // 5-25 ratings per pizza
    
    for (let j = 0; j < numRatings; j++) {
      const rating = Math.floor(Math.random() * 5) + 1; // 1-5 stars
      const feedbacks = [
        'Amazing pizza! Highly recommended.',
        'Great taste and quality.',
        'Good pizza, would order again.',
        'Decent pizza, could be better.',
        'Not bad, but could improve.'
      ];
      
      ratings.push({
        user: sampleUser._id,
        order: new mongoose.Types.ObjectId(), // Sample order ID
        pizza: pizza._id,
        rating: rating,
        feedback: feedbacks[rating - 1],
        orderItemName: pizza.name,
        orderItemImage: pizza.image
      });
    }
  }

  await Rating.insertMany(ratings);
  
  // Update pizza ratings after creating sample ratings
  for (const pizza of pizzas) {
    const pizzaRatings = await Rating.find({ pizza: pizza._id });
    const totalRating = pizzaRatings.reduce((sum, r) => sum + r.rating, 0);
    const averageRating = totalRating / pizzaRatings.length;
    
    const ratingDistribution = {
      5: pizzaRatings.filter(r => r.rating === 5).length,
      4: pizzaRatings.filter(r => r.rating === 4).length,
      3: pizzaRatings.filter(r => r.rating === 3).length,
      2: pizzaRatings.filter(r => r.rating === 2).length,
      1: pizzaRatings.filter(r => r.rating === 1).length
    };

    await Pizza.findByIdAndUpdate(pizza._id, {
      rating: Math.round(averageRating * 10) / 10,
      numReviews: pizzaRatings.length,
      lastRated: new Date(),
      ratingDistribution: ratingDistribution
    });
  }
};

const destroyData = async () => {
  try {
    await Pizza.deleteMany();
    console.log('Data Destroyed!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
};

// Check for command line arguments
if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}