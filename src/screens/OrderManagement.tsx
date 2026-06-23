import React, { useState } from 'react';
import {
  Plus, X, ChevronRight, ChevronLeft, FileText,
  ArrowDownToLine, ArrowUpFromLine, Check, Package,
  MapPin, Calendar, User, Truck
} from 'lucide-react';
import { orders } from '../data';
import type { OrderType, OrderStatus } from '../types';

interface OrderManagementProps {
  isNewOrderOpen: boolean;
  setIsNewOrderOpen: (open: boolean) => void;
}

const statusStyles: Record<OrderStatus, { color: string; bg: string; border: string }> = {
  Draft: { color: 'text-text-muted', bg: 'bg-white/5', border: 'border-border-subtle' },
  Confirmed: { color: 'text-steel-blue', bg: 'bg-steel-blue/10', border: 'border-steel-blue/20' },
  'In Transit': { color: 'text-amber-primary', bg: 'bg-amber-primary/10', border: 'border-amber-primary/20' },
  Received: { color: 'text-ops-green', bg: 'bg-ops-green/10', border: 'border-ops-green/20' },
  Shipped: { color: 'text-ops-green', bg: 'bg-ops-green/10', border: 'border-ops-green/20' },
  Cancelled: { color: 'text-crimson', bg: 'bg-crimson/10', border: 'border-crimson/20' },
};

const OrderManagement: React.FC<OrderManagementProps> = ({ isNewOrderOpen, setIsNewOrderOpen }) => {
  const [activeTab, setActiveTab] = useState<OrderType>('PO');
  const [wizardStep, setWizardStep] = useState(1);
  const [orderForm, setOrderForm] = useState({
    client: '',
    facility: '',
    expectedDate: '',
    notes: '',
    lineItems: [
      { sku: 'SKU-00412', productName: 'Insulin Vials 10mL', quantity: 500, lotNumber: 'LT-NEW-001' },
      { sku: 'SKU-01055', productName: 'Surgical Gloves (L)', quantity: 2000, lotNumber: 'LT-NEW-002' },
    ],
  });

  const filteredOrders = orders.filter((o) => o.type === activeTab);

  const resetWizard = () => {
    setWizardStep(1);
    setIsNewOrderOpen(false);
  };

  const tabs: { key: OrderType; label: string; icon: React.ReactNode }[] = [
    { key: 'PO', label: 'Inbound Purchase Orders (PO)', icon: <ArrowDownToLine className="w-4 h-4" /> },
    { key: 'SO', label: 'Outbound Sales Orders (SO)', icon: <ArrowUpFromLine className="w-4 h-4" /> },
  ];

  return (
    <div className="space-y-4 relative">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-amber-primary/10 flex items-center justify-center">
            <Package className="w-5 h-5 text-amber-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-text-primary">Order Management Console</h2>
            <p className="text-xs text-text-muted">{orders.length} total orders across all channels</p>
          </div>
        </div>
        <button
          onClick={() => setIsNewOrderOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-amber-primary hover:bg-amber-dim text-carbon font-semibold text-sm rounded-xl transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Create New Order
        </button>
      </div>

      {/* Tabs */}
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

        {/* Orders Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border-subtle">
                <th className="px-4 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Order #</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Client</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Status</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Created</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Expected</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-text-muted uppercase tracking-wider">Line Items</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-text-muted uppercase tracking-wider">Total Units</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Facility</th>
                <th className="px-4 py-3 text-center text-xs font-medium text-text-muted uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => {
                const ss = statusStyles[order.status];
                return (
                  <tr key={order.id} className="border-b border-border-subtle hover:bg-carbon/30 transition-colors">
                    <td className="px-4 py-3">
                      <span className="font-mono text-amber-primary font-medium text-xs">{order.orderNumber}</span>
                    </td>
                    <td className="px-4 py-3 text-text-secondary text-xs">{order.client}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex px-2 py-0.5 rounded-md text-[11px] font-medium border ${ss.color} ${ss.bg} ${ss.border}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-mono text-text-muted text-xs">{order.createdDate}</td>
                    <td className="px-4 py-3 font-mono text-text-muted text-xs">{order.expectedDate}</td>
                    <td className="px-4 py-3 text-right font-mono text-text-primary text-xs">{order.lineItems}</td>
                    <td className="px-4 py-3 text-right font-mono text-text-primary text-xs font-medium">{order.totalUnits.toLocaleString()}</td>
                    <td className="px-4 py-3 text-xs text-text-muted">{order.facility}</td>
                    <td className="px-4 py-3 text-center">
                      <button className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-carbon border border-border-subtle rounded-lg text-[11px] text-text-muted hover:text-text-primary hover:border-border-focus transition-colors cursor-pointer">
                        <FileText className="w-3 h-3" />
                        Export BOL
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div className="px-4 py-3 border-t border-border-subtle flex items-center justify-between">
          <span className="text-xs text-text-muted">Showing {filteredOrders.length} {activeTab === 'PO' ? 'purchase' : 'sales'} orders</span>
        </div>
      </div>

      {/* Slide-Over Drawer */}
      {isNewOrderOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 animate-fade-in"
            onClick={resetWizard}
          />

          {/* Drawer Panel */}
          <div className="fixed top-0 right-0 bottom-0 w-full max-w-lg bg-slate-card border-l border-border-subtle z-50 flex flex-col animate-slide-in-right shadow-2xl shadow-black/60">
            {/* Drawer Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-border-subtle">
              <div>
                <h3 className="text-base font-semibold text-text-primary">Create New Order</h3>
                <p className="text-xs text-text-muted mt-0.5">Step {wizardStep} of 3</p>
              </div>
              <button
                onClick={resetWizard}
                className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-carbon/60 text-text-muted hover:text-text-primary transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Step Indicator */}
            <div className="px-6 py-4 border-b border-border-subtle">
              <div className="flex items-center gap-2">
                {[1, 2, 3].map((step) => (
                  <React.Fragment key={step}>
                    <div className={`flex items-center gap-2 ${wizardStep >= step ? 'text-amber-primary' : 'text-text-muted'}`}>
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border-2 ${
                        wizardStep > step
                          ? 'bg-amber-primary border-amber-primary text-carbon'
                          : wizardStep === step
                          ? 'border-amber-primary text-amber-primary'
                          : 'border-border-subtle text-text-muted'
                      }`}>
                        {wizardStep > step ? <Check className="w-3.5 h-3.5" /> : step}
                      </div>
                      <span className={`text-xs font-medium hidden sm:inline ${wizardStep >= step ? 'text-text-primary' : 'text-text-muted'}`}>
                        {step === 1 ? 'Meta Details' : step === 2 ? 'Line Items' : 'Confirmation'}
                      </span>
                    </div>
                    {step < 3 && (
                      <div className={`flex-1 h-px ${wizardStep > step ? 'bg-amber-primary' : 'bg-border-subtle'}`} />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Drawer Content */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {wizardStep === 1 && (
                <div className="space-y-5 animate-fade-in">
                  <div>
                    <label className="block text-xs font-medium text-text-secondary mb-1.5 uppercase tracking-wider">
                      Order Type
                    </label>
                    <div className="flex gap-2">
                      <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-amber-primary/10 border border-amber-primary/30 rounded-xl text-amber-primary text-sm font-medium cursor-pointer">
                        <ArrowDownToLine className="w-4 h-4" />
                        Purchase Order (PO)
                      </button>
                      <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-carbon border border-border-subtle rounded-xl text-text-muted text-sm hover:text-text-secondary hover:border-border-focus transition-colors cursor-pointer">
                        <ArrowUpFromLine className="w-4 h-4" />
                        Sales Order (SO)
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-text-secondary mb-1.5 uppercase tracking-wider">
                      <User className="w-3 h-3 inline mr-1" /> Client / Tenant
                    </label>
                    <select
                      value={orderForm.client}
                      onChange={(e) => setOrderForm({ ...orderForm, client: e.target.value })}
                      className="w-full px-4 py-3 bg-carbon border border-border-subtle rounded-xl text-sm text-text-primary focus:outline-none focus:border-border-focus transition-colors"
                    >
                      <option value="">Select client...</option>
                      <option value="NovaPharma Inc.">NovaPharma Inc.</option>
                      <option value="MedLine Logistics">MedLine Logistics</option>
                      <option value="FreshDirect Foods">FreshDirect Foods</option>
                      <option value="BioTech Solutions">BioTech Solutions</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-text-secondary mb-1.5 uppercase tracking-wider">
                      <MapPin className="w-3 h-3 inline mr-1" /> Destination Facility
                    </label>
                    <select
                      value={orderForm.facility}
                      onChange={(e) => setOrderForm({ ...orderForm, facility: e.target.value })}
                      className="w-full px-4 py-3 bg-carbon border border-border-subtle rounded-xl text-sm text-text-primary focus:outline-none focus:border-border-focus transition-colors"
                    >
                      <option value="">Select facility...</option>
                      <option value="ORD">Chicago O'Hare Hub (ORD)</option>
                      <option value="DFW">Dallas Fort Worth Hub (DFW)</option>
                      <option value="EWR">Newark Liberty Hub (EWR)</option>
                      <option value="LAX">Los Angeles Hub (LAX)</option>
                      <option value="ATL">Atlanta Metro Hub (ATL)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-text-secondary mb-1.5 uppercase tracking-wider">
                      <Calendar className="w-3 h-3 inline mr-1" /> Expected Delivery Date
                    </label>
                    <input
                      type="date"
                      value={orderForm.expectedDate}
                      onChange={(e) => setOrderForm({ ...orderForm, expectedDate: e.target.value })}
                      className="w-full px-4 py-3 bg-carbon border border-border-subtle rounded-xl text-sm text-text-primary focus:outline-none focus:border-border-focus transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-text-secondary mb-1.5 uppercase tracking-wider">
                      Notes / Special Instructions
                    </label>
                    <textarea
                      value={orderForm.notes}
                      onChange={(e) => setOrderForm({ ...orderForm, notes: e.target.value })}
                      placeholder="Temperature-sensitive cargo. Dock appointment required."
                      rows={3}
                      className="w-full px-4 py-3 bg-carbon border border-border-subtle rounded-xl text-sm text-text-primary placeholder:text-text-muted/50 focus:outline-none focus:border-border-focus transition-colors resize-none"
                    />
                  </div>
                </div>
              )}

              {wizardStep === 2 && (
                <div className="space-y-4 animate-fade-in">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-semibold text-text-primary">Line Items</h4>
                    <button className="flex items-center gap-1.5 px-3 py-1.5 bg-carbon border border-border-subtle rounded-lg text-xs text-text-muted hover:text-text-primary hover:border-border-focus transition-colors cursor-pointer">
                      <Plus className="w-3 h-3" />
                      Add Line
                    </button>
                  </div>

                  {orderForm.lineItems.map((item, idx) => (
                    <div key={idx} className="bg-carbon rounded-xl border border-border-subtle p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-amber-primary">Line #{idx + 1}</span>
                        <button className="text-text-muted hover:text-crimson transition-colors cursor-pointer">
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10px] text-text-muted uppercase tracking-wider mb-1">SKU</label>
                          <input
                            type="text"
                            value={item.sku}
                            readOnly
                            className="w-full px-3 py-2 bg-slate-card border border-border-subtle rounded-lg text-xs font-mono text-text-primary"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] text-text-muted uppercase tracking-wider mb-1">Lot #</label>
                          <input
                            type="text"
                            value={item.lotNumber}
                            readOnly
                            className="w-full px-3 py-2 bg-slate-card border border-border-subtle rounded-lg text-xs font-mono text-text-primary"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-[10px] text-text-muted uppercase tracking-wider mb-1">Product</label>
                        <input
                          type="text"
                          value={item.productName}
                          readOnly
                          className="w-full px-3 py-2 bg-slate-card border border-border-subtle rounded-lg text-xs text-text-secondary"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-text-muted uppercase tracking-wider mb-1">Quantity</label>
                        <input
                          type="number"
                          value={item.quantity}
                          readOnly
                          className="w-full px-3 py-2 bg-slate-card border border-border-subtle rounded-lg text-xs font-mono text-text-primary"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {wizardStep === 3 && (
                <div className="space-y-5 animate-fade-in">
                  <div className="bg-carbon rounded-xl border border-border-subtle p-5">
                    <h4 className="text-sm font-semibold text-text-primary mb-4">Order Summary</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between text-xs">
                        <span className="text-text-muted">Order Type</span>
                        <span className="text-text-primary font-medium">Purchase Order (PO)</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-text-muted">Client</span>
                        <span className="text-text-primary font-medium">{orderForm.client || 'NovaPharma Inc.'}</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-text-muted">Facility</span>
                        <span className="text-text-primary font-medium">{orderForm.facility || 'Chicago O\'Hare Hub (ORD)'}</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-text-muted">Expected Delivery</span>
                        <span className="text-text-primary font-medium font-mono">{orderForm.expectedDate || '2026-06-30'}</span>
                      </div>
                      <div className="h-px bg-border-subtle my-2" />
                      <div className="flex justify-between text-xs">
                        <span className="text-text-muted">Line Items</span>
                        <span className="text-text-primary font-medium">{orderForm.lineItems.length}</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-text-muted">Total Units</span>
                        <span className="text-amber-primary font-bold font-mono">
                          {orderForm.lineItems.reduce((s, i) => s + i.quantity, 0).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Line items summary */}
                  <div className="bg-carbon rounded-xl border border-border-subtle p-5">
                    <h4 className="text-sm font-semibold text-text-primary mb-3">Line Items Detail</h4>
                    {orderForm.lineItems.map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between py-2 border-b border-border-subtle last:border-0">
                        <div>
                          <span className="text-xs font-mono text-amber-primary">{item.sku}</span>
                          <p className="text-xs text-text-muted mt-0.5">{item.productName}</p>
                        </div>
                        <span className="text-xs font-mono text-text-primary font-medium">{item.quantity.toLocaleString()} units</span>
                      </div>
                    ))}
                  </div>

                  {/* BOL Export stub */}
                  <button className="w-full flex items-center justify-center gap-2 py-3 bg-carbon border border-border-subtle rounded-xl text-sm text-text-secondary hover:text-text-primary hover:border-border-focus transition-colors cursor-pointer">
                    <Truck className="w-4 h-4" />
                    Export Bill of Lading (BOL) — PDF
                  </button>
                </div>
              )}
            </div>

            {/* Drawer Footer */}
            <div className="px-6 py-4 border-t border-border-subtle flex items-center justify-between">
              <button
                onClick={() => wizardStep > 1 ? setWizardStep(wizardStep - 1) : resetWizard()}
                className="flex items-center gap-2 px-4 py-2.5 text-sm text-text-muted hover:text-text-secondary transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                {wizardStep === 1 ? 'Cancel' : 'Back'}
              </button>
              {wizardStep < 3 ? (
                <button
                  onClick={() => setWizardStep(wizardStep + 1)}
                  className="flex items-center gap-2 px-5 py-2.5 bg-amber-primary hover:bg-amber-dim text-carbon font-semibold text-sm rounded-xl transition-colors cursor-pointer"
                >
                  Continue
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={resetWizard}
                  className="flex items-center gap-2 px-5 py-2.5 bg-ops-green hover:bg-ops-green/90 text-carbon font-semibold text-sm rounded-xl transition-colors cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  Submit Order
                </button>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default OrderManagement;
