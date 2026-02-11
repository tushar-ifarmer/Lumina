'use client';

import {
  Users,
  DollarSign,
  Briefcase,
  Target,
  Clock,
  ArrowUpRight
} from 'lucide-react';
import { StatCard } from "@/components/dashboard/stat-card";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { DealsChart } from "@/components/dashboard/deals-chart";
import { formatCurrency } from "@/lib/utils";
import { CONTACTS } from "@/utils/dummy-data";
import { PageTransition, FadeIn } from "@/components/animation-wrapper";

export default function Dashboard() {
  return (
    <PageTransition>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard Overview</h1>
          <p className="text-muted-foreground mt-1">Welcome back! Here&apos;s what&apos;s happening with your business today.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <FadeIn delay={0.1}>
            <StatCard
              title="Total Revenue"
              value={formatCurrency(125400)}
              description="Across 42 closed deals"
              icon={DollarSign}
              trend="up"
              trendValue="12.5%"
            />
          </FadeIn>
          <FadeIn delay={0.2}>
            <StatCard
              title="Active Leads"
              value="156"
              description="New leads this month"
              icon={Target}
              trend="up"
              trendValue="8.2%"
            />
          </FadeIn>
          <FadeIn delay={0.3}>
            <StatCard
              title="Conversion Rate"
              value="24.8%"
              description="+2.4% from last month"
              icon={ArrowUpRight}
              trend="up"
              trendValue="4.1%"
            />
          </FadeIn>
          <FadeIn delay={0.4}>
            <StatCard
              title="Active Deals"
              value="64"
              description="Total pipeline value: $3.2M"
              icon={Briefcase}
              trend="down"
              trendValue="1.2%"
            />
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <FadeIn delay={0.5}>
            <RevenueChart />
          </FadeIn>
          <FadeIn delay={0.6}>
            <DealsChart />
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <FadeIn delay={0.7} className="lg:col-span-2">
            <div className="bg-card border border-border rounded-xl p-6 h-full">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold">Recent Deals</h3>
                <button className="text-sm font-medium text-primary hover:underline">View all deals</button>
              </div>
              <div className="space-y-4">
                {CONTACTS.slice(0, 5).map((contact, i) => (
                  <div key={contact.id} className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-secondary/50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center font-bold text-secondary-foreground">
                        {contact.name.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm">{contact.name}</h4>
                        <p className="text-xs text-muted-foreground">{contact.company}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-sm">{formatCurrency([45000, 12000, 8500, 150000, 3500][i])}</p>
                      <p className="text-xs text-emerald-500 font-medium whitespace-nowrap">Negotiation</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.8}>
            <div className="bg-card border border-border rounded-xl p-6 h-full">
              <h3 className="text-lg font-bold mb-6">Recent Activity</h3>
              <div className="space-y-6">
                {[1, 2, 3, 4, 5].map((_, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="relative">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <Clock className="w-4 h-4 text-primary" />
                      </div>
                      {i < 4 && <div className="absolute top-8 left-4 w-px h-6 bg-border" />}
                    </div>
                    <div>
                      <p className="text-sm font-medium">New deal created for <span className="text-primary">Stellar Systems</span></p>
                      <p className="text-xs text-muted-foreground mt-1">2 hours ago</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </PageTransition>
  );
}
