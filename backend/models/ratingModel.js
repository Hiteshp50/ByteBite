import mongoose from 'mongoose';

const ratingSchema = mongoose.Schema({
    user: { 
        type: mongoose.Schema.Types.ObjectId, 
        required: true, 
        ref: 'User' 
    },
    order: { 
        type: mongoose.Schema.Types.ObjectId, 
        required: true, 
        ref: 'Order' 
    },
    pizza: { 
        type: mongoose.Schema.Types.ObjectId, 
        required: true, 
        ref: 'Pizza' 
    },
    rating: { 
        type: Number, 
        required: true, 
        min: 1, 
        max: 5 
    },
    feedback: { 
        type: String, 
        required: true,
        maxlength: 500 
    },
    orderItemName: { 
        type: String, 
        required: true 
    },
    orderItemImage: { 
        type: String, 
        required: true 
    }
}, { timestamps: true });

ratingSchema.index({ user: 1, order: 1, pizza: 1 }, { unique: true });

export default Rating = mongoose.model('Rating', ratingSchema); 