import React from 'react';
import { Card } from '../ui/Card';
import { RiArrowUpLine, RiArrowDownLine } from 'react-icons/ri';

interface StatsCardProps {
    title: string;
    value: string | number;
    icon: React.ElementType;
    trend?: {
        value: number;
        isPositive: boolean;
    };
    color?: string;
}

export const StatsCard = ({ title, value, icon: Icon, trend, color = 'bg-blue-500' }: StatsCardProps) => {
    return (
        <Card className="hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
                    <div className="flex items-baseline mt-2">
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{value}</h3>
                    </div>
                </div>
                <div className={`p-3 rounded-lg ${color} bg-opacity-10 dark:bg-opacity-20`}>
                    <Icon className={`text-xl ${color.replace('bg-', 'text-')}`} />
                </div>
            </div>

            {trend && (
                <div className="flex items-center mt-4">
                    <div className={`flex items-center text-sm font-medium ${trend.isPositive ? 'text-green-600' : 'text-red-600'}`}>
                        {trend.isPositive ? <RiArrowUpLine className="mr-1" /> : <RiArrowDownLine className="mr-1" />}
                        {Math.abs(trend.value)}%
                    </div>
                    <span className="text-sm text-gray-500 ml-2">from last month</span>
                </div>
            )}
        </Card>
    );
};
