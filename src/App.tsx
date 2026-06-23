import React, { useState, useMemo } from 'react';
import {
  LayoutDashboard, Package, ClipboardList, BookOpen,
  Shield, CreditCard, Smartphone, ChevronDown,
  LogOut, User, Check, Menu, X, Warehouse
} from 'lucide-react';
import type { UserRole, ScreenId } from './types';

import AuthGateway from './screens/AuthGateway';
import ExecutiveDashboard from './screens/ExecutiveDashboard';
import InventoryLedger from './screens/InventoryLedger';
import OrderManagement from './screens/OrderManagement';
import SKUCatalog from './screens/SKUCatalog';
import AdminPanel from './screens/AdminPanel';
import BillingDashboard from './screens/BillingDashboard';
import WorkerTerminal from './screens/WorkerTerminal';

// ─── Navigation config per role ────────────────────────────
interface NavItem {
  id: ScreenId;
  label: string;
  icon: React.ReactNode;
  roles: UserRole[];
}

const navItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" />, roles: ['SUPER_ADMIN', 'FACILITY_MANAGER'] },
  { id: 'inventory', label: 'Inventory', icon: <Package className="w-5 h-5" />, roles: ['SUPER_ADMIN', 'FACILITY_MANAGER', 'B2B_MERCHANT'] },
  { id: 'orders', label: 'Orders', icon: <ClipboardList className="w-5 h-5" />, roles: ['SUPER_ADMIN', 'FACILITY_MANAGER', 'B2B_MERCHANT'] },
  { id: 'sku-catalog', label: 'SKU Catalog', icon: <BookOpen className="w-5 h-5" />, roles: ['SUPER_ADMIN', 'FACILITY_MANAGER'] },
  { id: 'admin', label: 'Admin', icon: <Shield className="w-5 h-5" />, roles: ['SUPER_ADMIN'] },
  { id: 'billing', label: 'Billing', icon: <CreditCard className="w-5 h-5" />, roles: ['SUPER_ADMIN', 'B2B_MERCHANT'] },
  { id: 'worker-terminal', label: 'Terminal', icon: <Smartphone className="w-5 h-5" />, roles: ['WORKER'] },
];

const roleLabels: Record<UserRole, string> = {
  SUPER_ADMIN: 'Super Administrator',
  FACILITY_MANAGER: 'Facility Manager',
  B2B_MERCHANT: 'B2B Merchant',
  WORKER: 'Warehouse Worker',
};

const roleColors: Record<UserRole, string> = {
  SUPER_ADMIN: 'text-crimson',
  FACILITY_MANAGER: 'text-amber-primary',
  B2B_MERCHANT: 'text-steel-blue',
  WORKER: 'text-ops-green',
};

const allRoles: UserRole[] = ['SUPER_ADMIN', 'FACILITY_MANAGER', 'B2B_MERCHANT', 'WORKER'];

const App: React.FC = () => {
  const [currentUserRole, setCurrentUserRole] = useState<UserRole>('SUPER_ADMIN');
  const [currentScreen, setCurrentScreen] = useState<ScreenId>('auth');
  const [mfaVerified, setMfaVerified] = useState(false);
  const [isNewOrderOpen, setIsNewOrderOpen] = useState(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const visibleNav = useMemo(
    () => navItems.filter((item) => item.roles.includes(currentUserRole)),
    [currentUserRole]
  );

  const handleAuthenticate = () => {
    setMfaVerified(true);
    // Navigate to the first available screen for the current role
    const firstScreen = navItems.find((item) => item.roles.includes(currentUserRole));
    setCurrentScreen(firstScreen?.id || 'dashboard');
  };

  const handleRoleChange = (role: UserRole) => {
    setCurrentUserRole(role);
    setRoleDropdownOpen(false);
    // Navigate to the first available screen for the new role
    const firstScreen = navItems.find((item) => item.roles.includes(role));
    if (firstScreen) {
      setCurrentScreen(firstScreen.id);
    }
  };

  const handleLogout = () => {
    setMfaVerified(false);
    setCurrentScreen('auth');
    setIsNewOrderOpen(false);
  };

  // ─── Auth Screen ────────────────────────────────────────
  if (!mfaVerified || currentScreen === 'auth') {
    return <AuthGateway onAuthenticate={handleAuthenticate} />;
  }

  // ─── Worker Terminal (full-screen mobile layout) ────────
  if (currentUserRole === 'WORKER') {
    return (
      <div className="min-h-screen bg-carbon">
        {/* Minimal worker header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-border-subtle bg-slate-card">
          <div className="flex items-center gap-3">
            <Warehouse className="w-5 h-5 text-amber-primary" />
            <span className="text-sm font-bold text-text-primary">Stockerly <span className="text-amber-primary">Terminal</span></span>
          </div>
          <div className="flex items-center gap-3">
            {/* Role switcher for demo */}
            <div className="relative">
              <button
                onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 bg-carbon border border-border-subtle rounded-lg text-xs text-ops-green hover:border-border-focus transition-colors cursor-pointer"
              >
                <User className="w-3 h-3" />
                WORKER
                <ChevronDown className="w-3 h-3" />
              </button>
              {roleDropdownOpen && (
                <div className="absolute right-0 top-full mt-1 w-52 bg-slate-card border border-border-subtle rounded-lg shadow-xl shadow-black/50 z-50 py-1 animate-fade-in">
                  {allRoles.map((role) => (
                    <button
                      key={role}
                      onClick={() => handleRoleChange(role)}
                      className={`w-full flex items-center gap-2 px-3 py-2 text-xs hover:bg-carbon/60 transition-colors text-left cursor-pointer ${
                        currentUserRole === role ? roleColors[role] : 'text-text-secondary'
                      }`}
                    >
                      {currentUserRole === role && <Check className="w-3 h-3" />}
                      {roleLabels[role]}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <button
              onClick={handleLogout}
              className="p-1.5 text-text-muted hover:text-crimson transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
        <WorkerTerminal />
      </div>
    );
  }

  // ─── Desktop Layout ─────────────────────────────────────
  return (
    <div className="min-h-screen bg-carbon flex">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-30 flex flex-col bg-slate-card border-r border-border-subtle transition-all duration-300 ${
          sidebarOpen ? 'w-60' : 'w-[68px]'
        }`}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 py-4 border-b border-border-subtle min-h-[64px]">
          <div className="w-9 h-9 rounded-xl bg-amber-primary/10 border border-amber-primary/20 flex items-center justify-center flex-shrink-0">
            <Warehouse className="w-5 h-5 text-amber-primary" />
          </div>
          {sidebarOpen && (
            <div className="animate-fade-in">
              <h1 className="text-sm font-bold text-text-primary leading-tight">Stockerly</h1>
              <span className="text-[10px] text-amber-primary font-medium">Enterprise OS</span>
            </div>
          )}
        </div>

        {/* Nav Items */}
        <nav className="flex-1 py-3 px-2 space-y-1 overflow-y-auto">
          {visibleNav.map((item) => {
            const active = currentScreen === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentScreen(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                  active
                    ? 'bg-amber-primary/10 text-amber-primary border border-amber-primary/20'
                    : 'text-text-muted hover:text-text-secondary hover:bg-carbon/40 border border-transparent'
                }`}
                title={!sidebarOpen ? item.label : undefined}
              >
                <span className="flex-shrink-0">{item.icon}</span>
                {sidebarOpen && <span className="animate-fade-in">{item.label}</span>}
              </button>
            );
          })}
        </nav>

        {/* Role switcher */}
        <div className="px-2 py-3 border-t border-border-subtle">
          <div className="relative">
            <button
              onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm hover:bg-carbon/40 transition-colors cursor-pointer ${
                sidebarOpen ? '' : 'justify-center'
              }`}
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-primary/20 to-carbon border border-border-subtle flex items-center justify-center flex-shrink-0">
                <User className="w-4 h-4 text-amber-primary" />
              </div>
              {sidebarOpen && (
                <div className="flex-1 text-left animate-fade-in min-w-0">
                  <span className={`text-xs font-medium ${roleColors[currentUserRole]} block truncate`}>
                    {roleLabels[currentUserRole]}
                  </span>
                  <span className="text-[10px] text-text-muted block">Switch Role ▾</span>
                </div>
              )}
            </button>

            {roleDropdownOpen && (
              <div className="absolute bottom-full mb-1 left-0 right-0 bg-slate-card border border-border-subtle rounded-lg shadow-xl shadow-black/50 py-1 z-50 animate-fade-in">
                <div className="px-3 py-1.5 text-[10px] text-text-muted uppercase tracking-wider">Switch Role</div>
                {allRoles.map((role) => (
                  <button
                    key={role}
                    onClick={() => handleRoleChange(role)}
                    className={`w-full flex items-center gap-2 px-3 py-2 text-xs hover:bg-carbon/60 transition-colors text-left cursor-pointer ${
                      currentUserRole === role ? roleColors[role] + ' font-medium' : 'text-text-secondary'
                    }`}
                  >
                    {currentUserRole === role && <Check className="w-3 h-3 flex-shrink-0" />}
                    <span className="truncate">{roleLabels[role]}</span>
                  </button>
                ))}
                <div className="border-t border-border-subtle mt-1 pt-1">
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-3 py-2 text-xs text-crimson hover:bg-crimson/10 transition-colors text-left cursor-pointer"
                  >
                    <LogOut className="w-3 h-3" />
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main
        className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'ml-60' : 'ml-[68px]'}`}
      >
        {/* Top bar */}
        <header className="sticky top-0 z-20 bg-carbon/80 backdrop-blur-xl border-b border-border-subtle px-6 py-3 flex items-center justify-between min-h-[64px]">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-lg hover:bg-slate-card text-text-muted hover:text-text-secondary transition-colors cursor-pointer"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div>
              <h2 className="text-base font-semibold text-text-primary">
                {navItems.find((n) => n.id === currentScreen)?.label || 'Dashboard'}
              </h2>
              <p className="text-[11px] text-text-muted">
                Logged in as {roleLabels[currentUserRole]}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-slate-card border border-border-subtle rounded-lg">
              <div className="w-2 h-2 rounded-full bg-ops-green animate-pulse" />
              <span className="text-[11px] text-text-muted">All Systems Operational</span>
            </div>
            <span className="text-[11px] text-text-muted font-mono hidden lg:inline">
              {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
            </span>
          </div>
        </header>

        {/* Content Area */}
        <div className="p-6">
          {currentScreen === 'dashboard' && <ExecutiveDashboard />}
          {currentScreen === 'inventory' && <InventoryLedger userRole={currentUserRole} />}
          {currentScreen === 'orders' && (
            <OrderManagement isNewOrderOpen={isNewOrderOpen} setIsNewOrderOpen={setIsNewOrderOpen} />
          )}
          {currentScreen === 'sku-catalog' && <SKUCatalog />}
          {currentScreen === 'admin' && <AdminPanel />}
          {currentScreen === 'billing' && <BillingDashboard />}
        </div>
      </main>
    </div>
  );
};

export default App;
