'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
    Users,
    Search,
    Filter,
    MoreVertical,
    Mail,
    Phone,
    ArrowUpDown,
    Plus,
    ExternalLink
} from 'lucide-react';
import { CONTACTS } from '@/utils/dummy-data';
import { cn } from '@/lib/utils';

export default function ContactsPage() {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredContacts = CONTACTS.filter(contact =>
        contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        contact.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        contact.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Contacts</h1>
                    <p className="text-muted-foreground mt-1">Manage and track your customer relationships.</p>
                </div>
                <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium flex items-center gap-2 hover:opacity-90 transition-opacity">
                    <Plus className="w-4 h-4" />
                    Add Contact
                </button>
            </div>

            <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                        type="text"
                        placeholder="Search contacts, companies, or emails..."
                        className="w-full pl-10 pr-4 py-2 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg bg-card hover:bg-secondary transition-colors">
                    <Filter className="w-4 h-4" />
                    <span>Filters</span>
                </button>
                <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg bg-card hover:bg-secondary transition-colors">
                    <ArrowUpDown className="w-4 h-4" />
                    <span>Sort</span>
                </button>
            </div>

            <div className="bg-card border border-border rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-secondary/50 border-b border-border">
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">Contact</th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">Company</th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">Status</th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">Last Contacted</th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-muted-foreground text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {filteredContacts.slice(0, 50).map((contact) => (
                                <tr key={contact.id} className="hover:bg-secondary/30 transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="relative w-10 h-10 rounded-full overflow-hidden border border-border">
                                                <img
                                                    src={contact.avatar}
                                                    alt={contact.name}
                                                    className="w-full h-full object-crop"
                                                />
                                            </div>
                                            <div>
                                                <Link
                                                    href={`/contacts/${contact.id}`}
                                                    className="font-semibold text-sm hover:text-primary transition-colors flex items-center gap-1 group/link"
                                                >
                                                    {contact.name}
                                                    <ExternalLink className="w-3 h-3 opacity-0 group-hover/link:opacity-100 transition-opacity" />
                                                </Link>
                                                <p className="text-xs text-muted-foreground">{contact.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <p className="text-sm font-medium">{contact.company}</p>
                                        <p className="text-xs text-muted-foreground">{contact.role}</p>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={cn(
                                            "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
                                            contact.status === 'Customer' ? "bg-emerald-500/10 text-emerald-500" :
                                                contact.status === 'Lead' ? "bg-amber-500/10 text-amber-500" :
                                                    contact.status === 'Active' ? "bg-blue-500/10 text-blue-500" :
                                                        "bg-slate-500/10 text-slate-500"
                                        )}>
                                            {contact.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-muted-foreground">
                                        {contact.lastContacted}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="text-muted-foreground hover:text-foreground">
                                            <MoreVertical className="w-5 h-5" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="px-6 py-4 border-t border-border bg-secondary/20 flex items-center justify-between">
                    <p className="text-sm text-muted-foreground">
                        Showing <span className="font-medium">1</span> to <span className="font-medium">50</span> of <span className="font-medium">{filteredContacts.length}</span> results
                    </p>
                    <div className="flex gap-2">
                        <button className="px-3 py-1 border border-border rounded bg-card hover:bg-secondary disabled:opacity-50" disabled>Previous</button>
                        <button className="px-3 py-1 border border-border rounded bg-card hover:bg-secondary">Next</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
