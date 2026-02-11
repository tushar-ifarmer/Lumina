'use client';

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    LineChart,
    Line,
    Legend
} from 'recharts';
import {
    TrendingUp,
    Users,
    DollarSign,
    Target,
    Download,
    Calendar,
    Filter
} from 'lucide-react';
import { PageTransition, FadeIn } from '@/components/animation-wrapper';
import { formatCurrency } from '@/lib/utils';

const SOURCE_DATA = [
    { name: 'Organic', value: 400 },
    { name: 'Direct', value: 300 },
    { name: 'Referral', value: 200 },
    { name: 'Social', value: 100 },
];

const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f43f5e'];

const PERFORMANCE_DATA = [
    { name: 'Week 1', leads: 40, deals: 24, revenue: 24000 },
    { name: 'Week 2', leads: 30, deals: 13, revenue: 13980 },
    { name: 'Week 3', leads: 20, deals: 38, revenue: 38000 },
    { name: 'Week 4', leads: 27, deals: 39, revenue: 39080 },
    { name: 'Week 5', leads: 18, deals: 48, revenue: 48000 },
    { name: 'Week 6', leads: 23, deals: 38, revenue: 38000 },
];

export default function AnalyticsPage() {
    return (
        <PageTransition>
            <div className="space-y-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Analytics & Intelligence</h1>
                        <p className="text-muted-foreground mt-1">Deep insights into your sales performance and customer trends.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-xl bg-card hover:bg-secondary transition-colors text-sm font-bold">
                            <Calendar className="w-4 h-4" />
                            Last 30 Days
                        </button>
                        <button className="bg-primary text-primary-foreground px-4 py-2 rounded-xl font-bold flex items-center gap-2 hover:opacity-90 transition-opacity shadow-lg shadow-primary/20 text-sm">
                            <Download className="w-4 h-4" />
                            Export Report
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <FadeIn delay={0.1}>
                        <div className="bg-card border border-border rounded-2xl p-6 shadow-sm flex flex-col items-center text-center space-y-2">
                            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-2">
                                <TrendingUp className="w-6 h-6 text-primary" />
                            </div>
                            <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Average Deal Value</p>
                            <h2 className="text-3xl font-bold">{formatCurrency(12450)}</h2>
                            <p className="text-xs text-emerald-500 font-bold">+5.4% from last month</p>
                        </div>
                    </FadeIn>
                    <FadeIn delay={0.2}>
                        <div className="bg-card border border-border rounded-2xl p-6 shadow-sm flex flex-col items-center text-center space-y-2">
                            <div className="w-12 h-12 bg-emerald-500/10 rounded-full flex items-center justify-center mb-2">
                                <Users className="w-6 h-6 text-emerald-500" />
                            </div>
                            <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Customer LTV</p>
                            <h2 className="text-3xl font-bold">{formatCurrency(85000)}</h2>
                            <p className="text-xs text-emerald-500 font-bold">+12.1% growth</p>
                        </div>
                    </FadeIn>
                    <FadeIn delay={0.3}>
                        <div className="bg-card border border-border rounded-2xl p-6 shadow-sm flex flex-col items-center text-center space-y-2">
                            <div className="w-12 h-12 bg-amber-500/10 rounded-full flex items-center justify-center mb-2">
                                <Target className="w-6 h-6 text-amber-500" />
                            </div>
                            <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Lead to Win Ratio</p>
                            <h2 className="text-3xl font-bold">18.4%</h2>
                            <p className="text-xs text-destructive font-bold">-1.2% this week</p>
                        </div>
                    </FadeIn>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <FadeIn delay={0.4}>
                        <div className="bg-card border border-border rounded-2xl p-8 shadow-sm h-full">
                            <h3 className="text-lg font-bold mb-8">Revenue vs Leads Trend</h3>
                            <div className="h-[300px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={PERFORMANCE_DATA}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                        <XAxis
                                            dataKey="name"
                                            axisLine={false}
                                            tickLine={false}
                                            tick={{ fill: '#64748b', fontSize: 12 }}
                                        />
                                        <YAxis
                                            axisLine={false}
                                            tickLine={false}
                                            tick={{ fill: '#64748b', fontSize: 12 }}
                                        />
                                        <Tooltip
                                            contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px' }}
                                        />
                                        <Legend />
                                        <Line type="monotone" dataKey="leads" stroke="#6366f1" strokeWidth={3} dot={{ r: 4, fill: '#6366f1' }} activeDot={{ r: 6 }} />
                                        <Line type="monotone" dataKey="deals" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981' }} activeDot={{ r: 6 }} />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </FadeIn>

                    <FadeIn delay={0.5}>
                        <div className="bg-card border border-border rounded-2xl p-8 shadow-sm h-full">
                            <h3 className="text-lg font-bold mb-8">Lead Source Distribution</h3>
                            <div className="h-[300px] flex items-center justify-center">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={SOURCE_DATA}
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={80}
                                            outerRadius={120}
                                            paddingAngle={8}
                                            dataKey="value"
                                            cornerRadius={4}
                                        >
                                            {SOURCE_DATA.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                            ))}
                                        </Pie>
                                        <Tooltip
                                            contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px' }}
                                        />
                                        <Legend verticalAlign="bottom" height={36} />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </FadeIn>
                </div>
            </div>
        </PageTransition>
    );
}
