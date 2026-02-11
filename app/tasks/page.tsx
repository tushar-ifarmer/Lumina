'use client';

import {
    Plus,
    Calendar,
    MoreVertical,
    CheckCircle2,
    Circle
} from 'lucide-react';
import { TASKS } from '@/utils/dummy-data';
import { cn } from '@/lib/utils';

export default function TasksPage() {
    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Tasks</h1>
                    <p className="text-muted-foreground mt-1">Stay on top of your daily activities.</p>
                </div>
                <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium flex items-center gap-2 hover:opacity-90 transition-opacity">
                    <Plus className="w-4 h-4" />
                    Add Task
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                <div className="lg:col-span-3 space-y-4">
                    <div className="flex items-center gap-4 mb-6 border-b border-border pb-4">
                        <button className="text-sm font-bold border-b-2 border-primary pb-4 text-foreground">All Tasks</button>
                        <button className="text-sm font-medium text-muted-foreground pb-4 hover:text-foreground">Today</button>
                        <button className="text-sm font-medium text-muted-foreground pb-4 hover:text-foreground">Upcoming</button>
                        <button className="text-sm font-medium text-muted-foreground pb-4 hover:text-foreground">Completed</button>
                    </div>

                    <div className="space-y-3">
                        {TASKS.map((task) => (
                            <div key={task.id} className="flex items-center justify-between p-4 bg-card border border-border rounded-xl hover:shadow-md transition-shadow group">
                                <div className="flex items-center gap-4">
                                    <button className="text-muted-foreground hover:text-primary transition-colors">
                                        {task.status === 'Completed' ? (
                                            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                                        ) : (
                                            <Circle className="w-5 h-5" />
                                        )}
                                    </button>
                                    <div>
                                        <h4 className={cn(
                                            "font-semibold text-sm",
                                            task.status === 'Completed' && "text-muted-foreground line-through decoration-muted-foreground/50"
                                        )}>
                                            {task.title}
                                        </h4>
                                        <div className="flex items-center gap-4 mt-1">
                                            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                                <Calendar className="w-3.5 h-3.5" />
                                                {task.dueDate}
                                            </div>
                                            <span className={cn(
                                                "text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider",
                                                task.priority === 'High' ? "bg-destructive/10 text-destructive" :
                                                    task.priority === 'Medium' ? "bg-amber-500/10 text-amber-500" :
                                                        "bg-blue-500/10 text-blue-500"
                                            )}>
                                                {task.priority} Priority
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <button className="text-muted-foreground hover:text-foreground lg:opacity-0 group-hover:opacity-100 transition-opacity">
                                    <MoreVertical className="w-5 h-5" />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="bg-card border border-border rounded-xl p-6">
                        <h3 className="font-bold text-sm uppercase tracking-wider mb-4">Task Stats</h3>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-muted-foreground">Completion Rate</span>
                                <span className="text-sm font-bold">68%</span>
                            </div>
                            <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                                <div className="h-full bg-primary" style={{ width: '68%' }} />
                            </div>
                            <div className="grid grid-cols-2 gap-4 pt-2">
                                <div>
                                    <p className="text-xs text-muted-foreground italic">Pending</p>
                                    <p className="text-xl font-bold">12</p>
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground italic">Overdue</p>
                                    <p className="text-xl font-bold text-destructive">4</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-indigo-600 rounded-xl p-6 text-white text-center space-y-4 shadow-lg shadow-indigo-500/20">
                        <p className="text-sm font-medium opacity-90">Keep it up! you&apos;re on a 5-day productive streak.</p>
                        <button className="w-full py-2 bg-white text-indigo-600 rounded-lg font-bold text-sm hover:bg-opacity-90 transition-opacity">
                            Review Productivity
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
