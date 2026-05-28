import { Head, Link, usePage } from '@inertiajs/react';
import { BarChart2, Bell, Check, FileText, Shield } from 'lucide-react';
import { login, register, dashboard } from '@/routes';

export default function Welcome() {
    const { auth } = usePage().props as { auth: { user: { name: string } | null } };

    return (
        <>
            <Head title="Billify — Stop chasing clients, start getting paid">
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link
                    rel="stylesheet"
                    href="https://fonts.googleapis.com/css2?family=Public+Sans:ital,wght@0,400;0,500;0,600;0,700;1,700&display=swap"
                />
            </Head>

            <div style={{ fontFamily: "'Public Sans', sans-serif" }} className="bg-[#f6faff] text-[#111d25]">

                {/* ── Navbar ── */}
                <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-[#dde9f5]">
                    <div className="mx-auto max-w-6xl px-6 flex items-center justify-between h-16">
                        <span className="text-xl font-bold">Billify</span>

                        <div className="hidden md:flex items-center gap-8">
                            {(['Features', 'Pricing', 'About', 'Contact'] as const).map((item, i) => (
                                <a
                                    key={item}
                                    href="#"
                                    className={`text-sm font-medium transition-colors hover:text-[#9f402d] ${
                                        i === 0
                                            ? 'text-[#9f402d] border-b-2 border-[#9f402d] pb-0.5'
                                            : 'text-[#56423e]'
                                    }`}
                                >
                                    {item}
                                </a>
                            ))}
                        </div>

                        <div className="flex items-center gap-3">
                            <Link
                                href={login().url}
                                className="text-sm font-medium text-[#111d25] hover:text-[#9f402d] transition-colors px-3 py-2"
                            >
                                Log In
                            </Link>
                            <Link
                                href={auth.user ? dashboard().url : register().url}
                                className="text-sm font-semibold bg-[#111d25] text-white rounded-lg px-4 py-2 hover:bg-[#1d2e3a] transition-colors"
                            >
                                {auth.user ? 'Dashboard' : 'Start Free Trial'}
                            </Link>
                        </div>
                    </div>
                </nav>

                {/* ── Hero ── */}
                <section className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">

                        {/* Left: copy */}
                        <div className="space-y-7">
                            <span className="inline-flex items-center gap-2 bg-[#fdbd68] text-[#5a0d02] text-xs font-semibold px-3 py-1.5 rounded-full">
                                <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
                                    <polygon points="5,0 6.2,3.8 10,3.8 6.9,6.1 8.1,10 5,7.6 1.9,10 3.1,6.1 0,3.8 3.8,3.8" />
                                </svg>
                                Built for the modern freelancer
                            </span>

                            <h1 className="text-[2.6rem] lg:text-5xl font-bold leading-[1.15] tracking-tight">
                                Stop chasing clients,<br />
                                <span className="italic text-[#9f402d]">start getting paid.</span>
                            </h1>

                            <p className="text-[#56423e] text-[1.05rem] leading-relaxed max-w-md">
                                Look professional from the first proposal to the final invoice.
                                Billify automates the "nudge" so you can focus on the work you love,
                                while we ensure your bank account stays healthy.
                            </p>

                            <div className="flex flex-wrap gap-3">
                                <Link
                                    href={auth.user ? dashboard().url : register().url}
                                    className="inline-flex items-center bg-[#111d25] text-white font-semibold px-6 py-3 rounded-lg hover:bg-[#1d2e3a] transition-colors"
                                >
                                    Get Started for Free
                                </Link>
                                <button className="inline-flex items-center border border-[#89726d] text-[#111d25] font-semibold px-6 py-3 rounded-lg hover:bg-[#f0e8e5] transition-colors">
                                    View Demo
                                </button>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="flex -space-x-2">
                                    {[
                                        { bg: '#e2725b', initial: 'J' },
                                        { bg: '#fdbd68', initial: 'A' },
                                        { bg: '#9f402d', initial: 'S' },
                                    ].map(({ bg, initial }) => (
                                        <div
                                            key={initial}
                                            style={{ backgroundColor: bg }}
                                            className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold"
                                        >
                                            {initial}
                                        </div>
                                    ))}
                                </div>
                                <p className="text-sm text-[#56423e]">
                                    Joined by <strong className="text-[#111d25]">2,000+</strong> creators this month
                                </p>
                            </div>
                        </div>

                        {/* Right: illustration */}
                        <div className="relative mt-8 lg:mt-0">
                            <div className="bg-gradient-to-br from-[#c47a5a] to-[#8b4a2f] rounded-2xl overflow-hidden aspect-[4/3] relative flex items-end justify-center pb-8">
                                {/* Decorative blobs */}
                                <div className="absolute top-5 right-8 w-20 h-20 bg-white/10 rounded-full" />
                                <div className="absolute top-16 left-6 w-10 h-10 bg-white/10 rounded-full" />
                                {/* Plant silhouette */}
                                <div className="absolute top-4 left-1/2 -translate-x-1/2">
                                    <svg width="60" height="70" viewBox="0 0 60 70" fill="none">
                                        <ellipse cx="30" cy="55" rx="10" ry="15" fill="white" fillOpacity="0.12" />
                                        <ellipse cx="20" cy="35" rx="14" ry="20" fill="white" fillOpacity="0.1" transform="rotate(-15 20 35)" />
                                        <ellipse cx="40" cy="30" rx="14" ry="20" fill="white" fillOpacity="0.1" transform="rotate(20 40 30)" />
                                    </svg>
                                </div>

                                {/* Laptop mockup */}
                                <svg width="280" height="180" viewBox="0 0 280 180" fill="none" className="relative z-10">
                                    {/* Screen */}
                                    <rect x="30" y="10" width="220" height="140" rx="10" fill="white" fillOpacity="0.18" />
                                    <rect x="38" y="18" width="204" height="124" rx="6" fill="white" fillOpacity="0.25" />
                                    {/* Screen content lines */}
                                    <rect x="52" y="32" width="80" height="6" rx="3" fill="white" fillOpacity="0.4" />
                                    <rect x="52" y="46" width="120" height="4" rx="2" fill="white" fillOpacity="0.25" />
                                    <rect x="52" y="56" width="100" height="4" rx="2" fill="white" fillOpacity="0.2" />
                                    <rect x="52" y="72" width="176" height="48" rx="6" fill="white" fillOpacity="0.12" />
                                    {/* Keyboard base */}
                                    <rect x="10" y="150" width="260" height="16" rx="5" fill="white" fillOpacity="0.15" />
                                    <rect x="80" y="162" width="120" height="8" rx="4" fill="white" fillOpacity="0.1" />
                                    {/* Coffee cup hint */}
                                    <rect x="215" y="90" width="28" height="32" rx="4" fill="white" fillOpacity="0.18" />
                                    <path d="M243 100 Q252 105 243 110" stroke="white" strokeOpacity="0.25" strokeWidth="2" fill="none" />
                                    {/* Steam */}
                                    <path d="M222 84 Q224 78 222 72" stroke="white" strokeOpacity="0.2" strokeWidth="1.5" fill="none" />
                                    <path d="M228 84 Q230 76 228 70" stroke="white" strokeOpacity="0.2" strokeWidth="1.5" fill="none" />
                                </svg>
                            </div>

                            {/* Invoice paid card */}
                            <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 bg-white rounded-xl shadow-[0_8px_32px_rgba(51,63,72,0.14)] px-5 py-3 flex items-center gap-3 min-w-max border border-[#e3effb]">
                                <div className="w-8 h-8 rounded-full bg-[#dcfce7] flex items-center justify-center flex-shrink-0">
                                    <Check className="w-4 h-4 text-green-600" strokeWidth={3} />
                                </div>
                                <div>
                                    <p className="text-xs text-[#56423e] font-medium">Invoice Paid</p>
                                    <p className="text-base font-bold text-[#111d25]">$2,450.00</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── Stats ── */}
                <section className="bg-[#e3effb] py-14 mt-6">
                    <div className="mx-auto max-w-6xl px-6">
                        <div className="grid grid-cols-3 divide-x divide-[#cfdce7]">
                            {[
                                { value: '10,000+', label: 'Invoices paid safely' },
                                { value: '30%', label: 'Faster payments received' },
                                { value: '4.9/5', label: 'Freelancer satisfaction' },
                            ].map((stat) => (
                                <div key={stat.value} className="text-center px-8 py-2">
                                    <p className="text-[2rem] font-bold text-[#9f402d]">{stat.value}</p>
                                    <p className="text-sm text-[#56423e] mt-1">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── Features ── */}
                <section className="mx-auto max-w-6xl px-6 py-20">
                    {/* Helper bubble */}
                    <div className="flex justify-end mb-8">
                        <div className="inline-flex items-center gap-2 bg-[#fdbd68] text-[#5a0d02] text-sm font-medium px-4 py-2.5 rounded-full shadow-sm">
                            <span>💬</span>
                            <span>Need a hand? I'll help you track payments!</span>
                        </div>
                    </div>

                    <div className="text-center max-w-2xl mx-auto mb-14">
                        <h2 className="text-3xl font-bold mb-4">Everything you need, nothing you don't.</h2>
                        <p className="text-[#56423e] text-lg leading-relaxed">
                            We focused on the three biggest headaches in freelancing so you can get back
                            to what actually makes you money.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {/* Card 1: Invoice Tracking */}
                        <div className="bg-white rounded-2xl p-8 shadow-[0_2px_24px_rgba(51,63,72,0.07)] hover:shadow-[0_4px_32px_rgba(51,63,72,0.12)] transition-shadow">
                            <div className="w-10 h-10 bg-[#ffdad3] rounded-xl flex items-center justify-center mb-6">
                                <BarChart2 className="w-5 h-5 text-[#9f402d]" />
                            </div>
                            <h3 className="text-[1.05rem] font-semibold mb-3">Invoice Tracking</h3>
                            <p className="text-sm text-[#56423e] leading-relaxed mb-6">
                                Know exactly when an invoice is opened, viewed, and overdue without the awkward
                                manual check. Knowledge is power, and power is peace of mind.
                            </p>
                            <div className="bg-[#f6faff] rounded-xl p-3.5">
                                <div className="flex items-center justify-between mb-2.5">
                                    <span className="text-xs text-[#56423e] font-medium">Status</span>
                                    <span className="bg-[#dde9f5] text-[#111d25] font-semibold text-[10px] px-2 py-0.5 rounded tracking-wider">
                                        VIEWED
                                    </span>
                                </div>
                                <div className="h-1.5 bg-[#dde9f5] rounded-full overflow-hidden">
                                    <div className="h-full w-3/4 bg-[#9f402d] rounded-full" />
                                </div>
                            </div>
                        </div>

                        {/* Card 2: Professional Contracts */}
                        <div className="bg-white rounded-2xl p-8 shadow-[0_2px_24px_rgba(51,63,72,0.07)] hover:shadow-[0_4px_32px_rgba(51,63,72,0.12)] transition-shadow">
                            <div className="w-10 h-10 bg-[#ffdad3] rounded-xl flex items-center justify-center mb-6">
                                <FileText className="w-5 h-5 text-[#9f402d]" />
                            </div>
                            <h3 className="text-[1.05rem] font-semibold mb-3">Professional Contracts</h3>
                            <p className="text-sm text-[#56423e] leading-relaxed mb-6">
                                Look like a pro from day one with ready-to-use templates. E-signatures included
                                so you can stop printing, signing, and scanning like it's 1999.
                            </p>
                            <div className="space-y-2.5">
                                {['Legally vetted templates', 'One-click digital signing'].map((feature) => (
                                    <div key={feature} className="flex items-center gap-2.5 text-sm text-[#56423e]">
                                        <div className="w-4 h-4 rounded-full bg-[#dcfce7] flex items-center justify-center flex-shrink-0">
                                            <Check className="w-2.5 h-2.5 text-green-600" strokeWidth={3} />
                                        </div>
                                        {feature}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Card 3: Automated Reminders */}
                        <div className="bg-white rounded-2xl p-8 shadow-[0_2px_24px_rgba(51,63,72,0.07)] hover:shadow-[0_4px_32px_rgba(51,63,72,0.12)] transition-shadow">
                            <div className="w-10 h-10 bg-[#ffdad3] rounded-xl flex items-center justify-center mb-6">
                                <Bell className="w-5 h-5 text-[#9f402d]" />
                            </div>
                            <h3 className="text-[1.05rem] font-semibold mb-3">Automated Reminders</h3>
                            <p className="text-sm text-[#56423e] leading-relaxed mb-6">
                                Let us do the "nudging" for you. Our system sends polite, automated reminders
                                when payments are late, so you can maintain the friendship and get the funds.
                            </p>
                            <div className="bg-[#f6faff] rounded-xl p-3.5 relative">
                                <span className="absolute -top-2.5 right-3 bg-[#e2725b] text-white text-[9px] font-bold px-2 py-0.5 rounded-full tracking-wider">
                                    AUTO-SENT
                                </span>
                                <p className="text-xs text-[#56423e] italic leading-relaxed">
                                    "Hi! Just a friendly reminder that invoice #204 is due soon. Let me know if you have questions!"
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── Testimonial + Brand ── */}
                <section className="py-20">
                    <div className="mx-auto max-w-6xl px-6 grid lg:grid-cols-2 gap-12 items-center">
                        {/* Testimonial */}
                        <div className="bg-[#f6faff] rounded-2xl p-10">
                            <div
                                className="text-[5rem] font-serif leading-none text-[#e2725b] -mt-4 mb-2 select-none"
                                aria-hidden="true"
                            >
                                "
                            </div>
                            <blockquote className="text-xl font-semibold text-[#111d25] leading-snug mb-8">
                                "Before Billify, I dreaded the first of the month. I'd spend hours sending
                                awkward emails. Now, I just see the 'Paid' notifications roll in while I'm at
                                the gym. It literally saved my sanity and my relationships with my clients."
                            </blockquote>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-[#e2725b] flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                                    SJ
                                </div>
                                <div>
                                    <p className="font-semibold text-[#111d25] text-sm">Sarah Jenkins</p>
                                    <p className="text-[#56423e] text-xs">Independent Brand Strategist</p>
                                </div>
                            </div>
                        </div>

                        {/* Brand copy */}
                        <div className="lg:pl-8">
                            <h2 className="text-4xl font-bold leading-tight mb-6">
                                Designed for the human,{' '}
                                <span className="text-[#9f402d]">built for the hustle.</span>
                            </h2>
                            <p className="text-[#56423e] text-lg leading-relaxed">
                                We understand that your business is more than just numbers on a screen.
                                It's your livelihood, your passion, and sometimes, your stress. SoloCalm was
                                created to take the weight off your shoulders.
                            </p>
                        </div>
                    </div>
                </section>

                {/* ── CTA ── */}
                <section className="bg-[#be5140] py-20">
                    <div className="mx-auto max-w-6xl px-6 text-center">
                        <h2 className="text-4xl font-bold text-[#111d25] mb-4">Ready to work with more calm?</h2>
                        <p className="text-[#3e1208] text-lg mb-8 max-w-xl mx-auto leading-relaxed">
                            Join 15,000+ freelancers who have found their focus again. Start your 14-day free
                            trial today. No credit card required.
                        </p>
                        <Link
                            href={auth.user ? dashboard().url : register().url}
                            className="inline-flex items-center bg-[#111d25] text-white font-semibold px-8 py-4 rounded-xl hover:bg-[#1d2e3a] transition-colors text-base"
                        >
                            Start Your Free Trial
                        </Link>
                        <div className="flex items-center justify-center gap-8 mt-6 text-sm text-[#5a1a0a]">
                            <span className="flex items-center gap-1.5">
                                <Check className="w-4 h-4" strokeWidth={2.5} />
                                No hidden fees
                            </span>
                            <span className="flex items-center gap-1.5">
                                <Shield className="w-4 h-4" />
                                Bank-level security
                            </span>
                        </div>
                    </div>
                </section>

                {/* ── Footer ── */}
                <footer className="bg-[#f6faff] border-t border-[#dde9f5] py-12">
                    <div className="mx-auto max-w-6xl px-6">
                        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-10">
                            <div>
                                <span className="text-lg font-bold">SoloCalm</span>
                                <p className="text-sm text-[#56423e] mt-3 leading-relaxed max-w-xs">
                                    The empathetic financial partner for those who choose the path of independence.
                                    Your business, handled with care.
                                </p>
                            </div>
                            {[
                                { heading: 'Product', links: ['Features', 'Pricing', 'Templates'] },
                                { heading: 'Resources', links: ['Freelancer Resources', 'Support', 'Blog'] },
                                { heading: 'Company', links: ['Terms of Service', 'Privacy Policy'] },
                            ].map(({ heading, links }) => (
                                <div key={heading}>
                                    <h4 className="text-sm font-semibold mb-4">{heading}</h4>
                                    <ul className="space-y-2">
                                        {links.map((item) => (
                                            <li key={item}>
                                                <a href="#" className="text-sm text-[#56423e] hover:text-[#9f402d] transition-colors">
                                                    {item}
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                        <div className="border-t border-[#dde9f5] pt-6">
                            <p className="text-xs text-[#89726d]">
                                © 2026 Billify. Built for the hustle, designed for the human.
                            </p>
                        </div>
                    </div>
                </footer>

            </div>
        </>
    );
}
