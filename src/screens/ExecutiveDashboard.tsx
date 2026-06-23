import React from 'react';
import {
  HardDrive, Package, AlertTriangle, TrendingUp, Activity,
  MapPin, Clock, ArrowUpRight, ChevronRight
} from 'lucide-react';
import { facilities, activityLog } from '../data';

const CircularGauge: React.FC<{ percentage: number; label: string; sublabel: string }> = ({ percentage, sublabel }) => {
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex items-center gap-4">
      <svg width="110" height="110" viewBox="0 0 120 120" className="flex-shrink-0">
        <circle cx="60" cy="60" r={radius} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
        <circle
          cx="60" cy="60" r={radius} fill="none"
          stroke="url(#gaugeGradient)" strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform="rotate(-90 60 60)"
          className="transition-all duration-1000 ease-out"
          style={{ animation: 'ringProgress 1.5s ease-out forwards', strokeDashoffset: offset }}
        />
        <defs>
          <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#EF4444" />
          </linearGradient>
        </defs>
        <text x="60" y="55" textAnchor="middle" className="fill-text-primary text-xl font-bold" style={{ fontSize: '22px', fontFamily: 'Inter' }}>
          {percentage}%
        </text>
        <text x="60" y="72" textAnchor="middle" className="fill-text-muted" style={{ fontSize: '10px', fontFamily: 'Inter' }}>
          Full
        </text>
      </svg>
      <div>
        <p className="text-sm text-text-secondary">{sublabel}</p>
      </div>
    </div>
  );
};

const FacilityMapSVG: React.FC = () => {
  const nodePositions: Record<string, { x: number; y: number }> = {
    ORD: { x: 285, y: 105 },
    DFW: { x: 230, y: 200 },
    EWR: { x: 370, y: 110 },
    LAX: { x: 60, y: 185 },
    ATL: { x: 310, y: 185 },
  };

  const statusColors: Record<string, string> = {
    operational: '#22C55E',
    warning: '#F59E0B',
    critical: '#EF4444',
  };

  return (
    <svg viewBox="0 0 440 300" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
      {/* US outline simplified */}
      <path
        d="M30,80 L60,60 L120,55 L180,50 L240,45 L300,50 L360,55 L390,70 L400,90 L405,120 L400,150 L390,170 L380,190 L350,220 L320,240 L280,250 L240,255 L200,250 L160,240 L120,235 L80,220 L50,200 L35,170 L25,140 L20,110 Z"
        fill="none"
        stroke="rgba(255,255,255,0.08)"
        strokeWidth="1.5"
      />
      {/* State border hints */}
      <path d="M180,50 L185,250" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
      <path d="M280,48 L275,250" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
      <path d="M30,150 L400,145" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />

      {/* Connection lines between hubs */}
      {facilities.map((f, i) => {
        const pos = nodePositions[f.code];
        if (!pos) return null;
        return facilities.slice(i + 1).map((f2) => {
          const pos2 = nodePositions[f2.code];
          if (!pos2) return null;
          return (
            <line
              key={`${f.code}-${f2.code}`}
              x1={pos.x} y1={pos.y} x2={pos2.x} y2={pos2.y}
              stroke="rgba(255,255,255,0.04)"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
          );
        });
      })}

      {/* Hub nodes */}
      {facilities.map((f) => {
        const pos = nodePositions[f.code];
        if (!pos) return null;
        const color = statusColors[f.status];
        return (
          <g key={f.code}>
            {/* Outer glow */}
            <circle cx={pos.x} cy={pos.y} r="18" fill={color} opacity="0.08" />
            <circle cx={pos.x} cy={pos.y} r="12" fill={color} opacity="0.15" className={f.status === 'critical' ? 'animate-pulse-glow' : ''} />
            {/* Core dot */}
            <circle cx={pos.x} cy={pos.y} r="5" fill={color} />
            <circle cx={pos.x} cy={pos.y} r="2.5" fill="white" opacity="0.8" />
            {/* Label */}
            <text x={pos.x} y={pos.y - 20} textAnchor="middle" fill="white" opacity="0.7" style={{ fontSize: '9px', fontFamily: 'JetBrains Mono' }}>
              {f.code}
            </text>
            <text x={pos.x} y={pos.y + 28} textAnchor="middle" fill="white" opacity="0.4" style={{ fontSize: '7px', fontFamily: 'Inter' }}>
              {f.utilization}% util
            </text>
          </g>
        );
      })}
    </svg>
  );
};

const ExecutiveDashboard: React.FC = () => {
  const formatTime = (timestamp: string) => {
    const d = new Date(timestamp);
    return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
  };

  const priorityStyles: Record<string, string> = {
    high: 'text-crimson bg-crimson/10 border-crimson/20',
    medium: 'text-amber-primary bg-amber-primary/10 border-amber-primary/20',
    low: 'text-text-muted bg-white/5 border-border-subtle',
  };

  return (
    <div className="space-y-6">
      {/* Top row: 4 indicator widgets */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {/* Widget 1: Storage Utilization */}
        <div className="bg-slate-card rounded-xl border border-border-subtle p-5 hover:border-amber-primary/20 transition-colors">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-amber-primary/10 flex items-center justify-center">
              <HardDrive className="w-4 h-4 text-amber-primary" />
            </div>
            <span className="text-xs font-medium text-text-muted uppercase tracking-wider">Avg Storage Utilization</span>
          </div>
          <CircularGauge percentage={78.4} label="78.4%" sublabel="Full across 5 US Hubs" />
        </div>

        {/* Widget 2: Active Orders */}
        <div className="bg-slate-card rounded-xl border border-border-subtle p-5 hover:border-steel-blue/20 transition-colors">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-steel-blue/10 flex items-center justify-center">
              <Package className="w-4 h-4 text-steel-blue" />
            </div>
            <span className="text-xs font-medium text-text-muted uppercase tracking-wider">Active Orders</span>
          </div>
          <div className="mt-2">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-text-primary font-mono">503</span>
              <span className="text-sm text-text-muted">Orders</span>
            </div>
            <div className="flex items-center gap-1.5 mt-2">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-crimson/10 rounded-md text-crimson text-xs font-medium border border-crimson/20">
                <ArrowUpRight className="w-3 h-3" />
                142 High Priority
              </span>
            </div>
          </div>
        </div>

        {/* Widget 3: Critical MHD Alerts */}
        <div className="bg-slate-card rounded-xl border border-crimson/20 p-5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-crimson/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="flex items-center gap-2 mb-3 relative z-10">
            <div className="w-8 h-8 rounded-lg bg-crimson/10 flex items-center justify-center">
              <AlertTriangle className="w-4 h-4 text-crimson" />
            </div>
            <span className="text-xs font-medium text-crimson uppercase tracking-wider">Critical MHD Alerts</span>
          </div>
          <div className="relative z-10">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-crimson font-mono">9</span>
              <span className="text-sm text-text-muted">Items</span>
            </div>
            <p className="text-xs text-crimson/70 mt-2 font-medium">Expiring within 30 days</p>
          </div>
        </div>

        {/* Widget 4: Weekly Throughput */}
        <div className="bg-slate-card rounded-xl border border-border-subtle p-5 hover:border-ops-green/20 transition-colors">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-ops-green/10 flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-ops-green" />
            </div>
            <span className="text-xs font-medium text-text-muted uppercase tracking-wider">Weekly Throughput</span>
          </div>
          <div className="mt-2">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-text-primary font-mono">47,820</span>
              <span className="text-sm text-text-muted">Units</span>
            </div>
            <div className="flex items-center gap-1.5 mt-2">
              <span className="inline-flex items-center gap-1 text-ops-green text-xs font-medium">
                <ArrowUpRight className="w-3 h-3" />
                +12.3% vs last week
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom row: Map + Activity Feed */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-4">
        {/* Facility Map */}
        <div className="xl:col-span-3 bg-slate-card rounded-xl border border-border-subtle p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-amber-primary" />
              <h3 className="text-sm font-semibold text-text-primary">US Facility Network</h3>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-ops-green" /> Operational
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-amber-primary" /> Warning
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-crimson" /> Critical
              </span>
            </div>
          </div>
          <div className="aspect-[16/9] bg-carbon/50 rounded-lg border border-border-subtle overflow-hidden">
            <FacilityMapSVG />
          </div>
          {/* Facility quick stats */}
          <div className="grid grid-cols-3 md:grid-cols-5 gap-2 mt-4">
            {facilities.map((f) => (
              <div key={f.id} className="text-center p-2 rounded-lg bg-carbon/50 border border-border-subtle">
                <span className="text-xs font-mono text-text-muted">{f.code}</span>
                <div className="text-sm font-bold text-text-primary mt-0.5">{f.utilization}%</div>
              </div>
            ))}
          </div>
        </div>

        {/* Activity Ledger */}
        <div className="xl:col-span-2 bg-slate-card rounded-xl border border-border-subtle p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-steel-blue" />
              <h3 className="text-sm font-semibold text-text-primary">Real-Time Activity</h3>
            </div>
            <span className="flex items-center gap-1 text-xs text-ops-green">
              <span className="w-1.5 h-1.5 rounded-full bg-ops-green animate-pulse" />
              Live
            </span>
          </div>

          <div className="space-y-1 max-h-[420px] overflow-y-auto pr-1">
            {activityLog.map((entry) => (
              <div
                key={entry.id}
                className="group flex gap-3 p-3 rounded-lg hover:bg-carbon/40 transition-colors cursor-pointer border border-transparent hover:border-border-subtle"
              >
                <div className="flex-shrink-0 mt-0.5">
                  <Clock className="w-3.5 h-3.5 text-text-muted" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-text-secondary leading-snug">{entry.action}</p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className="text-xs text-text-muted font-mono">{formatTime(entry.timestamp)}</span>
                    <span className="text-xs text-text-muted">•</span>
                    <span className="text-xs text-text-muted">{entry.user}</span>
                    <span className="text-xs text-text-muted">•</span>
                    <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded border ${priorityStyles[entry.priority]}`}>
                      {entry.priority.toUpperCase()}
                    </span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-text-muted opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 mt-1" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExecutiveDashboard;
