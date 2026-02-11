'use client';

import { useState, use } from 'react';
import Link from 'next/link';
import {
    ArrowLeft,
    Mail,
    Phone,
    MapPin,
    Linkedin,
    Twitter,
    Github,
    Edit2,
    MoreHorizontal,
    Plus,
    History,
    Briefcase,
    FileText,
    PieChart,
    Calendar,
    ExternalLink,
    MessageSquare,
    ChevronRight,
    Globe
} from 'lucide-react';
import { CONTACTS, INTERACTIONS, DEALS } from '@/utils/dummy-data';
import { InteractionHistory } from '@/components/contacts/interaction-history';
import { PageTransition, FadeIn } from '@/components/animation-wrapper';
import { notFound } from 'next/navigation';
import { cn, formatCurrency } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

export default function ContactProfilePage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const contact = CONTACTS.find(c => c.id === id);
    const [activeTab, setActiveTab] = useState<'activity' | 'deals' | 'notes' | 'insights'>('activity');

    if (!contact) notFound();

    const contactInteractions = INTERACTIONS.filter(i => i.contactId === id);
    const contactDeals = DEALS.filter(d => d.contactId === id);

    const tabs = [
        { id: 'activity', label: 'Activity Feed', icon: History },
        { id: 'deals', label: 'Deals', icon: Briefcase },
        { id: 'notes', label: 'Internal Notes', icon: FileText },
        { id: 'insights', label: 'Customer Insights', icon: PieChart },
    ];

    return (
        <PageTransition>
            <div className="max-w-[1400px] mx-auto space-y-8">
                {/* Top Navigation Bar */}
                <div className="flex items-center justify-between pb-2">
                    <div className="flex items-center gap-4 text-sm font-medium">
                        <Link href="/contacts" className="p-2 hover:bg-secondary rounded-lg transition-colors">
                            <ArrowLeft className="w-4 h-4" />
                        </Link>
                        <div className="flex items-center gap-2 text-muted-foreground">
                            <Link href="/contacts" className="hover:text-foreground transition-colors">Contacts</Link>
                            <ChevronRight className="w-4 h-4" />
                            <span className="text-foreground font-bold">{contact.name}</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <button className="px-4 py-2 border border-border rounded-xl bg-card hover:bg-secondary transition-colors text-sm font-bold flex items-center gap-2">
                            <Edit2 className="w-4 h-4" />
                            Edit
                        </button>
                        <button className="bg-primary text-primary-foreground px-5 py-2 rounded-xl font-bold flex items-center gap-2 hover:opacity-90 transition-opacity shadow-lg shadow-primary/20 text-sm">
                            <Plus className="w-4 h-4" />
                            Action
                        </button>
                    </div>
                </div>

                {/* Hero Identity Section */}
                <div className="bg-card border border-border rounded-3xl p-8 shadow-sm">
                    <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
                        <div className="relative group">
                            <div className="w-24 h-24 rounded-2xl overflow-hidden shadow-2xl ring-4 ring-primary/5">
                                <img src={contact.avatar} alt={contact.name} className="w-full h-full object-cover" />
                            </div>
                            <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-emerald-500 border-4 border-card rounded-full shadow-lg" title="Active Customer" />
                        </div>
                        <div className="flex-1 space-y-2">
                            <div className="flex flex-wrap items-center gap-3">
                                <h1 className="text-3xl font-extrabold tracking-tight">{contact.name}</h1>
                                <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-bold uppercase rounded-full tracking-wider">
                                    {contact.status}
                                </span>
                            </div>
                            <p className="text-xl text-muted-foreground font-medium flex items-center gap-2">
                                {contact.role} <span className="text-muted-foreground/30">•</span> {contact.company}
                            </p>
                            <div className="flex flex-wrap gap-4 pt-2">
                                <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-medium">
                                    <Mail className="w-3.5 h-3.5" />
                                    {contact.email}
                                </div>
                                <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-medium">
                                    <Phone className="w-3.5 h-3.5" />
                                    {contact.phone}
                                </div>
                                <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-medium">
                                    <MapPin className="w-3.5 h-3.5" />
                                    {contact.address}
                                </div>
                            </div>
                        </div>
                        <div className="w-full md:w-auto flex gap-4 border-l border-border pl-8 py-2">
                            <div className="text-center px-4">
                                <p className="text-[10px] uppercase font-extrabold text-muted-foreground tracking-widest mb-1">Lifetime Value</p>
                                <p className="text-xl font-bold">{formatCurrency(contactDeals.reduce((s, d) => s + d.value, 0))}</p>
                            </div>
                            <div className="text-center px-4 border-l border-border">
                                <p className="text-[10px] uppercase font-extrabold text-muted-foreground tracking-widest mb-1">Deals</p>
                                <p className="text-xl font-bold">{contactDeals.length}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Content & Sidebar Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

                    {/* Main Body (Left 3/4) */}
                    <div className="lg:col-span-3 space-y-6">

                        {/* Custom Tabs Navigation */}
                        <div className="flex items-center gap-1 bg-secondary/30 p-1.5 rounded-2xl w-fit">
                            {tabs.map((tab) => {
                                const Icon = tab.icon;
                                const isActive = activeTab === tab.id;
                                return (
                                    <button
                                        key={tab.id}
                                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                        onClick={() => setActiveTab(tab.id as any)}
                                        className={cn(
                                            "flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all relative overflow-hidden",
                                            isActive ? "text-primary shadow-sm bg-card" : "text-muted-foreground hover:text-foreground"
                                        )}
                                    >
                                        <Icon className="w-4 h-4" />
                                        {tab.label}
                                        {isActive && (
                                            <motion.div
                                                layoutId="activeTabGlow"
                                                className="absolute inset-0 bg-primary/5"
                                            />
                                        )}
                                    </button>
                                );
                            })}
                        </div>

                        {/* Dynamic Tab Content */}
                        <div className="bg-card border border-border rounded-3xl p-8 shadow-sm min-h-[500px]">
                            <AnimatePresence mode="wait">
                                {activeTab === 'activity' && (
                                    <motion.div
                                        key="activity"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        className="space-y-6"
                                    >
                                        <div className="flex items-center justify-between mb-4">
                                            <h4 className="text-lg font-bold">Latest Interactions</h4>
                                            <button className="text-xs py-2 px-4 bg-primary text-white rounded-lg font-bold shadow-lg shadow-primary/20 hover:opacity-90 transition-opacity">
                                                + New Activity
                                            </button>
                                        </div>
                                        <InteractionHistory interactions={contactInteractions} />
                                    </motion.div>
                                )}

                                {activeTab === 'deals' && (
                                    <motion.div
                                        key="deals"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        className="space-y-6"
                                    >
                                        <h4 className="text-lg font-bold">Associated Deals</h4>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            {contactDeals.map(deal => (
                                                <div key={deal.id} className="p-4 bg-secondary/20 border border-border rounded-2xl group hover:border-primary/50 transition-colors">
                                                    <div className="flex justify-between items-start mb-2">
                                                        <h5 className="font-bold text-sm">{deal.title}</h5>
                                                        <span className="text-xs font-black text-primary">{formatCurrency(deal.value)}</span>
                                                    </div>
                                                    <div className="flex items-center gap-2 mt-3">
                                                        <span className="px-2 py-0.5 bg-card border border-border rounded text-[10px] font-bold">{deal.stage}</span>
                                                        <div className="flex-1 h-1 bg-border rounded-full overflow-hidden">
                                                            <div className="h-full bg-primary" style={{ width: `${deal.probability}%` }} />
                                                        </div>
                                                        <span className="text-[10px] font-medium text-muted-foreground">{deal.probability}%</span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}

                                {activeTab === 'notes' && (
                                    <motion.div
                                        key="notes"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        className="space-y-6"
                                    >
                                        <div className="flex items-center justify-between">
                                            <h4 className="text-lg font-bold text-foreground">Internal Notes</h4>
                                            <Plus className="w-5 h-5 text-muted-foreground cursor-pointer hover:text-primary transition-colors" />
                                        </div>
                                        <div className="space-y-4">
                                            <div className="p-5 bg-amber-50 rounded-2xl border border-amber-100 dark:bg-amber-900/10 dark:border-amber-900/30">
                                                <div className="flex items-center gap-2 mb-2">
                                                    <div className="w-6 h-6 rounded-full bg-amber-200" />
                                                    <span className="text-xs font-bold text-amber-900 dark:text-amber-200">System Intelligence • 2 hours ago</span>
                                                </div>
                                                <p className="text-sm text-amber-900/80 dark:text-amber-200/80 leading-relaxed italic">
                                                    &quot;Client is interested in the new Enterprise SSO module. Schedule a technical deep-dive following the Q1 review.&quot;
                                                </p>
                                            </div>
                                            <div className="p-5 bg-secondary/10 rounded-2xl border border-border flex items-center justify-center text-muted-foreground italic text-xs">
                                                No recent user-added notes.
                                            </div>
                                        </div>
                                    </motion.div>
                                )}

                                {activeTab === 'insights' && (
                                    <motion.div
                                        key="insights"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        className="space-y-8"
                                    >
                                        <div className="grid grid-cols-2 gap-6">
                                            <div className="p-6 bg-indigo-50 dark:bg-indigo-900/10 rounded-3xl space-y-4">
                                                <h5 className="font-bold text-primary flex items-center gap-2">
                                                    <Target className="w-4 h-4" /> Expansion Potential
                                                </h5>
                                                <p className="text-sm text-indigo-900/70 dark:text-indigo-200/70">
                                                    Based on usage patterns, this customer is ready for Tier 3 upgrade.
                                                </p>
                                                <div className="pt-2">
                                                    <button className="text-[10px] font-black uppercase text-white bg-indigo-600 px-4 py-2 rounded-lg">Generate Offer</button>
                                                </div>
                                            </div>
                                            <div className="p-6 bg-emerald-50 dark:bg-emerald-900/10 rounded-3xl space-y-4">
                                                <h5 className="font-bold text-emerald-600 flex items-center gap-2">
                                                    <PieChart className="w-4 h-4" /> Healthy Index
                                                </h5>
                                                <div className="text-3xl font-black text-emerald-700 dark:text-emerald-400">92/100</div>
                                                <p className="text-xs text-emerald-900/60 dark:text-emerald-200/60 font-medium">Top 5% of engaged clients.</p>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* Sticky Sidebar (Right 1/4) */}
                    <div className="space-y-6">
                        <FadeIn delay={0.4} className="sticky top-8">
                            <div className="space-y-6">

                                {/* Contact Card */}
                                <div className="bg-card border border-border rounded-3xl p-6 shadow-sm space-y-6">
                                    <h3 className="font-bold text-sm uppercase tracking-wider text-muted-foreground">General Info</h3>
                                    <div className="space-y-5">
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 bg-secondary rounded-xl flex items-center justify-center text-muted-foreground">
                                                <Globe className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Website</p>
                                                <a href="#" className="text-sm font-semibold hover:underline flex items-center gap-1 group">
                                                    {contact.company.toLowerCase()}.io
                                                    <ExternalLink className="w-3 h-3 text-muted-foreground group-hover:text-primary" />
                                                </a>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 bg-secondary rounded-xl flex items-center justify-center text-muted-foreground">
                                                <MessageSquare className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Preferred Channel</p>
                                                <p className="text-sm font-semibold">Slack Direct</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="pt-6 border-t border-border">
                                        <h4 className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-4">Assigned To</h4>
                                        <div className="flex items-center gap-3 bg-secondary/20 p-3 rounded-2xl">
                                            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-xs font-black text-white">MA</div>
                                            <div>
                                                <p className="text-xs font-bold">Marcus Aoki</p>
                                                <p className="text-[10px] text-muted-foreground">Senior Account Exec</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Social Card */}
                                <div className="bg-card border border-border rounded-3xl p-6 shadow-sm">
                                    <h3 className="font-bold text-sm uppercase tracking-wider text-muted-foreground mb-4">Connect</h3>
                                    <div className="grid grid-cols-3 gap-3">
                                        <button className="flex flex-col items-center gap-2 p-3 bg-secondary/30 rounded-2xl hover:bg-primary/10 hover:text-primary transition-all">
                                            <Linkedin className="w-5 h-5" />
                                            <span className="text-[8px] font-bold uppercase">LinkedIn</span>
                                        </button>
                                        <button className="flex flex-col items-center gap-2 p-3 bg-secondary/30 rounded-2xl hover:bg-sky-50 transition-all hover:text-sky-500">
                                            <Twitter className="w-5 h-5" />
                                            <span className="text-[8px] font-bold uppercase">X / Twitter</span>
                                        </button>
                                        <button className="flex flex-col items-center gap-2 p-3 bg-secondary/30 rounded-2xl hover:bg-slate-900 transition-all hover:text-white">
                                            <Github className="w-5 h-5" />
                                            <span className="text-[8px] font-bold uppercase">GitHub</span>
                                        </button>
                                    </div>
                                </div>

                                {/* Profile Health */}
                                <div className="p-6 bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-3xl text-white shadow-xl shadow-indigo-500/20">
                                    <div className="flex items-center justify-between mb-6">
                                        <p className="text-xs font-bold opacity-80 uppercase tracking-widest">Profile Strength</p>
                                        <span className="text-xs font-black bg-white/20 px-2 py-0.5 rounded">95%</span>
                                    </div>
                                    <div className="h-2 w-full bg-white/20 rounded-full mb-6 overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: '95%' }}
                                            transition={{ duration: 1.5, ease: "easeOut" }}
                                            className="h-full bg-white shadow-[0_0_15px_rgba(255,255,255,0.5)]"
                                        />
                                    </div>
                                    <p className="text-[10px] font-medium leading-relaxed opacity-90">
                                        High profile completion. This contact is ready for automated marketing sequences.
                                    </p>
                                </div>

                            </div>
                        </FadeIn>
                    </div>

                </div>
            </div>
        </PageTransition>
    );
}

// Simple Target icon for the insights section
function Target({ className }: { className?: string }) {
    return (
        <svg
            className={className}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <circle cx="12" cy="12" r="10" />
            <circle cx="12" cy="12" r="6" />
            <circle cx="12" cy="12" r="2" />
        </svg>
    );
}
