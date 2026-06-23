import React, { useState, useMemo } from 'react';
import {
  Search, Filter, ChevronDown, Check, Package,
  Snowflake, Thermometer, Sun, Download
} from 'lucide-react';
import { inventoryItems } from '../data';
import type { UserRole, StorageZone, LotStatus } from '../types';

interface InventoryLedgerProps {
  userRole: UserRole;
}

const statusConfig: Record<LotStatus, { color: string; bg: string; border: string }> = {
  Available: { color: 'text-ops-green', bg: 'bg-ops-green/10', border: 'border-ops-green/20' },
  Quarantine: { color: 'text-amber-primary', bg: 'bg-amber-primary/10', border: 'border-amber-primary/20' },
  Hold: { color: 'text-steel-blue', bg: 'bg-steel-blue/10', border: 'border-steel-blue/20' },
  Scrapped: { color: 'text-crimson', bg: 'bg-crimson/10', border: 'border-crimson/20' },
};

const zoneIcons: Record<StorageZone, React.ReactNode> = {
  Dry: <Sun className="w-3.5 h-3.5 text-amber-primary" />,
  Cold: <Thermometer className="w-3.5 h-3.5 text-steel-blue" />,
  Frozen: <Snowflake className="w-3.5 h-3.5 text-cyan-400" />,
};

const MERCHANT_TENANT_ID = 'tenant-001';

const InventoryLedger: React.FC<InventoryLedgerProps> = ({ userRole }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedZone, setSelectedZone] = useState<StorageZone | 'All'>('All');
  const [selectedOwner, setSelectedOwner] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<LotStatus | 'All'>('All');
  const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set());
  const [zoneDropdownOpen, setZoneDropdownOpen] = useState(false);
  const [ownerDropdownOpen, setOwnerDropdownOpen] = useState(false);
  const [statusDropdownOpen, setStatusDropdownOpen] = useState(false);

  const isMerchant = userRole === 'B2B_MERCHANT';

  const owners = useMemo(() => {
    const unique = [...new Set(inventoryItems.map((i) => i.owner))];
    return unique.sort();
  }, []);

  const filteredItems = useMemo(() => {
    let items = inventoryItems;

    // Tenant isolation for merchants
    if (isMerchant) {
      items = items.filter((i) => i.ownerId === MERCHANT_TENANT_ID);
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      items = items.filter(
        (i) =>
          i.sku.toLowerCase().includes(q) ||
          i.upc.includes(q) ||
          i.lotNumber.toLowerCase().includes(q) ||
          i.productName.toLowerCase().includes(q)
      );
    }

    if (selectedZone !== 'All') {
      items = items.filter((i) => i.storageZone === selectedZone);
    }

    if (selectedOwner !== 'All') {
      items = items.filter((i) => i.owner === selectedOwner);
    }

    if (selectedStatus !== 'All') {
      items = items.filter((i) => i.status === selectedStatus);
    }

    return items;
  }, [searchQuery, selectedZone, selectedOwner, selectedStatus, isMerchant]);

  const toggleSelectAll = () => {
    if (selectedItems.size === filteredItems.length) {
      setSelectedItems(new Set());
    } else {
      setSelectedItems(new Set(filteredItems.map((i) => i.id)));
    }
  };

  const toggleSelect = (id: string) => {
    const next = new Set(selectedItems);
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }
    setSelectedItems(next);
  };

  const isExpiringSoon = (date: string) => {
    const exp = new Date(date);
    const now = new Date();
    const diff = (exp.getTime() - now.getTime()) / (1000 * 60 * 60 * 24);
    return diff <= 30 && diff > 0;
  };

  const Dropdown: React.FC<{
    label: string;
    value: string;
    options: string[];
    open: boolean;
    onToggle: () => void;
    onSelect: (v: string) => void;
    disabled?: boolean;
  }> = ({ label, value, options, open, onToggle, onSelect, disabled }) => (
    <div className="relative">
      <button
        onClick={onToggle}
        disabled={disabled}
        className="flex items-center gap-2 px-3 py-2 bg-carbon border border-border-subtle rounded-lg text-sm text-text-secondary hover:border-border-focus transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
      >
        <span className="text-text-muted text-xs uppercase tracking-wider">{label}:</span>
        <span className="text-text-primary font-medium">{value}</span>
        <ChevronDown className={`w-3.5 h-3.5 text-text-muted transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="absolute top-full mt-1 left-0 min-w-[180px] bg-slate-card border border-border-subtle rounded-lg shadow-xl shadow-black/40 z-50 py-1 animate-fade-in">
          {options.map((opt) => (
            <button
              key={opt}
              onClick={() => {
                onSelect(opt);
                onToggle();
              }}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-text-secondary hover:bg-carbon/60 hover:text-text-primary transition-colors text-left cursor-pointer"
            >
              {value === opt && <Check className="w-3.5 h-3.5 text-amber-primary" />}
              <span className={value === opt ? 'text-amber-primary font-medium' : ''}>{opt}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-steel-blue/10 flex items-center justify-center">
            <Package className="w-5 h-5 text-steel-blue" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-text-primary">Global Inventory Ledger</h2>
            <p className="text-xs text-text-muted">{filteredItems.length} records {isMerchant && '(Tenant-Filtered View)'}</p>
          </div>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-carbon border border-border-subtle rounded-lg text-sm text-text-secondary hover:text-text-primary hover:border-border-focus transition-colors cursor-pointer">
          <Download className="w-4 h-4" />
          Export CSV
        </button>
      </div>

      {/* Filter Bar */}
      <div className="bg-slate-card rounded-xl border border-border-subtle p-4">
        <div className="flex flex-wrap items-center gap-3">
          {/* Search */}
          <div className="relative flex-1 min-w-[240px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search SKU, UPC, lot number, product..."
              className="w-full pl-10 pr-4 py-2 bg-carbon border border-border-subtle rounded-lg text-sm text-text-primary placeholder:text-text-muted/50 focus:outline-none focus:border-border-focus transition-colors"
            />
          </div>

          <div className="flex items-center gap-1 text-text-muted">
            <Filter className="w-4 h-4" />
          </div>

          {/* Zone filter */}
          <Dropdown
            label="Zone"
            value={selectedZone}
            options={['All', 'Dry', 'Cold', 'Frozen']}
            open={zoneDropdownOpen}
            onToggle={() => { setZoneDropdownOpen(!zoneDropdownOpen); setOwnerDropdownOpen(false); setStatusDropdownOpen(false); }}
            onSelect={(v) => setSelectedZone(v as StorageZone | 'All')}
          />

          {/* Owner filter */}
          <Dropdown
            label="Client"
            value={isMerchant ? 'NovaPharma Inc.' : selectedOwner}
            options={isMerchant ? ['NovaPharma Inc.'] : ['All', ...owners]}
            open={ownerDropdownOpen}
            onToggle={() => { setOwnerDropdownOpen(!ownerDropdownOpen); setZoneDropdownOpen(false); setStatusDropdownOpen(false); }}
            onSelect={(v) => setSelectedOwner(v)}
            disabled={isMerchant}
          />

          {/* Status filter */}
          <Dropdown
            label="Status"
            value={selectedStatus}
            options={['All', 'Available', 'Quarantine', 'Hold', 'Scrapped']}
            open={statusDropdownOpen}
            onToggle={() => { setStatusDropdownOpen(!statusDropdownOpen); setZoneDropdownOpen(false); setOwnerDropdownOpen(false); }}
            onSelect={(v) => setSelectedStatus(v as LotStatus | 'All')}
          />
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-slate-card rounded-xl border border-border-subtle overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border-subtle">
                <th className="px-4 py-3 text-left">
                  <input
                    type="checkbox"
                    checked={selectedItems.size === filteredItems.length && filteredItems.length > 0}
                    onChange={toggleSelectAll}
                    className="w-3.5 h-3.5 rounded border-border-subtle bg-carbon accent-amber-primary cursor-pointer"
                  />
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">SKU / UPC</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Lot Number</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Expiration (MHD)</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Owner</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Zone</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-text-muted uppercase tracking-wider">Qty</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredItems.map((item) => {
                const sc = statusConfig[item.status];
                const expiring = isExpiringSoon(item.expirationDate);
                return (
                  <tr
                    key={item.id}
                    className={`border-b border-border-subtle hover:bg-carbon/30 transition-colors ${
                      selectedItems.has(item.id) ? 'bg-amber-primary/5' : ''
                    }`}
                  >
                    <td className="px-4 py-3">
                      <input
                        type="checkbox"
                        checked={selectedItems.has(item.id)}
                        onChange={() => toggleSelect(item.id)}
                        className="w-3.5 h-3.5 rounded border-border-subtle bg-carbon accent-amber-primary cursor-pointer"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <div>
                        <span className="font-mono text-text-primary font-medium text-xs">{item.sku}</span>
                        <div className="font-mono text-text-muted text-[11px] mt-0.5">{item.upc}</div>
                      </div>
                    </td>
                    <td className="px-4 py-3 font-mono text-text-secondary text-xs">{item.lotNumber}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-mono ${expiring ? 'text-crimson font-medium' : 'text-text-secondary'}`}>
                        {item.expirationDate}
                      </span>
                      {expiring && (
                        <span className="ml-2 text-[10px] text-crimson bg-crimson/10 px-1.5 py-0.5 rounded border border-crimson/20">
                          EXPIRING
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-xs text-text-secondary">{item.owner}</td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-1.5 text-xs text-text-secondary">
                        {zoneIcons[item.storageZone]}
                        {item.storageZone}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right font-mono text-text-primary text-xs font-medium">
                      {item.quantity.toLocaleString()}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex px-2 py-0.5 rounded-md text-[11px] font-medium border ${sc.color} ${sc.bg} ${sc.border}`}>
                        {item.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Table footer */}
        <div className="px-4 py-3 border-t border-border-subtle flex items-center justify-between">
          <span className="text-xs text-text-muted">
            {selectedItems.size > 0 ? `${selectedItems.size} selected • ` : ''}
            Showing {filteredItems.length} of {isMerchant ? inventoryItems.filter(i => i.ownerId === MERCHANT_TENANT_ID).length : inventoryItems.length} records
          </span>
          <div className="flex items-center gap-2 text-xs text-text-muted">
            <span>Page 1 of 1</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InventoryLedger;
