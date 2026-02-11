'use client';

import {
    Mail,
    Phone,
    MessageSquare,
    Video,
    Calendar,
    Clock,
    ChevronDown
} from 'lucide-react';
import { Interaction } from '@/utils/dummy-data';
import { cn } from '@/lib/utils';

const ICON_MAP = {
    'Email': Mail,
    'Call': Phone,
    'Meeting': Video,
    'Note': MessageSquare,
};

const COLOR_MAP = {
    'Email': 'bg-blue-500',
    'Call': 'bg-emerald-500',
    'Meeting': 'bg-indigo-500',
    'Note': 'bg-amber-500',
};

export function InteractionHistory({ interactions }: { interactions: Interaction[] }) {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold">Activity History</h3>
                <button className="text-sm font-medium text-primary hover:underline flex items-center gap-1">
                    Recent First <ChevronDown className="w-4 h-4" />
                </button>
            </div>

            <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px before:h-full before:w-0.5 before:bg-gradient-to-b before:from-border before:via-border before:to-transparent">
                {interactions.length > 0 ? interactions.map((interaction, i) => {
                    const Icon = ICON_MAP[interaction.type];
                    return (
                        <div key={interaction.id} className="relative flex items-start gap-6 group">
                            <div className={cn(
                                "absolute left-0 w-10 h-10 rounded-full flex items-center justify-center text-white shadow-lg ring-4 ring-background z-10",
                                COLOR_MAP[interaction.type]
                            )}>
                                <Icon className="w-5 h-5" />
                            </div>

                            <div className="flex-1 bg-card border border-border rounded-xl p-5 ml-12 hover:shadow-md transition-shadow">
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center gap-2">
                                        <span className="font-bold text-sm">{interaction.type}</span>
                                        <span className="text-xs text-muted-foreground">•</span>
                                        <span className="text-xs text-muted-foreground font-medium">{interaction.user}</span>
                                    </div>
                                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                        <Clock className="w-3.5 h-3.5" />
                                        {interaction.date}
                                    </div>
                                </div>
                                <p className="text-sm text-foreground leading-relaxed italic text-stone-600">
                                    &quot;{interaction.content}&quot;
                                </p>

                                <div className="mt-4 pt-4 border-t border-border flex items-center gap-4">
                                    <button className="text-xs font-bold text-primary hover:underline">View Details</button>
                                    <button className="text-xs font-bold text-muted-foreground hover:text-foreground">Reply</button>
                                </div>
                            </div>
                        </div>
                    );
                }) : (
                    <div className="pl-16 py-8 text-center bg-secondary/20 rounded-xl border border-dashed border-border">
                        <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-20" />
                        <p className="text-muted-foreground font-medium">No recorded interactions yet.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
