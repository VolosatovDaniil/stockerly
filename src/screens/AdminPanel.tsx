import React, { useState } from 'react';
import {
  Shield, Users, ScrollText, UserPlus, Mail,
  Clock, Lock, Server, Globe, CheckCircle,
  AlertTriangle
} from 'lucide-react';
import { users, auditLog } from '../data';
import type { UserRole } from '../types';

const roleStyles: Record<UserRole, { color: string; bg: string; border: string }> = {
  SUPER_ADMIN: { color: 'text-crimson', bg: 'bg-crimson/10', border: 'border-crimson/20' },
  FACILITY_MANAGER: { color: 'text-amber-primary', bg: 'bg-amber-primary/10', border: 'border-amber-primary/20' },
  B2B_MERCHANT: { color: 'text-steel-blue', bg: 'bg-steel-blue/10', border: 'border-steel-blue/20' },
  WORKER: { color: 'text-ops-green', bg: 'bg-ops-green/10', border: 'border-ops-green/20' },
};

const AdminPanel: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'users' | 'audit'>('users');
  const [showInvitePanel, setShowInvitePanel] = useState(false);
  const [inviteForm, setInviteForm] = useState({ name: '', email: '', role: 'B2B_MERCHANT' as UserRole });

  const tabs: { key: 'users' | 'audit'; label: string; icon: React.ReactNode }[] = [
    { key: 'users', label: 'User Directory', icon: <Users className="w-4 h-4" /> },
    { key: 'audit', label: 'Audit Log', icon: <ScrollText className="w-4 h-4" /> },
  ];

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-crimson/10 flex items-center justify-center">
            <Shield className="w-5 h-5 text-crimson" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-text-primary">Admin & Tenant Security</h2>
            <p className="text-xs text-text-muted">SUPER_ADMIN access only — Full platform control</p>
          </div>
        </div>
      </div>

      {/* Tabs & Content */}
      <div className="bg-slate-card rounded-xl border border-border-subtle">
        <div className="flex border-b border-border-subtle">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 px-5 py-3.5 text-sm font-medium transition-colors relative cursor-pointer ${
                activeTab === tab.key
                  ? 'text-amber-primary'
                  : 'text-text-muted hover:text-text-secondary'
              }`}
            >
              {tab.icon}
              {tab.label}
              {activeTab === tab.key && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-primary" />
              )}
            </button>
          ))}
        </div>

        {/* Tab A: User Directory */}
        {activeTab === 'users' && (
          <div>
            {/* Invite action bar */}
            <div className="px-4 py-3 border-b border-border-subtle flex items-center justify-between">
              <span className="text-xs text-text-muted">{users.length} registered users</span>
              <button
                onClick={() => setShowInvitePanel(!showInvitePanel)}
                className="flex items-center gap-2 px-3 py-2 bg-amber-primary hover:bg-amber-dim text-carbon font-semibold text-xs rounded-lg transition-colors cursor-pointer"
              >
                <UserPlus className="w-3.5 h-3.5" />
                Invite New Corporate User
              </button>
            </div>

            {/* Invite panel */}
            {showInvitePanel && (
              <div className="px-4 py-4 border-b border-amber-primary/20 bg-amber-primary/5 animate-fade-in">
                <h4 className="text-sm font-semibold text-text-primary mb-3 flex items-center gap-2">
                  <Mail className="w-4 h-4 text-amber-primary" />
                  Send Corporate Invitation
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <input
                    type="text"
                    value={inviteForm.name}
                    onChange={(e) => setInviteForm({ ...inviteForm, name: e.target.value })}
                    placeholder="Full Name"
                    className="px-3 py-2.5 bg-carbon border border-border-subtle rounded-lg text-sm text-text-primary placeholder:text-text-muted/50 focus:outline-none focus:border-border-focus transition-colors"
                  />
                  <input
                    type="email"
                    value={inviteForm.email}
                    onChange={(e) => setInviteForm({ ...inviteForm, email: e.target.value })}
                    placeholder="email@company.com"
                    className="px-3 py-2.5 bg-carbon border border-border-subtle rounded-lg text-sm text-text-primary placeholder:text-text-muted/50 focus:outline-none focus:border-border-focus transition-colors"
                  />
                  <select
                    value={inviteForm.role}
                    onChange={(e) => setInviteForm({ ...inviteForm, role: e.target.value as UserRole })}
                    className="px-3 py-2.5 bg-carbon border border-border-subtle rounded-lg text-sm text-text-primary focus:outline-none focus:border-border-focus transition-colors"
                  >
                    <option value="B2B_MERCHANT">B2B Merchant</option>
                    <option value="FACILITY_MANAGER">Facility Manager</option>
                    <option value="WORKER">Worker</option>
                  </select>
                </div>
                <div className="flex justify-end mt-3 gap-2">
                  <button
                    onClick={() => setShowInvitePanel(false)}
                    className="px-3 py-2 text-xs text-text-muted hover:text-text-secondary transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button className="flex items-center gap-1.5 px-4 py-2 bg-amber-primary hover:bg-amber-dim text-carbon font-semibold text-xs rounded-lg transition-colors cursor-pointer">
                    <Mail className="w-3 h-3" />
                    Send Invitation
                  </button>
                </div>
              </div>
            )}

            {/* Users table */}
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border-subtle">
                    <th className="px-4 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Name</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Email</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Role</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Status</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Last Login</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => {
                    const rs = roleStyles[user.role];
                    return (
                      <tr key={user.id} className="border-b border-border-subtle hover:bg-carbon/30 transition-colors">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-card to-carbon border border-border-subtle flex items-center justify-center text-xs font-bold text-text-secondary">
                              {user.name.split(' ').map(n => n[0]).join('')}
                            </div>
                            <span className="text-text-primary text-xs font-medium">{user.name}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 font-mono text-text-muted text-xs">{user.email}</td>
                        <td className="px-4 py-3">
                          <span className={`inline-flex px-2 py-0.5 rounded-md text-[11px] font-medium border ${rs.color} ${rs.bg} ${rs.border}`}>
                            {user.role}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span className={`inline-flex items-center gap-1 text-xs font-medium ${
                            user.status === 'Active' ? 'text-ops-green' : user.status === 'Invited' ? 'text-amber-primary' : 'text-crimson'
                          }`}>
                            {user.status === 'Active' && <CheckCircle className="w-3 h-3" />}
                            {user.status === 'Invited' && <Clock className="w-3 h-3" />}
                            {user.status === 'Suspended' && <AlertTriangle className="w-3 h-3" />}
                            {user.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 font-mono text-text-muted text-xs">
                          {user.lastLogin === '—' ? '—' : new Date(user.lastLogin).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab B: Audit Log */}
        {activeTab === 'audit' && (
          <div>
            {/* WORM status bar */}
            <div className="px-4 py-3 border-b border-border-subtle flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Lock className="w-3.5 h-3.5 text-ops-green" />
                <span className="text-xs text-ops-green font-medium">WORM Secure Ledger Status — All Records Immutable</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-text-muted">
                <Server className="w-3 h-3" />
                {auditLog.length} entries
              </div>
            </div>

            {/* Audit table */}
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border-subtle">
                    <th className="px-4 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">
                      <span className="flex items-center gap-1.5"><Clock className="w-3 h-3" /> Timestamp</span>
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Action</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Target User</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Resource ID</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">
                      <span className="flex items-center gap-1.5"><Globe className="w-3 h-3" /> IP Address</span>
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">
                      <span className="flex items-center gap-1.5"><Lock className="w-3 h-3" /> WORM</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {auditLog.map((entry) => (
                    <tr key={entry.id} className="border-b border-border-subtle hover:bg-carbon/30 transition-colors">
                      <td className="px-4 py-3 font-mono text-text-muted text-xs whitespace-nowrap">
                        {new Date(entry.timestamp).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                      </td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex px-2 py-0.5 rounded-md text-[11px] font-mono font-medium ${
                          entry.action.includes('ALERT') || entry.action.includes('QUARANTINE')
                            ? 'text-crimson bg-crimson/10 border border-crimson/20'
                            : entry.action.includes('SHIP') || entry.action.includes('RECEIVE') || entry.action.includes('COMPLETE')
                            ? 'text-ops-green bg-ops-green/10 border border-ops-green/20'
                            : 'text-steel-blue bg-steel-blue/10 border border-steel-blue/20'
                        }`}>
                          {entry.action}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-mono text-text-secondary text-xs">{entry.targetUser}</td>
                      <td className="px-4 py-3 font-mono text-amber-primary text-xs">{entry.resourceId}</td>
                      <td className="px-4 py-3 font-mono text-text-muted text-xs">{entry.ipAddress}</td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center gap-1 text-[11px] font-medium ${
                          entry.wormStatus === 'Sealed'
                            ? 'text-ops-green'
                            : 'text-amber-primary'
                        }`}>
                          <Lock className="w-3 h-3" />
                          {entry.wormStatus}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
