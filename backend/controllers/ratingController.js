import Rating from '../models/ratingModel.js';
import Pizza from '../models/pizzaModel.js';
import Order from '../models/orderModel.js';

export const createRating = async (req, res) => {
    try {
        const { orderId, pizzaId, rating, feedback, orderItemName, orderItemImage } = req.body;

        const order = await Order.findById(orderId);
        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        if (order.user.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        if (order.status !== 'Delivered') {
            return res.status(400).json({ message: 'Can only rate delivered orders' });
        }

        const existingRating = await Rating.findOne({
            user: req.user._id,
            order: orderId,
            pizza: pizzaId
        });

        if (existingRating) {
            return res.status(400).json({ message: 'You have already rated this item' });
        }

        const newRating = new Rating({
            user: req.user._id,
            order: orderId,
            pizza: pizzaId,
            rating,
            feedback,
            orderItemName,
            orderItemImage
        });

        const savedRating = await newRating.save();

        const pizzaRatings = await Rating.find({ pizza: pizzaId });
        const totalRating = pizzaRatings.reduce((sum, r) => sum + r.rating, 0);
        const averageRating = totalRating / pizzaRatings.length;

        const ratingDistribution = {
            5: pizzaRatings.filter(r => r.rating === 5).length,
            4: pizzaRatings.filter(r => r.rating === 4).length,
            3: pizzaRatings.filter(r => r.rating === 3).length,
            2: pizzaRatings.filter(r => r.rating === 2).length,
            1: pizzaRatings.filter(r => r.rating === 1).length
        };

        await Pizza.findByIdAndUpdate(pizzaId, {
            rating: Math.round(averageRating * 10) / 10, 
            numReviews: pizzaRatings.length,
            lastRated: new Date(),
            ratingDistribution: ratingDistribution
        });

        console.log(`Updated pizza ${pizzaId} rating to ${averageRating} with ${pizzaRatings.length} reviews`);

        res.status(201).json(savedRating);
    } catch (error) {
        console.error('Error creating rating:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

export const getOrderRatings = async (req, res) => {
    try {
        const { orderId } = req.params;

        
        const order = await Order.findById(orderId);
        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        if (order.user.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        const ratings = await Rating.find({ order: orderId }).populate('pizza', 'name image');
        res.json(ratings);
    } catch (error) {
        console.error('Error fetching order ratings:', error);
        res.status(500).json({ message: 'Server error' });
    }
};


export const getPizzaRatings = async (req, res) => {
    try {
        const { pizzaId } = req.params;
        const ratings = await Rating.find({ pizza: pizzaId })
            .populate('user', 'name')
            .sort({ createdAt: -1 });
        res.json(ratings);
    } catch (error) {
        console.error('Error fetching pizza ratings:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

export const getRatingStats = async (req, res) => {
    try {
        const stats = await Rating.aggregate([
            {
                $group: {
                    _id: '$pizza',
                    totalRatings: { $sum: 1 },
                    averageRating: { $avg: '$rating' },
                    ratingDistribution: {
                        $push: '$rating'
                    }
                }
            },
            {
                $lookup: {
                    from: 'pizzas',
                    localField: '_id',
                    foreignField: '_id',
                    as: 'pizzaInfo'
                }
            },
            {
                $unwind: '$pizzaInfo'
            },
            {
                $project: {
                    pizzaName: '$pizzaInfo.name',
                    pizzaImage: '$pizzaInfo.image',
                    totalRatings: 1,
                    averageRating: { $round: ['$averageRating', 1] },
                    ratingDistribution: 1
                }
            },
            {
                $sort: { averageRating: -1, totalRatings: -1 }
            }
        ]);

        res.json(stats);
    } catch (error) {
        console.error('Error fetching rating stats:', error);
        res.status(500).json({ message: 'Server error' });
    }
}; 