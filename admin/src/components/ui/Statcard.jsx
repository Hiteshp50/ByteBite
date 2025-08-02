import React from 'react';

const StatCard = ({ title, value, icon, color }) => (
    <div className="bg-surface p-6 rounded-lg shadow flex items-center space-x-4">
        <div className={`p-3 rounded-full ${color}`}>{icon}</div>
        <div>
            <p className="text-sm text-subtle font-medium">{title}</p>
            <p className="text-2xl font-bold text-secondary">{value}</p>
        </div>
    </div>
);
export default StatCard;