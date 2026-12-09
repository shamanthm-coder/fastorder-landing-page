import {
  ArrowRight,
  CheckCircle2,
  ChefHat,
  Cloud,
  CreditCard,
  Globe,
  QrCode,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';

const ADMIN_URL = import.meta.env.VITE_ADMIN_PORTAL_URL || 'http://localhost:5174';
const APP_URL = import.meta.env.VITE_CUSTOMER_APP_URL || '#demo';

const features = [
  {
    icon: QrCode,
    title: 'Instant Table QR Ordering',
    desc: 'Diners scan their table QR code, browse rich Kannada + English menus, customize dishes, and order in seconds — no app download required.',
  },
  {
    icon: ChefHat,
    title: 'Live Kitchen Display',
    desc: 'Orders stream straight to the kitchen dashboard with table numbers, item customizations, prep-time timers, and one-tap served status.',
  },
  {
    icon: CreditCard,
    title: 'Smart Table Billing & Razorpay',
    desc: 'Multiple orders per table merge automatically into a single live bill with instant digital checkout and paid receipt history.',
  },
  {
    icon: Cloud,
    title: 'Serverless AWS Architecture',
    desc: 'Powered by AWS API Gateway, AWS Lambda, and Amazon DynamoDB for sub-second latency, zero idle server cost, and effortless scaling.',
  },
  {
    icon: Globe,
    title: 'Bilingual Menu Support',
    desc: 'First-class support for English and Kannada dish titles, veg/non-veg categories, portion pricing, and scheduled dish availability.',
  },
  {
    icon: ShieldCheck,
    title: 'Real-Time Stock & Availability',
    desc: 'Toggle sold-out items or schedule dishes to go live at specific hours — every customer device updates automatically.',
  },
];

const steps = [
  {
    step: '01',
    title: 'Scan Table QR',
    desc: 'Every table gets a dedicated QR code that automatically locks the diner to their table number.',
  },
  {
    step: '02',
    title: 'Order & Customize',
    desc: 'Customers browse visual categories, choose portions, and submit straight to the kitchen.',
  },
  {
    step: '03',
    title: 'Serve & Settle',
    desc: 'Kitchen sets prep time, marks dishes served, and settles the consolidated table bill in one tap.',
  },
];

export default function App() {
  return (
    <div className="min-h-screen bg-[#0D0C12] text-white">
      {/* Navigation */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0D0C12]/85 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FF8A00] text-black">
              <Zap className="h-5 w-5 fill-current" />
            </div>
            <span className="text-xl font-extrabold tracking-tight">
              Fast<span className="text-[#FF8A00]">Order</span>
            </span>
          </div>

          <nav className="hidden items-center gap-8 text-sm text-white/70 md:flex">
            <a href="#features" className="hover:text-white">
              Features
            </a>
            <a href="#how-it-works" className="hover:text-white">
              How It Works
            </a>
            <a href="#aws" className="hover:text-white">
              AWS Cloud
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={ADMIN_URL}
              className="rounded-xl border border-white/15 px-4 py-2 text-sm font-medium text-white/90 transition hover:bg-white/10"
            >
              Admin Portal
            </a>
            <a
              href={APP_URL}
              className="rounded-xl bg-[#FF8A00] px-4 py-2 text-sm font-bold text-black transition hover:bg-[#ff9c26]"
            >
              Launch App
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden px-4 pb-24 pt-20 sm:px-6 lg:pt-28">
        <div className="pointer-events-none absolute -top-24 right-1/4 h-96 w-96 rounded-full bg-[#FF8A00]/15 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-1/4 h-80 w-80 rounded-full bg-[#6C5CE7]/15 blur-3xl" />

        <div className="relative mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#FF8A00]/30 bg-[#FF8A00]/10 px-4 py-1.5 text-xs font-semibold text-[#FF8A00]">
            <Sparkles className="h-3.5 w-3.5" />
            Now Running 100% Serverless on AWS Cloud
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl lg:leading-[1.1]">
            QR Table Ordering &amp; Kitchen Ops,{' '}
            <span className="bg-gradient-to-r from-[#FF8A00] to-[#FFB347] bg-clip-text text-transparent">
              Built for Speed
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base text-white/65 sm:text-lg">
            FastOrder connects diners, kitchen staff, and restaurant owners in real time. Scan a
            table QR, order in English or Kannada, track prep times, and settle bills effortlessly.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={ADMIN_URL}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#FF8A00] px-7 py-4 text-base font-bold text-black transition hover:bg-[#ff9c26] sm:w-auto"
            >
              Open Admin Portal
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#how-it-works"
              className="flex w-full items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-7 py-4 text-base font-semibold text-white transition hover:bg-white/10 sm:w-auto"
            >
              See How It Works
            </a>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="border-t border-white/10 px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">Everything Your Restaurant Needs</h2>
            <p className="mt-3 text-white/60">
              Designed for high-volume dining rooms, cafes, and quick-service kitchens.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="rounded-2xl border border-white/10 bg-[#16151F] p-6 transition hover:border-[#FF8A00]/40"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#FF8A00]/15 text-[#FF8A00]">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="border-t border-white/10 bg-[#12111A] px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">From Table to Kitchen in 3 Steps</h2>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {steps.map(({ step, title, desc }) => (
              <div key={step} className="rounded-2xl border border-white/10 bg-[#0D0C12] p-7">
                <span className="text-3xl font-black text-[#FF8A00]/40">{step}</span>
                <h3 className="mt-3 text-xl font-bold">{title}</h3>
                <p className="mt-2 text-sm text-white/60">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AWS Architecture Highlight */}
      <section id="aws" className="border-t border-white/10 px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-5xl rounded-3xl border border-white/10 bg-gradient-to-br from-[#1A1726] to-[#121119] p-8 sm:p-12">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#FF8A00]">
                AWS Cloud Infrastructure
              </span>
              <h2 className="mt-2 text-3xl font-bold">Zero-Idle Serverless Scale</h2>
              <p className="mt-3 text-sm leading-relaxed text-white/65">
                FastOrder runs on AWS API Gateway, AWS Lambda, Amazon DynamoDB, and AWS Amplify —
                giving restaurants 99.99% uptime during peak dinner rushes while keeping cloud bills
                minimal during quiet hours.
              </p>
            </div>
            <ul className="space-y-3 text-sm text-white/80">
              {[
                'AWS API Gateway HTTP API + Lambda (Node.js 20)',
                'Amazon DynamoDB PAY_PER_REQUEST tables',
                'Amazon S3 static assets & AWS Amplify hosting',
                'One-command AWS SAM infrastructure deployment',
              ].map((point) => (
                <li key={point} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-4 py-10 text-center text-sm text-white/45 sm:px-6">
        © {new Date().getFullYear()} FastOrder. All rights reserved. Powered by AWS.
      </footer>
    </div>
  );
}
