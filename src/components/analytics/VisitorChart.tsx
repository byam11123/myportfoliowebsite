import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useTheme } from '@/context/ThemeContext';

interface VisitorChartProps {
    data: { date: string; visitors: number }[];
}

export const VisitorChart = ({ data }: VisitorChartProps) => {
    const { mode } = useTheme();

    const isDark = mode === 'dark';

    return (
        <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <defs>
                        <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#ea580c" stopOpacity={0.8} />
                            <stop offset="95%" stopColor="#ea580c" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? '#374151' : '#e5e7eb'} />
                    <XAxis
                        dataKey="date"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: isDark ? '#9ca3af' : '#6b7280', fontSize: 12 }}
                        tickFormatter={(value) => {
                            const date = new Date(value);
                            return `Dec ${date.getDate()}`;
                        }}
                        dy={10}
                    />
                    <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: isDark ? '#9ca3af' : '#6b7280', fontSize: 12 }}
                    />
                    <Tooltip
                        contentStyle={{
                            backgroundColor: isDark ? '#1f2937' : '#ffffff',
                            borderColor: isDark ? '#374151' : '#e5e7eb',
                            color: isDark ? '#f3f4f6' : '#111827',
                            borderRadius: '0.5rem',
                        }}
                        itemStyle={{ color: '#ea580c' }}
                    />
                    <Area
                        type="monotone"
                        dataKey="visitors"
                        stroke="#ea580c"
                        fillOpacity={1}
                        fill="url(#colorVisitors)"
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};
