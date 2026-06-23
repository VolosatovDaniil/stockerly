import React, { useState } from 'react';
import {
  Shield, Lock, Mail, Eye, EyeOff, ArrowRight, Fingerprint, CheckCircle,
  ChevronLeft, ChevronRight, Building2, Phone, Check, UserPlus,
  Briefcase, MapPin, Thermometer, PenLine, FileCheck
} from 'lucide-react';

interface AuthGatewayProps {
  onAuthenticate: () => void;
}

type AuthView = 'login' | 'mfa' | 'register';

const AuthGateway: React.FC<AuthGatewayProps> = ({ onAuthenticate }) => {
  // ─── Login state ──────────────────────────────────────
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSigningIn, setIsSigningIn] = useState(false);

  // ─── MFA state ────────────────────────────────────────
  const [mfaCode, setMfaCode] = useState<string[]>(['', '', '', '', '', '']);
  const [mfaVerifying, setMfaVerifying] = useState(false);

  // ─── View switching ───────────────────────────────────
  const [authView, setAuthView] = useState<AuthView>('login');
  const [registrationSuccess, setRegistrationSuccess] = useState(false);

  // ─── Registration wizard state ────────────────────────
  const [regStep, setRegStep] = useState(1);
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [showRegConfirmPassword, setShowRegConfirmPassword] = useState(false);
  const [regForm, setRegForm] = useState({
    // Step 1 — User Credentials & Company Profile
    firstName: '',
    lastName: '',
    corpEmail: '',
    regPassword: '',
    confirmPassword: '',
    legalBusinessName: '',
    ein: '',
    businessSector: '',
    // Step 2 — Operations & Shipping Logistics
    street: '',
    city: '',
    state: '',
    zip: '',
    monthlyVolume: '',
    tempZone: '',
    // Step 3 — Admin Contact & Contract Review
    signatoryName: '',
    phoneNumber: '',
    billingConsent: false,
  });

  const updateReg = (field: keyof typeof regForm, value: string | boolean) => {
    setRegForm((prev) => ({ ...prev, [field]: value }));
  };

  // ─── Login handler ────────────────────────────────────
  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSigningIn(true);
    setTimeout(() => {
      setIsSigningIn(false);
      setAuthView('mfa');
    }, 800);
  };

  // ─── MFA handler ──────────────────────────────────────
  const handleMFAInput = (index: number, value: string) => {
    if (value.length > 1) return;
    if (value && !/^\d$/.test(value)) return;
    const newCode = [...mfaCode];
    newCode[index] = value;
    setMfaCode(newCode);

    if (value && index < 5) {
      const next = document.getElementById(`mfa-${index + 1}`);
      next?.focus();
    }

    if (newCode.every((d) => d !== '')) {
      setMfaVerifying(true);
      setTimeout(() => {
        onAuthenticate();
      }, 1200);
    }
  };

  const handleMFAKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !mfaCode[index] && index > 0) {
      const prev = document.getElementById(`mfa-${index - 1}`);
      prev?.focus();
    }
  };

  // ─── Registration submit ──────────────────────────────
  const handleRegSubmit = () => {
    setRegistrationSuccess(true);
    setAuthView('login');
    setRegStep(1);
    setRegForm({
      firstName: '', lastName: '', corpEmail: '', regPassword: '',
      confirmPassword: '', legalBusinessName: '', ein: '', businessSector: '',
      street: '', city: '', state: '', zip: '', monthlyVolume: '', tempZone: '',
      signatoryName: '', phoneNumber: '', billingConsent: false,
    });
  };

  // ─── Shared input style ───────────────────────────────
  const inputClass = 'w-full px-4 py-3 bg-carbon border border-border-subtle rounded-xl text-text-primary text-sm placeholder:text-text-muted/50 focus:outline-none focus:border-amber-primary/40 focus:ring-1 focus:ring-amber-primary/20 transition-all';
  const selectClass = 'w-full px-4 py-3 bg-carbon border border-border-subtle rounded-xl text-sm text-text-primary focus:outline-none focus:border-amber-primary/40 focus:ring-1 focus:ring-amber-primary/20 transition-all appearance-none cursor-pointer';
  const labelClass = 'block text-xs font-medium text-text-secondary mb-1.5 uppercase tracking-wider';

  // ─── Step indicators ──────────────────────────────────
  const stepLabels = ['Credentials & Profile', 'Operations & Logistics', 'Contact & Review'];

  const renderStepIndicator = () => (
    <div className="flex items-center gap-1.5 mb-6">
      {[1, 2, 3].map((step) => (
        <React.Fragment key={step}>
          <div className={`flex items-center gap-1.5 ${regStep >= step ? 'text-amber-primary' : 'text-text-muted'}`}>
            <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all ${regStep > step
                ? 'bg-amber-primary border-amber-primary text-carbon'
                : regStep === step
                  ? 'border-amber-primary text-amber-primary'
                  : 'border-border-subtle text-text-muted'
              }`}>
              {regStep > step ? <Check className="w-3.5 h-3.5" /> : step}
            </div>
            <span className={`text-[10px] font-medium hidden sm:inline ${regStep >= step ? 'text-text-secondary' : 'text-text-muted'}`}>
              {stepLabels[step - 1]}
            </span>
          </div>
          {step < 3 && (
            <div className={`flex-1 h-px transition-colors ${regStep > step ? 'bg-amber-primary' : 'bg-border-subtle'}`} />
          )}
        </React.Fragment>
      ))}
    </div>
  );

  // ═══════════════════════════════════════════════════════
  // RENDER
  // ═══════════════════════════════════════════════════════
  return (
    <div className="min-h-screen bg-carbon flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Ambient glow effects */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-amber-primary/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-steel-blue/5 rounded-full blur-[120px]" />

      <div className={`relative z-10 w-full transition-all duration-300 ${authView === 'register' ? 'max-w-xl' : 'max-w-md'}`}>
        {/* Logo area */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-amber-primary/10 border border-amber-primary/20 mb-4">
            <Shield className="w-8 h-8 text-amber-primary" />
          </div>
          <h1 className="text-2xl font-bold text-text-primary tracking-tight">
            Stockerly <span className="text-amber-primary">Enterprise OS</span>
          </h1>
          <p className="text-text-secondary text-sm mt-1">Industrial-Grade 3PL Warehouse Management</p>
        </div>

        {/* Success Banner (after registration) */}
        {registrationSuccess && authView === 'login' && (
          <div className="mb-4 flex items-center gap-2.5 px-4 py-3 bg-ops-green/10 border border-ops-green/20 rounded-xl animate-fade-in">
            <CheckCircle className="w-5 h-5 text-ops-green flex-shrink-0" />
            <span className="text-sm font-medium text-ops-green">
              Application Submitted. Check your email for identity activation.
            </span>
          </div>
        )}

        {/* ─── AUTH CARD ─────────────────────────────── */}
        <div className="bg-slate-card rounded-2xl border border-border-subtle p-8 shadow-2xl shadow-black/40">

          {/* ═══ LOGIN VIEW ═══ */}
          {authView === 'login' && (
            <>
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-text-primary">Sign In</h2>
                <p className="text-text-muted text-sm mt-1">Enter your credentials to access the platform</p>
              </div>

              <form onSubmit={handleSignIn} className="space-y-5">
                {/* Email field */}
                <div className="relative">
                  <label htmlFor="auth-email" className={labelClass}>
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                    <input
                      id="auth-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="admin@stockerly.io"
                      className={`${inputClass} pl-10`}
                    />
                  </div>
                </div>

                {/* Password field */}
                <div className="relative">
                  <label htmlFor="auth-password" className={labelClass}>
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                    <input
                      id="auth-password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className={`${inputClass} pl-10 pr-12`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-secondary transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Remember & Forgot */}
                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="w-3.5 h-3.5 rounded border-border-subtle bg-carbon accent-amber-primary" />
                    <span className="text-text-muted">Remember me</span>
                  </label>
                  <button type="button" className="text-amber-primary hover:text-amber-primary/80 text-sm transition-colors">
                    Forgot password?
                  </button>
                </div>

                {/* Sign In Button */}
                <button
                  type="submit"
                  disabled={isSigningIn}
                  className="w-full py-3 bg-amber-primary hover:bg-amber-dim text-carbon font-semibold rounded-xl flex items-center justify-center gap-2 transition-all duration-200 disabled:opacity-70 cursor-pointer"
                >
                  {isSigningIn ? (
                    <div className="w-5 h-5 border-2 border-carbon/30 border-t-carbon rounded-full animate-spin" />
                  ) : (
                    <>
                      Sign In Securely
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

              {/* Register link */}
              <div className="mt-5 pt-5 border-t border-border-subtle text-center">
                <span className="text-text-muted text-sm">New to Stockerly? </span>
                <button
                  onClick={() => { setAuthView('register'); setRegistrationSuccess(false); }}
                  className="text-amber-primary hover:text-amber-primary/80 text-sm font-medium transition-colors cursor-pointer"
                >
                  Register your organization →
                </button>
              </div>
            </>
          )}

          {/* ═══ MFA VIEW ═══ */}
          {authView === 'mfa' && (
            <div className="animate-fade-in">
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-steel-blue/10 border border-steel-blue/20 mb-3">
                  <Fingerprint className="w-6 h-6 text-steel-blue" />
                </div>
                <h2 className="text-lg font-semibold text-text-primary">Two-Factor Authentication</h2>
                <p className="text-text-muted text-sm mt-1">Enter the 6-digit code from your authenticator app</p>
              </div>

              {/* MFA Code Grid */}
              <div className="flex gap-3 justify-center mb-6">
                {mfaCode.map((digit, i) => (
                  <input
                    key={i}
                    id={`mfa-${i}`}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleMFAInput(i, e.target.value)}
                    onKeyDown={(e) => handleMFAKeyDown(i, e)}
                    className="w-12 h-14 text-center text-xl font-mono font-bold bg-carbon border border-border-subtle rounded-xl text-text-primary focus:outline-none focus:border-steel-blue/60 focus:ring-1 focus:ring-steel-blue/30 transition-all"
                    disabled={mfaVerifying}
                  />
                ))}
              </div>

              {/* Verification status */}
              {mfaVerifying && (
                <div className="flex items-center justify-center gap-2 text-ops-green animate-fade-in">
                  <CheckCircle className="w-4 h-4" />
                  <span className="text-sm font-medium">Verified — Establishing session...</span>
                </div>
              )}

              {/* Back button */}
              {!mfaVerifying && (
                <button
                  onClick={() => {
                    setAuthView('login');
                    setMfaCode(['', '', '', '', '', '']);
                  }}
                  className="w-full mt-4 py-2.5 text-text-muted text-sm hover:text-text-secondary transition-colors cursor-pointer"
                >
                  ← Back to Sign In
                </button>
              )}
            </div>
          )}

          {/* ═══ REGISTRATION WIZARD ═══ */}
          {authView === 'register' && (
            <div className="animate-fade-in">
              {/* Header */}
              <div className="mb-5">
                <div className="flex items-center gap-2 mb-1">
                  <UserPlus className="w-5 h-5 text-amber-primary" />
                  <h2 className="text-lg font-semibold text-text-primary">Corporate Registration</h2>
                </div>
                <p className="text-text-muted text-sm">Complete all fields to submit your enterprise onboarding application</p>
              </div>

              {/* Step indicator */}
              {renderStepIndicator()}

              {/* ─── STEP 1: User Credentials & Company Profile ─── */}
              {regStep === 1 && (
                <div className="space-y-4 animate-fade-in">
                  {/* First Name / Last Name row */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="reg-firstName" className={labelClass}>First Name</label>
                      <input
                        id="reg-firstName"
                        type="text"
                        value={regForm.firstName}
                        onChange={(e) => updateReg('firstName', e.target.value)}
                        placeholder="Sarah"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="reg-lastName" className={labelClass}>Last Name</label>
                      <input
                        id="reg-lastName"
                        type="text"
                        value={regForm.lastName}
                        onChange={(e) => updateReg('lastName', e.target.value)}
                        placeholder="Mitchell"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  {/* Corporate Email */}
                  <div>
                    <label htmlFor="reg-email" className={labelClass}>
                      <Mail className="w-3 h-3 inline mr-1 -mt-0.5" />
                      Corporate Email Address
                    </label>
                    <input
                      id="reg-email"
                      type="email"
                      value={regForm.corpEmail}
                      onChange={(e) => updateReg('corpEmail', e.target.value)}
                      placeholder="s.mitchell@naturabev.com"
                      className={inputClass}
                    />
                    <p className="text-[10px] text-text-muted mt-1">Will be used as the account login username</p>
                  </div>

                  {/* Password / Confirm Password row */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="reg-password" className={labelClass}>Password</label>
                      <div className="relative">
                        <input
                          id="reg-password"
                          type={showRegPassword ? 'text' : 'password'}
                          value={regForm.regPassword}
                          onChange={(e) => updateReg('regPassword', e.target.value)}
                          placeholder="••••••••"
                          className={`${inputClass} pr-10`}
                        />
                        <button
                          type="button"
                          onClick={() => setShowRegPassword(!showRegPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-secondary transition-colors"
                        >
                          {showRegPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </div>
                    <div>
                      <label htmlFor="reg-confirmPassword" className={labelClass}>Confirm Password</label>
                      <div className="relative">
                        <input
                          id="reg-confirmPassword"
                          type={showRegConfirmPassword ? 'text' : 'password'}
                          value={regForm.confirmPassword}
                          onChange={(e) => updateReg('confirmPassword', e.target.value)}
                          placeholder="••••••••"
                          className={`${inputClass} pr-10`}
                        />
                        <button
                          type="button"
                          onClick={() => setShowRegConfirmPassword(!showRegConfirmPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-secondary transition-colors"
                        >
                          {showRegConfirmPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </div>
                  </div>
                  <p className="text-[10px] text-text-muted -mt-2 flex items-center gap-1">
                    <Lock className="w-3 h-3 flex-shrink-0" />
                    Min 8 characters, 1 uppercase, 1 special character for SOC 2 compliance
                  </p>

                  {/* Hairline divider */}
                  <div className="h-px bg-border-subtle" />

                  {/* Legal Business Name */}
                  <div>
                    <label htmlFor="reg-business" className={labelClass}>
                      <Building2 className="w-3 h-3 inline mr-1 -mt-0.5" />
                      Legal Business Name
                    </label>
                    <input
                      id="reg-business"
                      type="text"
                      value={regForm.legalBusinessName}
                      onChange={(e) => updateReg('legalBusinessName', e.target.value)}
                      placeholder="NaturaBev Corp"
                      className={inputClass}
                    />
                  </div>

                  {/* EIN + Business Sector row */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="reg-ein" className={labelClass}>EIN (Employer ID Number)</label>
                      <input
                        id="reg-ein"
                        type="text"
                        value={regForm.ein}
                        onChange={(e) => updateReg('ein', e.target.value)}
                        placeholder="XX-XXXXXXX"
                        className={`${inputClass} font-mono`}
                      />
                    </div>
                    <div>
                      <label htmlFor="reg-sector" className={labelClass}>
                        <Briefcase className="w-3 h-3 inline mr-1 -mt-0.5" />
                        Business Sector
                      </label>
                      <div className="relative">
                        <select
                          id="reg-sector"
                          value={regForm.businessSector}
                          onChange={(e) => updateReg('businessSector', e.target.value)}
                          className={selectClass}
                        >
                          <option value="">Select sector...</option>
                          <option value="food_bev">Food &amp; Beverage</option>
                          <option value="consumer_health">Consumer Health</option>
                          <option value="ecommerce">E-commerce Logistics</option>
                          <option value="pharma">Pharma</option>
                        </select>
                        <ChevronRight className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted rotate-90 pointer-events-none" />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ─── STEP 2: Operations & Shipping Logistics ─── */}
              {regStep === 2 && (
                <div className="space-y-4 animate-fade-in">
                  {/* HQ Address */}
                  <div>
                    <label htmlFor="reg-street" className={labelClass}>
                      <MapPin className="w-3 h-3 inline mr-1 -mt-0.5" />
                      Corporate Headquarters Address
                    </label>
                    <input
                      id="reg-street"
                      type="text"
                      value={regForm.street}
                      onChange={(e) => updateReg('street', e.target.value)}
                      placeholder="Street Address"
                      className={`${inputClass} mb-3`}
                    />
                    <div className="grid grid-cols-3 gap-3">
                      <input
                        id="reg-city"
                        type="text"
                        value={regForm.city}
                        onChange={(e) => updateReg('city', e.target.value)}
                        placeholder="City"
                        className={inputClass}
                      />
                      <input
                        id="reg-state"
                        type="text"
                        value={regForm.state}
                        onChange={(e) => updateReg('state', e.target.value)}
                        placeholder="State"
                        className={inputClass}
                      />
                      <input
                        id="reg-zip"
                        type="text"
                        value={regForm.zip}
                        onChange={(e) => updateReg('zip', e.target.value)}
                        placeholder="ZIP"
                        className={`${inputClass} font-mono`}
                      />
                    </div>
                  </div>

                  {/* Monthly Storage Volume */}
                  <div>
                    <label htmlFor="reg-volume" className={labelClass}>
                      <Building2 className="w-3 h-3 inline mr-1 -mt-0.5" />
                      Estimated Monthly Storage Volume
                    </label>
                    <div className="relative">
                      <select
                        id="reg-volume"
                        value={regForm.monthlyVolume}
                        onChange={(e) => updateReg('monthlyVolume', e.target.value)}
                        className={selectClass}
                      >
                        <option value="">Select volume tier...</option>
                        <option value="under_500">&lt;500 Pallet Positions</option>
                        <option value="500_1500">500–1,500 Pallet Positions</option>
                        <option value="1500_plus">1,500+ Enterprise Tier</option>
                      </select>
                      <ChevronRight className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted rotate-90 pointer-events-none" />
                    </div>
                  </div>

                  {/* Primary Temp Zone */}
                  <div>
                    <label htmlFor="reg-tempZone" className={labelClass}>
                      <Thermometer className="w-3 h-3 inline mr-1 -mt-0.5" />
                      Primary Target Temperature Zone
                    </label>
                    <div className="relative">
                      <select
                        id="reg-tempZone"
                        value={regForm.tempZone}
                        onChange={(e) => updateReg('tempZone', e.target.value)}
                        className={selectClass}
                      >
                        <option value="">Select temperature zone...</option>
                        <option value="dry">Dry Ambient</option>
                        <option value="cold">Cold Storage 34–38°F</option>
                        <option value="frozen">Frozen 0°F</option>
                      </select>
                      <ChevronRight className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted rotate-90 pointer-events-none" />
                    </div>
                  </div>

                  {/* Preview card — visual polish */}
                  <div className="mt-2 p-4 bg-carbon rounded-xl border border-border-subtle">
                    <span className="text-[10px] text-text-muted uppercase tracking-wider">Logistics Summary Preview</span>
                    <div className="mt-2 grid grid-cols-3 gap-3 text-center">
                      <div>
                        <span className="text-[10px] text-text-muted block">Location</span>
                        <span className="text-xs text-text-primary font-medium">
                          {regForm.city && regForm.state ? `${regForm.city}, ${regForm.state}` : '—'}
                        </span>
                      </div>
                      <div>
                        <span className="text-[10px] text-text-muted block">Volume</span>
                        <span className="text-xs text-text-primary font-medium">
                          {regForm.monthlyVolume === 'under_500' ? '<500 PP' : regForm.monthlyVolume === '500_1500' ? '500–1.5K PP' : regForm.monthlyVolume === '1500_plus' ? '1.5K+ PP' : '—'}
                        </span>
                      </div>
                      <div>
                        <span className="text-[10px] text-text-muted block">Temp Zone</span>
                        <span className="text-xs text-text-primary font-medium">
                          {regForm.tempZone === 'dry' ? 'Dry' : regForm.tempZone === 'cold' ? 'Cold' : regForm.tempZone === 'frozen' ? 'Frozen' : '—'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ─── STEP 3: Admin Contact & Contract Review ─── */}
              {regStep === 3 && (
                <div className="space-y-4 animate-fade-in">
                  {/* Signatory Name */}
                  <div>
                    <label htmlFor="reg-signatory" className={labelClass}>
                      <PenLine className="w-3 h-3 inline mr-1 -mt-0.5" />
                      Authorized Signatory Name
                    </label>
                    <input
                      id="reg-signatory"
                      type="text"
                      value={regForm.signatoryName}
                      onChange={(e) => updateReg('signatoryName', e.target.value)}
                      placeholder="Full Legal Name of Executive Signing the Contract"
                      className={inputClass}
                    />
                  </div>

                  {/* Direct Phone */}
                  <div>
                    <label htmlFor="reg-phone" className={labelClass}>
                      <Phone className="w-3 h-3 inline mr-1 -mt-0.5" />
                      Direct Corporate Phone Number
                    </label>
                    <input
                      id="reg-phone"
                      type="tel"
                      value={regForm.phoneNumber}
                      onChange={(e) => updateReg('phoneNumber', e.target.value)}
                      placeholder="+1 (XXX) XXX-XXXX"
                      className={`${inputClass} font-mono`}
                    />
                  </div>

                  {/* Billing consent checkbox */}
                  <div className="p-4 bg-carbon rounded-xl border border-border-subtle">
                    <label className="flex items-start gap-3 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={regForm.billingConsent}
                        onChange={(e) => updateReg('billingConsent', e.target.checked)}
                        className="mt-0.5 w-4 h-4 rounded border-border-subtle bg-carbon accent-amber-primary flex-shrink-0 cursor-pointer"
                      />
                      <span className="text-xs text-text-secondary leading-relaxed group-hover:text-text-primary transition-colors">
                        I authorize <span className="text-text-primary font-medium">Stockerly Inc.</span> to initialize metered usage infrastructure mapping via <span className="text-amber-primary font-medium">Stripe Billing</span>.
                      </span>
                    </label>
                  </div>

                  {/* Contract review summary */}
                  <div className="p-4 bg-carbon rounded-xl border border-border-subtle space-y-2.5">
                    <div className="flex items-center gap-2 mb-2">
                      <FileCheck className="w-4 h-4 text-amber-primary" />
                      <span className="text-xs font-medium text-text-primary uppercase tracking-wider">Application Summary</span>
                    </div>

                    <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
                      <div className="flex justify-between">
                        <span className="text-text-muted">Admin</span>
                        <span className="text-text-primary font-medium text-right truncate ml-2">
                          {regForm.firstName && regForm.lastName ? `${regForm.firstName} ${regForm.lastName}` : '—'}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-text-muted">Email</span>
                        <span className="text-text-primary font-mono text-[11px] text-right truncate ml-2">
                          {regForm.corpEmail || '—'}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-text-muted">Company</span>
                        <span className="text-text-primary font-medium text-right truncate ml-2">
                          {regForm.legalBusinessName || '—'}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-text-muted">EIN</span>
                        <span className="text-text-primary font-mono text-[11px] text-right truncate ml-2">
                          {regForm.ein || '—'}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-text-muted">Signatory</span>
                        <span className="text-text-primary font-medium text-right truncate ml-2">
                          {regForm.signatoryName || '—'}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-text-muted">Phone</span>
                        <span className="text-text-primary font-mono text-[11px] text-right truncate ml-2">
                          {regForm.phoneNumber || '—'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ─── Wizard Controls ─── */}
              <div className="flex items-center justify-between mt-6 pt-5 border-t border-border-subtle">
                <button
                  onClick={() => {
                    if (regStep > 1) {
                      setRegStep(regStep - 1);
                    } else {
                      setAuthView('login');
                    }
                  }}
                  className="flex items-center gap-1.5 px-4 py-2.5 text-sm text-text-muted hover:text-text-secondary transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  {regStep === 1 ? 'Back to Login' : 'Back'}
                </button>

                {regStep < 3 ? (
                  <button
                    onClick={() => setRegStep(regStep + 1)}
                    className="flex items-center gap-2 px-5 py-2.5 bg-amber-primary hover:bg-amber-dim text-carbon font-semibold text-sm rounded-xl transition-colors cursor-pointer"
                  >
                    Next
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    onClick={handleRegSubmit}
                    className="flex items-center gap-2 px-5 py-2.5 bg-amber-primary hover:bg-amber-dim text-carbon font-semibold text-sm rounded-xl transition-colors cursor-pointer"
                  >
                    <CheckCircle className="w-4 h-4" />
                    Submit Corporate Application &amp; Setup Billing
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* SOC 2 Badge */}
        <div className="flex items-center justify-center gap-2 mt-6 text-text-muted">
          <Shield className="w-3.5 h-3.5 text-ops-green" />
          <span className="text-xs font-medium tracking-wide">SOC 2 Type II Compliant Architecture</span>
        </div>

        {/* Footer */}
        <p className="text-center text-text-muted/50 text-xs mt-4">
          © 2026 Stockerly Inc. All rights reserved
        </p>
      </div>
    </div>
  );
};

export default AuthGateway;
