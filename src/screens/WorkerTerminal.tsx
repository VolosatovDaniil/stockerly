import React, { useState } from 'react';
import {
  Scan, ArrowDownToLine, ArrowUpFromLine, ChevronLeft,
  Zap, AlertOctagon, Package, MapPin, User,
  CheckCircle, X, ScanBarcode
} from 'lucide-react';

type WorkerView = 'home' | 'receiving' | 'picking';

const WorkerTerminal: React.FC = () => {
  const [currentView, setCurrentView] = useState<WorkerView>('home');
  const [scanSimulated, setScanSimulated] = useState(false);
  const [defectTriggered, setDefectTriggered] = useState(false);

  const handleSimulateScan = () => {
    setScanSimulated(true);
  };

  const handleTriggerDefect = () => {
    setDefectTriggered(true);
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-80px)] p-4">
      {/* Mobile device frame */}
      <div className="w-[390px] min-h-[700px] bg-carbon rounded-3xl border-2 border-border-subtle shadow-2xl shadow-black/60 overflow-hidden flex flex-col relative">
        {/* Status bar */}
        <div className="px-6 py-3 flex items-center justify-between border-b border-border-subtle bg-slate-card">
          <div className="flex items-center gap-2">
            <Scan className="w-4 h-4 text-amber-primary" />
            <span className="text-xs font-bold text-amber-primary tracking-wide">STOCKERLY</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-ops-green" />
            <span className="text-[10px] text-text-muted font-mono">WORKER MODE</span>
          </div>
        </div>

        {/* Content area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* HOME VIEW */}
          {currentView === 'home' && (
            <div className="flex-1 flex flex-col p-5 gap-5 animate-fade-in">
              {/* Welcome */}
              <div className="text-center py-4">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-primary/10 border border-amber-primary/20 flex items-center justify-center mb-3">
                  <Package className="w-8 h-8 text-amber-primary" />
                </div>
                <h2 className="text-xl font-bold text-text-primary">Warehouse Terminal</h2>
                <p className="text-xs text-text-muted mt-1">Select your task to begin</p>
              </div>

              {/* Giant touch targets */}
              <button
                onClick={() => { setCurrentView('receiving'); setScanSimulated(false); }}
                className="flex-1 min-h-[120px] bg-slate-card rounded-2xl border-2 border-border-subtle hover:border-ops-green/40 transition-all flex flex-col items-center justify-center gap-3 active:scale-[0.98] cursor-pointer"
              >
                <div className="w-14 h-14 rounded-xl bg-ops-green/10 flex items-center justify-center">
                  <ArrowDownToLine className="w-7 h-7 text-ops-green" />
                </div>
                <span className="text-lg font-bold text-text-primary tracking-wide">INBOUND RECEIVING</span>
                <span className="text-xs text-text-muted">Scan & verify incoming shipments</span>
              </button>

              <button
                onClick={() => { setCurrentView('picking'); setDefectTriggered(false); }}
                className="flex-1 min-h-[120px] bg-slate-card rounded-2xl border-2 border-border-subtle hover:border-steel-blue/40 transition-all flex flex-col items-center justify-center gap-3 active:scale-[0.98] cursor-pointer"
              >
                <div className="w-14 h-14 rounded-xl bg-steel-blue/10 flex items-center justify-center">
                  <ArrowUpFromLine className="w-7 h-7 text-steel-blue" />
                </div>
                <span className="text-lg font-bold text-text-primary tracking-wide">OUTBOUND PICKING LIST</span>
                <span className="text-xs text-text-muted">Pick & pack orders for dispatch</span>
              </button>

              {/* Quick stats */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-card rounded-xl border border-border-subtle p-3 text-center">
                  <span className="text-xs text-text-muted">Tasks Today</span>
                  <div className="text-lg font-bold font-mono text-text-primary mt-1">12</div>
                </div>
                <div className="bg-slate-card rounded-xl border border-border-subtle p-3 text-center">
                  <span className="text-xs text-text-muted">Completed</span>
                  <div className="text-lg font-bold font-mono text-ops-green mt-1">8</div>
                </div>
              </div>
            </div>
          )}

          {/* RECEIVING VIEW */}
          {currentView === 'receiving' && (
            <div className="flex-1 flex flex-col animate-fade-in">
              {/* Back nav */}
              <button
                onClick={() => setCurrentView('home')}
                className="flex items-center gap-2 px-5 py-3 text-text-muted hover:text-text-secondary transition-colors border-b border-border-subtle cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span className="text-sm">Back to Home</span>
              </button>

              <div className="flex-1 flex flex-col p-5 gap-4">
                <div className="text-center">
                  <h3 className="text-lg font-bold text-ops-green">INBOUND RECEIVING</h3>
                  <p className="text-xs text-text-muted mt-1">PO #PO-20490 • MedLine Logistics</p>
                </div>

                {!scanSimulated ? (
                  <>
                    {/* Scanner graphic */}
                    <div className="flex-1 flex flex-col items-center justify-center bg-slate-card rounded-2xl border-2 border-dashed border-border-subtle p-6 relative overflow-hidden">
                      {/* Scan line animation */}
                      <div className="absolute inset-x-4 top-4 bottom-4">
                        <div className="absolute w-full h-0.5 bg-gradient-to-r from-transparent via-ops-green/60 to-transparent animate-scan-line" />
                      </div>

                      <ScanBarcode className="w-20 h-20 text-text-muted/30 mb-4" />
                      <span className="text-sm font-medium text-text-muted">Awaiting Laser Scanner Input</span>
                      <span className="text-[10px] text-text-muted/60 mt-1">Point scanner at barcode to begin</span>

                      {/* Crosshair corners */}
                      <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-ops-green/40" />
                      <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-ops-green/40" />
                      <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-ops-green/40" />
                      <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-ops-green/40" />
                    </div>

                    {/* Simulate scanner button */}
                    <button
                      onClick={handleSimulateScan}
                      className="w-full py-4 bg-amber-primary hover:bg-amber-dim text-carbon font-bold text-sm rounded-xl flex items-center justify-center gap-2 active:scale-[0.98] transition-all cursor-pointer"
                    >
                      <Zap className="w-5 h-5" />
                      Simulate Scanner Wedge Ingestion
                    </button>
                  </>
                ) : (
                  /* Scanned result */
                  <div className="flex-1 flex flex-col gap-4 animate-fade-in">
                    <div className="flex items-center gap-2 p-3 bg-ops-green/10 border border-ops-green/20 rounded-xl">
                      <CheckCircle className="w-5 h-5 text-ops-green flex-shrink-0" />
                      <span className="text-sm font-medium text-ops-green">Barcode scanned successfully</span>
                    </div>

                    <div className="bg-slate-card rounded-xl border border-border-subtle p-4 space-y-4">
                      <h4 className="text-sm font-semibold text-text-primary">Scanned Item Details</h4>

                      <div className="space-y-3">
                        <div>
                          <label className="block text-[10px] text-text-muted uppercase tracking-wider mb-1">UPC Barcode</label>
                          <div className="px-3 py-2.5 bg-carbon border border-border-subtle rounded-lg font-mono text-amber-primary text-sm font-medium">
                            098765432101
                          </div>
                        </div>
                        <div>
                          <label className="block text-[10px] text-text-muted uppercase tracking-wider mb-1">SKU Match</label>
                          <div className="px-3 py-2.5 bg-carbon border border-border-subtle rounded-lg font-mono text-text-primary text-sm">
                            SKU-01056 — Surgical Masks N95
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[10px] text-text-muted uppercase tracking-wider mb-1">Batch Number</label>
                            <div className="px-3 py-2.5 bg-carbon border border-ops-green/30 rounded-lg font-mono text-ops-green text-sm font-medium">
                              BTH-2026-0623
                            </div>
                          </div>
                          <div>
                            <label className="block text-[10px] text-text-muted uppercase tracking-wider mb-1">Expiration Date</label>
                            <div className="px-3 py-2.5 bg-carbon border border-ops-green/30 rounded-lg font-mono text-ops-green text-sm font-medium">
                              2027-02-15
                            </div>
                          </div>
                        </div>
                        <div>
                          <label className="block text-[10px] text-text-muted uppercase tracking-wider mb-1">Quantity Received</label>
                          <div className="px-3 py-2.5 bg-carbon border border-border-subtle rounded-lg font-mono text-text-primary text-sm">
                            2,000 units — 20 cases
                          </div>
                        </div>
                      </div>
                    </div>

                    <button className="w-full py-4 bg-ops-green hover:bg-ops-green/90 text-carbon font-bold text-sm rounded-xl flex items-center justify-center gap-2 active:scale-[0.98] transition-all cursor-pointer">
                      <CheckCircle className="w-5 h-5" />
                      Confirm & Put Away
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* PICKING VIEW */}
          {currentView === 'picking' && (
            <div className="flex-1 flex flex-col animate-fade-in relative">
              {/* Defect overlay */}
              {defectTriggered && (
                <div className="absolute inset-0 z-50 bg-crimson flex flex-col items-center justify-center p-6 text-center animate-fade-in">
                  <AlertOctagon className="w-20 h-20 text-white mb-4 animate-pulse" />
                  <h2 className="text-xl font-black text-white uppercase tracking-wider mb-2">
                    CRITICAL REJECTION ALERT
                  </h2>
                  <div className="w-16 h-0.5 bg-white/40 rounded mb-4" />
                  <p className="text-base font-bold text-white/90 uppercase tracking-wide leading-relaxed">
                    FEFO ROUTING VIOLATION —<br />INCORRECT BATCH SCANNED
                  </p>
                  <div className="mt-6 bg-white/10 rounded-xl p-4 w-full">
                    <div className="text-sm text-white/80 space-y-2">
                      <div className="flex justify-between">
                        <span>Expected Batch:</span>
                        <span className="font-mono font-bold">LT-7713</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Scanned Batch:</span>
                        <span className="font-mono font-bold text-white">LT-7712</span>
                      </div>
                      <div className="flex justify-between">
                        <span>FEFO Rule:</span>
                        <span className="font-mono font-bold">FIRST EXPIRY, FIRST OUT</span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => setDefectTriggered(false)}
                    className="mt-6 w-full py-4 bg-white text-crimson font-black text-sm rounded-xl flex items-center justify-center gap-2 active:scale-[0.98] transition-all cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                    ACKNOWLEDGE & RE-SCAN
                  </button>
                </div>
              )}

              {/* Back nav */}
              <button
                onClick={() => setCurrentView('home')}
                className="flex items-center gap-2 px-5 py-3 text-text-muted hover:text-text-secondary transition-colors border-b border-border-subtle cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span className="text-sm">Back to Home</span>
              </button>

              <div className="flex-1 flex flex-col p-5 gap-4">
                <div className="text-center">
                  <h3 className="text-lg font-bold text-steel-blue">OUTBOUND PICKING</h3>
                  <p className="text-xs text-text-muted mt-1">SO #SO-10234 • BioTech Solutions</p>
                </div>

                {/* Location directive */}
                <div className="bg-slate-card rounded-2xl border-2 border-steel-blue/30 p-6 text-center">
                  <span className="text-xs text-text-muted uppercase tracking-wider">Navigate to Cell Location</span>
                  <div className="flex items-center justify-center gap-2 mt-2">
                    <MapPin className="w-6 h-6 text-steel-blue" />
                    <span className="text-4xl font-black text-text-primary font-mono tracking-wider">A-12-03</span>
                  </div>
                  <div className="mt-3 flex items-center justify-center gap-4 text-xs text-text-muted">
                    <span>Aisle A • Rack 12 • Level 03</span>
                  </div>
                </div>

                {/* Target details */}
                <div className="bg-slate-card rounded-xl border border-border-subtle p-4 space-y-3">
                  <div className="flex items-center gap-2 mb-1">
                    <User className="w-3.5 h-3.5 text-text-muted" />
                    <span className="text-xs text-text-muted uppercase tracking-wider">Target Client</span>
                  </div>
                  <div className="px-3 py-2 bg-carbon rounded-lg border border-border-subtle text-sm text-text-primary font-medium">
                    BioTech Solutions
                  </div>

                  <div>
                    <span className="text-xs text-text-muted uppercase tracking-wider">SKU to Pick</span>
                    <div className="px-3 py-2 mt-1 bg-carbon rounded-lg border border-border-subtle font-mono text-amber-primary text-sm font-medium">
                      SKU-02100 — Lab Reagent Kit A
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <span className="text-[10px] text-text-muted uppercase tracking-wider">Required Batch</span>
                      <div className="px-3 py-2 mt-1 bg-carbon rounded-lg border border-border-subtle font-mono text-text-primary text-sm">
                        LT-5501
                      </div>
                    </div>
                    <div>
                      <span className="text-[10px] text-text-muted uppercase tracking-wider">Pick Qty</span>
                      <div className="px-3 py-2 mt-1 bg-carbon rounded-lg border border-border-subtle font-mono text-text-primary text-sm font-medium">
                        50 units
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="space-y-3 mt-auto">
                  <button className="w-full py-4 bg-ops-green hover:bg-ops-green/90 text-carbon font-bold text-sm rounded-xl flex items-center justify-center gap-2 active:scale-[0.98] transition-all cursor-pointer">
                    <CheckCircle className="w-5 h-5" />
                    Confirm Pick Complete
                  </button>

                  <button
                    onClick={handleTriggerDefect}
                    className="w-full py-4 bg-crimson/10 hover:bg-crimson/20 border-2 border-crimson/30 text-crimson font-bold text-sm rounded-xl flex items-center justify-center gap-2 active:scale-[0.98] transition-all cursor-pointer"
                  >
                    <AlertOctagon className="w-5 h-5" />
                    Trigger Defect Event (Demo)
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom bar */}
        <div className="px-5 py-3 border-t border-border-subtle bg-slate-card flex items-center justify-center gap-1">
          <span className="text-[10px] text-text-muted">Worker ID: </span>
          <span className="text-[10px] font-mono text-text-secondary">WRK-0042</span>
          <span className="text-[10px] text-text-muted"> • </span>
          <span className="text-[10px] text-text-muted">Shift: </span>
          <span className="text-[10px] font-mono text-text-secondary">DAY-A</span>
        </div>
      </div>
    </div>
  );
};

export default WorkerTerminal;
