'use client';

import {
    Briefcase,
    Plus,
    MoreHorizontal,
    DollarSign,
    Calendar,
    Layers
} from 'lucide-react';
import { DEALS, CONTACTS } from '@/utils/dummy-data';
import { formatCurrency, cn } from '@/lib/utils';

const STAGES = [
    { name: 'Lead', color: 'bg-slate-500' },
    { name: 'Qualified', color: 'bg-amber-500' },
    { name: 'Proposal', color: 'bg-indigo-500' },
    { name: 'Negotiation', color: 'bg-blue-500' },
    { name: 'Closed Won', color: 'bg-emerald-500' },
];

export default function DealsPage() {
    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Deal Pipeline</h1>
                    <p className="text-muted-foreground mt-1">Track and manage your sales opportunities.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg bg-card hover:bg-secondary transition-colors">
                        <Layers className="w-4 h-4" />
                        <span>Customize Stages</span>
                    </button>
                    <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium flex items-center gap-2 hover:opacity-90 transition-opacity">
                        <Plus className="w-4 h-4" />
                        New Deal
                    </button>
                </div>
            </div>

            <div className="flex gap-6 overflow-x-auto pb-6">
                {STAGES.map((stage) => {
                    const stageDeals = DEALS.filter(deal => deal.stage === stage.name);
                    const totalValue = stageDeals.reduce((sum, deal) => sum + deal.value, 0);

                    return (
                        <div key={stage.name} className="flex-shrink-0 w-80 space-y-4">
                            <div className="flex items-center justify-between px-2">
                                <div className="flex items-center gap-2">
                                    <span className={cn("w-2.5 h-2.5 rounded-full", stage.color)}></span>
                                    <h3 className="font-bold text-sm uppercase tracking-wider">{stage.name}</h3>
                                    <span className="text-xs font-medium text-muted-foreground bg-secondary px-2 py-0.5 rounded-full">
                                        {stageDeals.length}
                                    </span>
                                </div>
                                <p className="text-xs font-bold text-muted-foreground">{formatCurrency(totalValue)}</p>
                            </div>

                            <div className="space-y-4 h-full min-h-[500px]">
                                {stageDeals.map((deal) => {
                                    const contact = CONTACTS.find(c => c.id === deal.contactId);
                                    return (
                                        <div key={deal.id} className="bg-card border border-border rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow cursor-grab group">
                                            <div className="flex items-start justify-between mb-3">
                                                <h4 className="font-bold text-sm group-hover:text-primary transition-colors">{deal.title}</h4>
                                                <button className="text-muted-foreground hover:text-foreground">
                                                    <MoreHorizontal className="w-4 h-4" />
                                                </button>
                                            </div>

                                            <div className="space-y-3">
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center gap-1.5 text-sm font-bold text-foreground">
                                                        <DollarSign className="w-3.5 h-3.5" />
                                                        {formatCurrency(deal.value)}
                                                    </div>
                                                    <div className="text-[10px] font-bold text-muted-foreground bg-secondary px-1.5 py-0.5 rounded">
                                                        {deal.probability}%
                                                    </div>
                                                </div>

                                                <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border">
                                                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-[10px] font-bold text-primary">
                                                        {contact?.name.charAt(0)}
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <p className="text-[11px] font-medium truncate">{contact?.name}</p>
                                                        <p className="text-[10px] text-muted-foreground truncate">{contact?.company}</p>
                                                    </div>
                                                    <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                                                        <Calendar className="w-3 h-3" />
                                                        {deal.createdAt.split('-').slice(1).join('/')}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                                <button className="w-full py-3 border-2 border-dashed border-border rounded-xl text-muted-foreground hover:border-primary/50 hover:text-primary transition-all text-sm font-medium flex items-center justify-center gap-2">
                                    <Plus className="w-4 h-4" />
                                    Add Card
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
