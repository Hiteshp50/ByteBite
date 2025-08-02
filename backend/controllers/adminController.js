import Order from '../models/orderModel.js';
import User from '../models/userModel.js';
import Pizza from '../models/pizzaModel.js';


const getDashboardStats = async (req, res) => {
    try {
        const totalOrders = await Order.countDocuments({});
        const totalCustomers = await User.countDocuments({ isAdmin: false });
        const totalPizzas = await Pizza.countDocuments({});

        
        const totalSalesResult = await Order.aggregate([
            { $group: { _id: null, totalSales: { $sum: '$totalPrice' } } },
        ]);
        const totalSales = totalSalesResult.length > 0 ? totalSalesResult[0].totalSales : 0;
        
        const recentOrders = await Order.find({}).sort({ createdAt: -1 }).limit(5).populate('user', 'name');

        
        const oneYearAgo = new Date();
        oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);

        const monthlySales = await Order.aggregate([
            { $match: { createdAt: { $gte: oneYearAgo } } },
            {
                $group: {
                    _id: { year: { $year: '$createdAt' }, month: { $month: '$createdAt' } },
                    total: { $sum: '$totalPrice' },
                },
            },
            { $sort: { '_id.year': 1, '_id.month': 1 } },
        ]);

        res.json({
            totalOrders,
            totalCustomers,
            totalPizzas,
            totalSales,
            recentOrders,
            monthlySales, 
        });
    } catch (error) {
        console.error(error); 
        res.status(500).json({ message: 'Server Error' });
    }
};

export { getDashboardStats };