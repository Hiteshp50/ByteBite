import mongoose from 'mongoose';

const pizzaSchema = mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    image: { type: String, required: true },
    price: { type: Number, required: true },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    numReviews: { type: Number, default: 0 },
    lastRated: { type: Date },
    ratingDistribution: {
        5: { type: Number, default: 0 },
        4: { type: Number, default: 0 },
        3: { type: Number, default: 0 },
        2: { type: Number, default: 0 },
        1: { type: Number, default: 0 }
    },
    trendingScore: { type: Number, default: 0 }, // Calculated score for trending
}, { timestamps: true });

const Pizza = mongoose.model('Pizza', pizzaSchema);
export default Pizza;