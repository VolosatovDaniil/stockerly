import React from 'react';
import {
  CreditCard, DollarSign, Calendar, CheckCircle,
  Clock, AlertTriangle, TrendingUp, BarChart3
} from 'lucide-react';
import { invoices, palletAllocationData } from '../data';

const BillingDashboard: React.FC = () => {
  const maxPallets = Math.max(...palletAllocationData.map((d) => d.pallets));
  const chartHeight = 200;

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-steel-blue/10 flex items-center justify-center">
            <CreditCard className="w-5 h-5 text-steel-blue" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-text-primary">Billing & Metric Logistics</h2>
            <p className="text-xs text-text-muted">Stripe-integrated billing management</p>
          </div>
        </div>
      </div>

      {/* Billing Header Card */}
      <div className="bg-gradient-to-br from-slate-card to-carbon rounded-xl border border-border-subtle p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-primary/5 rounded-full -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-steel-blue/5 rounded-full translate-y-1/2 -translate-x-1/3" />

        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <DollarSign className="w-5 h-5 text-amber-primary" />
            <span className="text-xs font-medium text-text-muted uppercase tracking-wider">Current Billing Period</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <h3 className="text-sm text-text-secondary mb-1">Enterprise 3PL Tier — Monthly Subscription</h3>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold text-text-primary">$14,550</span>
                <span className="text-sm text-text-muted">.00</span>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <Calendar className="w-3.5 h-3.5 text-amber-primary" />
                <span className="text-sm text-amber-primary font-medium">Due July 1, 2026</span>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="bg-carbon rounded-xl border border-border-subtle px-4 py-3 text-center">
                <span className="text-xs text-text-muted block">Active Pallets</span>
                <span className="text-xl font-bold font-mono text-text-primary">2,580</span>
              </div>
              <div className="bg-carbon rounded-xl border border-border-subtle px-4 py-3 text-center">
                <span className="text-xs text-text-muted block">Tenants</span>
                <span className="text-xl font-bold font-mono text-text-primary">4</span>
              </div>
              <div className="bg-carbon rounded-xl border border-border-subtle px-4 py-3 text-center">
                <span className="text-xs text-text-muted block">Rate / Pallet</span>
                <span className="text-xl font-bold font-mono text-text-primary">$5.64</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts + Invoice History */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-4">
        {/* Pallet Allocation Chart */}
        <div className="xl:col-span-3 bg-slate-card rounded-xl border border-border-subtle p-5">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-steel-blue" />
              <h3 className="text-sm font-semibold text-text-primary">Pallet Position Allocations</h3>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-ops-green">
              <TrendingUp className="w-3 h-3" />
              +41.8% YTD Growth
            </div>
          </div>

          {/* Bar Chart */}
          <div className="relative" style={{ height: chartHeight + 40 }}>
            {/* Y-axis grid lines */}
            {[0, 0.25, 0.5, 0.75, 1].map((pct) => (
              <div
                key={pct}
                className="absolute left-12 right-0 border-t border-border-subtle"
                style={{ top: (1 - pct) * chartHeight }}
              >
                <span className="absolute -left-12 -top-2.5 text-[10px] text-text-muted font-mono w-10 text-right">
                  {Math.round(maxPallets * pct)}
                </span>
              </div>
            ))}

            {/* Bars */}
            <div className="absolute left-14 right-4 bottom-10 flex items-end justify-around" style={{ height: chartHeight }}>
              {palletAllocationData.map((d, i) => {
                const barH = (d.pallets / maxPallets) * chartHeight;
                return (
                  <div key={d.month} className="flex flex-col items-center gap-1.5 flex-1 max-w-[60px]">
                    <span className="text-[10px] font-mono text-text-secondary font-medium">{d.pallets.toLocaleString()}</span>
                    <div
                      className="w-full max-w-[40px] rounded-t-lg transition-all duration-700 ease-out"
                      style={{
                        height: barH,
                        background: `linear-gradient(to top, ${i === palletAllocationData.length - 1 ? '#F59E0B' : '#3B82F6'}, ${i === palletAllocationData.length - 1 ? '#F59E0B80' : '#3B82F680'})`,
                        animationDelay: `${i * 100}ms`,
                      }}
                    />
                    <span className="text-[10px] text-text-muted font-medium">{d.month}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Invoice History */}
        <div className="xl:col-span-2 bg-slate-card rounded-xl border border-border-subtle p-5">
          <div className="flex items-center gap-2 mb-4">
            <CreditCard className="w-4 h-4 text-amber-primary" />
            <h3 className="text-sm font-semibold text-text-primary">Invoice History</h3>
          </div>

          <div className="space-y-2">
            {invoices.map((inv) => (
              <div
                key={inv.id}
                className="flex items-center justify-between p-3 rounded-lg bg-carbon/40 border border-border-subtle hover:border-border-focus transition-colors group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    inv.status === 'Paid'
                      ? 'bg-ops-green/10'
                      : inv.status === 'Pending'
                      ? 'bg-amber-primary/10'
                      : 'bg-crimson/10'
                  }`}>
                    {inv.status === 'Paid' && <CheckCircle className="w-4 h-4 text-ops-green" />}
                    {inv.status === 'Pending' && <Clock className="w-4 h-4 text-amber-primary" />}
                    {inv.status === 'Overdue' && <AlertTriangle className="w-4 h-4 text-crimson" />}
                  </div>
                  <div>
                    <span className="text-xs font-mono text-text-primary font-medium">{inv.invoiceNumber}</span>
                    <p className="text-[11px] text-text-muted mt-0.5">
                      {new Date(inv.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-sm font-bold font-mono text-text-primary">${inv.amount.toLocaleString()}</span>
                  <p className={`text-[11px] font-medium mt-0.5 ${
                    inv.status === 'Paid' ? 'text-ops-green' : inv.status === 'Pending' ? 'text-amber-primary' : 'text-crimson'
                  }`}>
                    {inv.status}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Total */}
          <div className="mt-4 pt-3 border-t border-border-subtle flex items-center justify-between">
            <span className="text-xs text-text-muted">Total Invoiced (2026)</span>
            <span className="text-sm font-bold font-mono text-text-primary">
              ${invoices.reduce((s, i) => s + i.amount, 0).toLocaleString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BillingDashboard;
