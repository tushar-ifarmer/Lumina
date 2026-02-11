'use client';

import { use } from 'react';
import Link from 'next/link';
import {
    ArrowLeft,
    Mail,
    Phone,
    MapPin,
    Briefcase,
    Linkedin,
    Twitter,
    Github,
    Edit2,
    MoreHorizontal,
    Plus
} from 'lucide-react';
import { CONTACTS, INTERACTIONS } from '@/utils/dummy-data';
import { InteractionHistory } from '@/components/contacts/interaction-history';
import { PageTransition, FadeIn } from '@/components/animation-wrapper';
import { notFound } from 'next/navigation';

export default function ContactProfilePage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const contact = CONTACTS.find(c => c.id === id);

    if (!contact) notFound();

    const contactInteractions = INTERACTIONS.filter(i => i.contactId === id);

    return (
        <PageTransition>
            <div className="space-y-8">
                <Link
                    href="/contacts"
                    className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors mb-4"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Contacts
                </Link>

                {/* Header Profile Section */}
                <div className="relative">
                    <div className="h-48 w-full bg-gradient-to-r from-indigo-600 to-primary rounded-3xl opacity-90 shadow-2xl" />
                    <div className="absolute -bottom-16 left-8 flex items-end gap-6">
                        <div className="w-32 h-32 rounded-3xl overflow-hidden border-4 border-background shadow-2xl ring-1 ring-black/5 bg-card">
                            <img
                                src={contact.avatar}
                                alt={contact.name}
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="mb-4">
                            <h1 className="text-3xl font-bold tracking-tight">{contact.name}</h1>
                            <p className="text-lg text-muted-foreground font-medium">{contact.role} @ {contact.company}</p>
                        </div>
                    </div>
                    <div className="absolute -bottom-10 right-8 flex gap-3">
                        <button className="bg-card border border-border p-2.5 rounded-xl hover:bg-secondary transition-colors shadow-sm">
                            <Edit2 className="w-5 h-5" />
                        </button>
                        <button className="bg-card border border-border p-2.5 rounded-xl hover:bg-secondary transition-colors shadow-sm">
                            <MoreHorizontal className="w-5 h-5" />
                        </button>
                        <button className="bg-primary text-primary-foreground px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 hover:opacity-90 transition-opacity shadow-lg shadow-primary/20">
                            <Plus className="w-4 h-4" />
                            Log Activity
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-24">
                    {/* Left Column: Details */}
                    <div className="space-y-6">
                        <FadeIn delay={0.1}>
                            <div className="bg-card border border-border rounded-2xl p-6 space-y-6 shadow-sm">
                                <h3 className="font-bold text-sm uppercase tracking-wider text-muted-foreground">About</h3>
                                <p className="text-sm leading-relaxed text-foreground/80">{contact.bio}</p>

                                <div className="space-y-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-9 h-9 bg-secondary rounded-lg flex items-center justify-center text-muted-foreground group">
                                            <Mail className="w-4 h-4" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-bold text-muted-foreground uppercase">Email</p>
                                            <p className="text-sm font-semibold">{contact.email}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="w-9 h-9 bg-secondary rounded-lg flex items-center justify-center text-muted-foreground">
                                            <Phone className="w-4 h-4" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-bold text-muted-foreground uppercase">Phone</p>
                                            <p className="text-sm font-semibold">{contact.phone}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="w-9 h-9 bg-secondary rounded-lg flex items-center justify-center text-muted-foreground">
                                            <MapPin className="w-4 h-4" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-bold text-muted-foreground uppercase">Location</p>
                                            <p className="text-sm font-semibold">{contact.address}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-6 border-t border-border flex gap-3">
                                    {contact.socials.linkedin && (
                                        <a href={contact.socials.linkedin} target="_blank" className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                                            <Linkedin className="w-5 h-5" />
                                        </a>
                                    )}
                                    {contact.socials.twitter && (
                                        <a href={contact.socials.twitter} target="_blank" className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center hover:bg-sky-500 hover:text-white transition-all">
                                            <Twitter className="w-5 h-5" />
                                        </a>
                                    )}
                                    {contact.socials.github && (
                                        <a href={contact.socials.github} target="_blank" className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center hover:bg-slate-900 hover:text-white transition-all">
                                            <Github className="w-5 h-5" />
                                        </a>
                                    )}
                                </div>
                            </div>
                        </FadeIn>

                        <FadeIn delay={0.2}>
                            <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
                                <h3 className="font-bold text-sm uppercase tracking-wider text-muted-foreground mb-4">Tags</h3>
                                <div className="flex flex-wrap gap-2">
                                    {['VIP', 'Early Adopter', 'Enterprise', 'Scale-up'].map(tag => (
                                        <span key={tag} className="px-3 py-1 bg-secondary text-xs font-bold rounded-lg hover:bg-primary/10 hover:text-primary transition-colors cursor-default">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </FadeIn>
                    </div>

                    {/* Right Column: Timeline / History */}
                    <div className="lg:col-span-2">
                        <FadeIn delay={0.3}>
                            <div className="bg-card border border-border rounded-3xl p-8 shadow-sm">
                                <InteractionHistory interactions={contactInteractions} />
                            </div>
                        </FadeIn>
                    </div>
                </div>
            </div>
        </PageTransition>
    );
}
