import React, { useState } from 'react';
import { ArrowRight, Check, Lock } from 'lucide-react';
import {
  CATEGORIES,
  DEMO_STUDENT_EMAIL,
  DEMO_STUDENT_PASSWORD,
  HERO_IMAGE_PATH,
  HOSTEL_BLOCKS,
} from '../data/catalog';
import { UserProfile } from '../types/campuscart';

interface AuthGateProps {
  onSignUp: (payload: {
    fullName: string;
    email: string;
    hostelBlock: string;
    roomNumber: string;
    password: string;
  }) => string | null;
  onLogin: (payload: { email: string; password: string }) => string | null;
  existingUsers: UserProfile[];
}

export function AuthGate({ onSignUp, onLogin }: AuthGateProps) {
  const [mode, setMode] = useState<'signup' | 'login'>('signup');
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [failedCats, setFailedCats] = useState<Record<string, boolean>>({});
  const [gateNotice, setGateNotice] = useState<string | null>(null);

  // Sign-Up state
  const [fullName, setFullName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [hostelBlock, setHostelBlock] = useState<string>(HOSTEL_BLOCKS[1]);
  const [roomNumber, setRoomNumber] = useState('');
  const [signupPassword, setSignupPassword] = useState('');

  // Login state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSignUpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    const err = onSignUp({
      fullName: fullName.trim(),
      email: signupEmail.trim().toLowerCase(),
      hostelBlock,
      roomNumber: roomNumber.trim().toUpperCase(),
      password: signupPassword,
    });
    if (err) {
      setErrorMessage(err);
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    const err = onLogin({
      email: loginEmail.trim().toLowerCase(),
      password: loginPassword,
    });
    if (err) {
      setErrorMessage(err);
    }
  };

  const fillDemoAccount = () => {
    setMode('login');
    setLoginEmail(DEMO_STUDENT_EMAIL);
    setLoginPassword(DEMO_STUDENT_PASSWORD);
    setErrorMessage(null);
    setGateNotice(null);
  };

  const scrollToAuth = (targetMode: 'signup' | 'login', notice?: string) => {
    setMode(targetMode);
    setErrorMessage(null);
    if (notice) setGateNotice(notice);
    const el = document.getElementById('campuscart-auth-panel');
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div className="min-h-screen bg-[#F8F8F5] text-[#141714]">
      {/* Strict 3-zone Top Bar Contract */}
      <header className="sticky top-0 z-30 border-b border-[#E5E5DF] bg-[#F8F8F5]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
          <a
            href="#top"
            className="font-display text-xl font-bold tracking-tight text-[#141714] whitespace-nowrap shrink-0"
          >
            CampusCart
          </a>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-7 text-sm font-medium text-[#525852] md:flex"
          >
            <a
              href="#value-proposition"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#141714] hover:underline hover:underline-offset-4"
            >
              Why CampusCart
            </a>
            <a
              href="#categories-preview"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#141714] hover:underline hover:underline-offset-4"
            >
              Categories
            </a>
            <a
              href="#flat-fees"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#141714] hover:underline hover:underline-offset-4"
            >
              Flat Fees
            </a>
            <a
              href="#dgu-pilot"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#141714] hover:underline hover:underline-offset-4"
            >
              DGU Pilot
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => scrollToAuth('login')}
              className="rounded-lg bg-[#0F5132] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0B3D25] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132] whitespace-nowrap shrink-0"
            >
              Student Log In
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
        {/* Hero Split: Value Proposition + Mandatory Auth Gate */}
        <section
          id="value-proposition"
          className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12"
        >
          {/* Left Column: Editorial Pitch + Campus Hero Photo */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-7">
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#0F5132]">
                DGU Venture Quest · Campus Hostel Delivery Pilot
              </p>
              <h1 className="font-display text-3xl font-bold leading-[1.1] tracking-tight text-[#141714] sm:text-5xl">
                Hostel essentials at your doorstep for ₹10 flat.
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-[#4A504A]">
                Skip the 35-minute walk outside campus and ₹55+ external
                delivery surcharges. Order snacks, fresh canteen food,
                stationery, and daily room essentials delivered between classes
                or during late-evening study hours.
              </p>
            </div>

            <div className="relative overflow-hidden rounded-xl border border-[#E2E2DC] bg-[#EAEAE3]">
              {!heroImgFailed ? (
                <img
                  src={HERO_IMAGE_PATH}
                  alt="DGU college student walking across campus hostel courtyard at golden hour holding a CampusCart kraft bag"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="aspect-[16/9] w-full object-cover lg:h-full"
                />
              ) : (
                <div className="flex aspect-[16/9] w-full flex-col items-center justify-center bg-[#E8ECE9] p-6 text-center text-[#0F5132]">
                  <p className="font-display text-xl font-bold">
                    DGU Campus Hostel Runner Network
                  </p>
                  <p className="mt-1 text-sm text-[#4A504A]">
                    Snacks · Fresh Food · Stationery · Daily Essentials
                  </p>
                </div>
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-5 text-white">
                <p className="text-sm font-medium">
                  Student-run drops to all 6 DGU hostel blocks · Zero surge
                  pricing
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Strict Access Gate (Sign-Up & Log In) */}
          <div
            id="campuscart-auth-panel"
            className="flex flex-col justify-between rounded-xl border border-[#DFDFD8] bg-white p-6 sm:p-7 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between gap-4 border-b border-[#ECECE6] pb-4">
                <div>
                  <h2 className="font-display text-xl font-bold text-[#141714]">
                    Student Access
                  </h2>
                  <p className="mt-0.5 text-xs text-[#596059]">
                    Sign up or log in with your DGU email to open the catalogue.
                  </p>
                </div>
                <Lock
                  className="h-4 w-4 shrink-0 text-[#596059]"
                  aria-hidden="true"
                />
              </div>

              {/* Segmented Mode Toggle */}
              <div
                className="mt-5 grid grid-cols-2 gap-1 rounded-lg bg-[#F1F1EC] p-1"
                role="tablist"
                aria-label="Authentication mode"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'signup'}
                  onClick={() => {
                    setMode('signup');
                    setErrorMessage(null);
                  }}
                  className={`min-h-[40px] rounded-md px-3 py-2 text-sm font-semibold transition-colors whitespace-nowrap ${
                    mode === 'signup'
                      ? 'bg-white text-[#141714] shadow-xs'
                      : 'text-[#525852] hover:text-[#141714]'
                  }`}
                >
                  Create Account
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'login'}
                  onClick={() => {
                    setMode('login');
                    setErrorMessage(null);
                  }}
                  className={`min-h-[40px] rounded-md px-3 py-2 text-sm font-semibold transition-colors whitespace-nowrap ${
                    mode === 'login'
                      ? 'bg-white text-[#141714] shadow-xs'
                      : 'text-[#525852] hover:text-[#141714]'
                  }`}
                >
                  Log In
                </button>
              </div>

              {gateNotice && (
                <div
                  role="status"
                  className="mt-4 rounded-lg border border-[#D4E3DA] bg-[#F1F7F3] px-3.5 py-2.5 text-xs font-medium text-[#0F5132]"
                >
                  {gateNotice}
                </div>
              )}

              {errorMessage && (
                <div
                  role="alert"
                  className="mt-4 rounded-lg border border-[#EBCBCB] bg-[#FDF3F3] px-3.5 py-2.5 text-xs font-medium text-[#991B1B]"
                >
                  {errorMessage}
                </div>
              )}

              {mode === 'signup' ? (
                <form
                  onSubmit={handleSignUpSubmit}
                  className="mt-5 space-y-3.5"
                  noValidate
                >
                  <div>
                    <label
                      htmlFor="signup-name"
                      className="block text-xs font-semibold text-[#2E332E]"
                    >
                      Full Name
                    </label>
                    <input
                      id="signup-name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="e.g. Riya Deshmukh"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="mt-1 block w-full rounded-lg border border-[#D6D6CE] bg-[#FCFCFA] px-3.5 py-2.5 text-sm text-[#141714] placeholder:text-[#868C86] focus:border-[#0F5132] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="signup-email"
                      className="block text-xs font-semibold text-[#2E332E]"
                    >
                      College Email ID
                    </label>
                    <input
                      id="signup-email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="name@dgu.ac.in"
                      value={signupEmail}
                      onChange={(e) => setSignupEmail(e.target.value)}
                      className="mt-1 block w-full rounded-lg border border-[#D6D6CE] bg-[#FCFCFA] px-3.5 py-2.5 text-sm text-[#141714] placeholder:text-[#868C86] focus:border-[#0F5132] focus:bg-white focus:outline-none"
                    />
                    <p className="mt-1 text-[11px] text-[#666D66]">
                      Use your college email (e.g., student@dgu.ac.in)
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-5">
                    <div className="sm:col-span-3">
                      <label
                        htmlFor="signup-hostel"
                        className="block text-xs font-semibold text-[#2E332E]"
                      >
                        Hostel Name / Block
                      </label>
                      <select
                        id="signup-hostel"
                        value={hostelBlock}
                        onChange={(e) => setHostelBlock(e.target.value)}
                        className="mt-1 block w-full rounded-lg border border-[#D6D6CE] bg-[#FCFCFA] px-3 py-2.5 text-sm text-[#141714] focus:border-[#0F5132] focus:bg-white focus:outline-none"
                      >
                        {HOSTEL_BLOCKS.map((block) => (
                          <option key={block} value={block}>
                            {block}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="signup-room"
                        className="block text-xs font-semibold text-[#2E332E]"
                      >
                        Room No.
                      </label>
                      <input
                        id="signup-room"
                        type="text"
                        required
                        placeholder="e.g. B-204"
                        value={roomNumber}
                        onChange={(e) => setRoomNumber(e.target.value)}
                        className="mt-1 block w-full rounded-lg border border-[#D6D6CE] bg-[#FCFCFA] px-3.5 py-2.5 text-sm text-[#141714] placeholder:text-[#868C86] focus:border-[#0F5132] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="signup-password"
                      className="block text-xs font-semibold text-[#2E332E]"
                    >
                      Password
                    </label>
                    <input
                      id="signup-password"
                      type="password"
                      required
                      minLength={6}
                      autoComplete="new-password"
                      placeholder="Minimum 6 characters"
                      value={signupPassword}
                      onChange={(e) => setSignupPassword(e.target.value)}
                      className="mt-1 block w-full rounded-lg border border-[#D6D6CE] bg-[#FCFCFA] px-3.5 py-2.5 text-sm text-[#141714] placeholder:text-[#868C86] focus:border-[#0F5132] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="mt-2 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#0F5132] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0B3D25] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132]"
                  >
                    <span>Create Student Account</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </form>
              ) : (
                <form
                  onSubmit={handleLoginSubmit}
                  className="mt-5 space-y-4"
                  noValidate
                >
                  <div>
                    <label
                      htmlFor="login-email"
                      className="block text-xs font-semibold text-[#2E332E]"
                    >
                      College Email ID
                    </label>
                    <input
                      id="login-email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="name@dgu.ac.in"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      className="mt-1 block w-full rounded-lg border border-[#D6D6CE] bg-[#FCFCFA] px-3.5 py-2.5 text-sm text-[#141714] placeholder:text-[#868C86] focus:border-[#0F5132] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="login-password"
                      className="block text-xs font-semibold text-[#2E332E]"
                    >
                      Password
                    </label>
                    <input
                      id="login-password"
                      type="password"
                      required
                      autoComplete="current-password"
                      placeholder="Enter your password"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      className="mt-1 block w-full rounded-lg border border-[#D6D6CE] bg-[#FCFCFA] px-3.5 py-2.5 text-sm text-[#141714] placeholder:text-[#868C86] focus:border-[#0F5132] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#0F5132] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0B3D25] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132]"
                  >
                    <span>Log In to CampusCart</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>

            {/* Evaluator / Quick Demo Credential Strip */}
            <div className="mt-6 border-t border-[#ECECE6] pt-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#596059]">
                <span>Testing the DGU pilot?</span>
                <button
                  type="button"
                  onClick={fillDemoAccount}
                  className="font-semibold text-[#0F5132] underline underline-offset-4 transition-colors hover:text-[#0B3D25]"
                >
                  Use demo account ({DEMO_STUDENT_EMAIL})
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Full-width 4-column Value Strip below hero split */}
        <section
          id="flat-fees"
          className="mt-12 grid grid-cols-2 gap-6 border-y border-[#E5E5DF] py-7 lg:grid-cols-4"
        >
          <div>
            <p className="font-mono text-2xl font-semibold text-[#141714] tabular-nums">
              ₹10 – ₹15
            </p>
            <p className="mt-1 text-sm font-medium text-[#2E332E]">
              Flat Campus Convenience Fee
            </p>
            <p className="mt-0.5 text-xs text-[#606760]">
              ₹10 daytime slots · ₹15 late-evening curfew run
            </p>
          </div>
          <div>
            <p className="font-mono text-2xl font-semibold text-[#141714] tabular-nums">
              ~30 mins
            </p>
            <p className="mt-1 text-sm font-medium text-[#2E332E]">
              Saved Per Hostel Run
            </p>
            <p className="mt-0.5 text-xs text-[#606760]">
              No walking out of campus gate between lectures
            </p>
          </div>
          <div>
            <p className="font-mono text-2xl font-semibold text-[#141714] tabular-nums">
              4 Categories
            </p>
            <p className="mt-1 text-sm font-medium text-[#2E332E]">
              Student MRP Catalogue
            </p>
            <p className="mt-0.5 text-xs text-[#606760]">
              Snacks, fresh food, stationery & room essentials
            </p>
          </div>
          <div>
            <p className="font-mono text-2xl font-semibold text-[#141714] tabular-nums">
              3 Windows
            </p>
            <p className="mt-1 text-sm font-medium text-[#2E332E]">
              Scheduled Hostel Drops
            </p>
            <p className="mt-0.5 text-xs text-[#606760]">
              Between Classes, Evening Break & Late Evening
            </p>
          </div>
        </section>

        {/* Gated Preview of What We Deliver */}
        <section id="categories-preview" className="mt-14">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#141714] sm:text-3xl">
                Four everyday essentials, one hostel drop.
              </h2>
              <p className="mt-1.5 text-sm text-[#596059]">
                Sign in with your DGU student account above to unlock live
                pricing, stock availability, and room delivery.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                scrollToAuth(
                  'signup',
                  'Create your student profile to view live INR pricing and add items to cart.',
                )
              }
              className="self-start text-sm font-semibold text-[#0F5132] underline underline-offset-4 transition-colors hover:text-[#0B3D25] sm:self-auto whitespace-nowrap"
            >
              Sign up to browse catalogue
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() =>
                  scrollToAuth(
                    'signup',
                    `Sign up or log in with your DGU email to browse ${cat.title}.`,
                  )
                }
                className="group flex flex-col overflow-hidden rounded-xl border border-[#E2E2DC] bg-white text-left transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFEFE9]">
                  {!failedCats[cat.id] ? (
                    <img
                      src={cat.image}
                      alt={cat.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedCats((prev) => ({ ...prev, [cat.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[#E8ECE9] text-sm font-semibold text-[#0F5132]">
                      {cat.title}
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#141714]">
                      {cat.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#596059]">
                      {cat.tagline}
                    </p>
                  </div>
                  <p className="mt-3 text-xs font-semibold text-[#0F5132]">
                    Sign in to order →
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* DGU Venture Quest Context */}
        <section
          id="dgu-pilot"
          className="mt-14 rounded-xl border border-[#E2E2DC] bg-white p-6 sm:p-8"
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-[#0F5132]">
                DGU Venture Quest · MVP Pilot Scope
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-[#141714]">
                Built specifically for hostel students aged 18–25.
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#525852]">
                External quick-commerce apps often stop at the main university
                gate and add ₹45–₹65 in delivery, handling, and surge fees.
                CampusCart batches hyper-local hostel orders into predictable
                campus windows so you save both time and money.
              </p>
            </div>
            <div className="space-y-2.5 lg:col-span-5">
              {[
                'Student-friendly INR pricing with transparent ₹10–₹15 flat fee',
                'Direct hostel block & room number delivery persistence',
                'Instant downloadable & printable digital order receipts',
                'Live Venture Pilot Metrics tab tracking 30-day repeat demand',
              ].map((line) => (
                <div
                  key={line}
                  className="flex items-start gap-2.5 text-sm text-[#2E332E]"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#0F5132]"
                    aria-hidden="true"
                  />
                  <span>{line}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="mt-12 border-t border-[#E5E5DF] py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 px-4 text-xs text-[#666D66] sm:flex-row sm:items-center sm:px-6">
          <span>CampusCart · Built for DGU Venture Quest</span>
          <span>Hyper-local hostel delivery · Local browser persistence</span>
        </div>
      </footer>
    </div>
  );
}
