"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  advantages,
  caseStudies,
  counters,
  footerServices,
  howItWorksSteps,
  navItems,
  partnerLogos,
  processSteps,
  services,
  testimonials,
} from "@/lib/home-data";
import { MotionSection } from "@/components/ui/motion-section";
import { SectionHeading } from "@/components/ui/section-heading";

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.11,
    },
  },
};

export function RankForgeHome() {
  const [isDark, setIsDark] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <main
      className={`min-h-screen overflow-hidden bg-[var(--page-bg)] text-[var(--text)] transition-colors duration-500 ${
        isDark ? "theme-dark" : "theme-light"
      }`}
    >
      <motion.div
        aria-hidden="true"
        className="fixed left-0 right-0 top-0 z-50 h-1 origin-left bg-gradient-to-r from-cyan-300 via-blue-500 to-fuchsia-500"
        style={{ scaleX }}
      />
      <Navbar
        isDark={isDark}
        onToggleTheme={() => setIsDark((value) => !value)}
      />
      <Hero />
      <TrustSection />
      <Services />
      <HowItWorks />
      <WhyChooseUs />
      <Process />
      <Results />
      <Testimonials />
      <LeadGeneration />
      <Footer />
      <FloatingChat />
    </main>
  );
}

function Navbar({
  isDark,
  onToggleTheme,
}: {
  isDark: boolean;
  onToggleTheme: () => void;
}) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-[var(--border)] bg-[var(--nav)] backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#top" className="group flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-xl border border-cyan-300/30 bg-white/40 font-black text-blue-700 shadow-[0_0_28px_rgba(34,211,238,0.25)] transition group-hover:scale-105">
            RF
          </span>
          <span>
            <span className="block text-lg font-bold tracking-tight">
              RankForge
            </span>
            <span className="hidden text-xs text-[var(--muted)] sm:block">
              Turning Searches into Sales
            </span>
          </span>
        </a>
        <div className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[var(--muted)] transition hover:text-blue-600"
            >
              {item.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onToggleTheme}
            className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs font-semibold text-[var(--text)] shadow-sm transition hover:-translate-y-0.5 sm:text-sm"
            aria-label="Toggle color theme"
          >
            {isDark ? "Light" : "Dark"}
          </button>
          <a
            href="#consultation"
            className="rounded-full bg-blue-600 px-3 py-2 text-xs font-semibold text-white shadow-[0_0_30px_rgba(37,99,235,0.22)] transition hover:-translate-y-0.5 hover:bg-blue-500 sm:px-5 sm:text-sm"
          >
            Free Audit
          </a>
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center px-5 pb-20 pt-32 sm:px-8 lg:pt-24"
    >
      <div className="absolute inset-0 -z-10 bg-[var(--hero)]" />
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, 24, -12, 0], y: [0, -18, 16, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[7%] top-[22%] h-28 w-28 rounded-full bg-cyan-400/20 blur-xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, -28, 18, 0], y: [0, 22, -16, 0] }}
        transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[10%] top-[18%] h-40 w-40 rounded-full bg-fuchsia-500/20 blur-2xl"
      />
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="max-w-4xl"
        >
          <motion.p
            variants={fadeUp}
            className="mb-5 inline-flex rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-blue-700 backdrop-blur"
          >
            SEO & Digital Marketing that drives real revenue
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="text-5xl font-semibold leading-[1.02] tracking-tight text-[var(--text)] sm:text-6xl lg:text-7xl"
          >
            Dominate Google Rankings in Los Angeles
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)] sm:text-xl"
          >
            We help local businesses rank higher, attract the right customers,
            and generate consistent leads.
          </motion.p>
          <motion.div
            variants={fadeUp}
            className="mt-9 flex flex-col gap-4 sm:flex-row"
          >
            <a
              href="#consultation"
              className="rounded-full bg-gradient-to-r from-cyan-300 to-blue-500 px-7 py-4 text-center text-sm font-bold text-slate-950 shadow-[0_0_35px_rgba(34,211,238,0.35)] transition hover:-translate-y-1"
            >
              Get Free SEO Audit
            </a>
            <a
              href="#results"
              className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-7 py-4 text-center text-sm font-bold text-[var(--text)] backdrop-blur transition hover:-translate-y-1 hover:border-fuchsia-300/50"
            >
              See Results
            </a>
          </motion.div>
        </motion.div>
        <HeroDashboard />
      </div>
    </section>
  );
}

function HeroDashboard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 34, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
    >
      <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-cyan-400/20 via-blue-500/10 to-fuchsia-500/20 blur-2xl" />
      <div className="relative rounded-[1.75rem] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-2xl backdrop-blur-2xl">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-sm text-[var(--muted)]">LA Search Visibility</p>
            <p className="text-2xl font-semibold">Revenue Pipeline</p>
          </div>
          <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-sm font-semibold text-emerald-200">
            +42% MoM
          </span>
        </div>
        <div className="space-y-4">
          {["Map Pack Calls", "Organic Leads", "Page One Keywords"].map(
            (label, index) => (
              <div
                key={label}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] p-4"
              >
                <div className="mb-3 flex items-center justify-between text-sm">
                  <span className="text-[var(--muted)]">{label}</span>
                  <span className="font-semibold text-cyan-600">
                    {index === 0 ? "86%" : index === 1 ? "73%" : "91%"}
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{
                      width: index === 0 ? "86%" : index === 1 ? "73%" : "91%",
                    }}
                    transition={{ duration: 1.1, delay: 0.55 + index * 0.15 }}
                    className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-fuchsia-400"
                  />
                </div>
              </div>
            ),
          )}
        </div>
        <div className="mt-5 grid grid-cols-3 gap-3">
          {counters.map((counter) => (
            <div
              key={counter.label}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] p-4 text-center"
            >
              <p className="text-2xl font-bold text-[var(--text)]">
                {counter.value}
              </p>
              <p className="mt-1 text-xs text-[var(--muted)]">
                {counter.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function TrustSection() {
  const logos = [...partnerLogos, ...partnerLogos];

  return (
    <MotionSection className="border-y border-[var(--border)] bg-[var(--section-bg)] py-10">
      <p className="mb-7 text-center text-sm font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
        Trusted by 100+ LA Businesses
      </p>
      <div className="overflow-hidden">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          className="flex w-max gap-4"
        >
          {logos.map((logo, index) => (
            <div
              key={`${logo.name}-${index}`}
              className="flex min-w-64 items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-5 py-4 text-sm font-semibold text-[var(--text)] shadow-sm"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-cyan-300 to-blue-600 text-xs font-black text-white shadow-[0_0_24px_rgba(37,99,235,0.22)]">
                {logo.icon}
              </span>
              <span className="text-left">{logo.name}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </MotionSection>
  );
}

function Services() {
  return (
    <MotionSection id="services" className="px-5 py-24 sm:px-8">
      <SectionHeading
        eyebrow="Growth Systems"
        title="SEO services built for local revenue"
        description="Every campaign is engineered around visibility, intent, and measurable lead generation across Los Angeles search markets."
      />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.65 }}
        className="mx-auto mb-8 grid max-w-7xl overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] shadow-xl backdrop-blur lg:grid-cols-[0.9fr_1.1fr]"
      >
        <div className="p-7 sm:p-9">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">
            Growth Systems
          </p>
          <h3 className="mt-4 text-2xl font-semibold tracking-tight text-[var(--text)] sm:text-3xl">
            Built like a revenue command center
          </h3>
          <p className="mt-4 leading-7 text-[var(--muted)]">
            Strategy, content, rankings, paid search, and lead quality all move
            through one practical operating system for local growth.
          </p>
        </div>
        <Image
          src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80"
          alt="Marketing analytics dashboard"
          width={1200}
          height={720}
          loading="lazy"
          className="h-72 w-full object-cover lg:h-full"
        />
      </motion.div>
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {services.map((service) => (
          <motion.article
            key={service.title}
            variants={fadeUp}
            whileHover={{ y: -8, scale: 1.02 }}
            transition={{ duration: 0.25 }}
            className="group rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-xl backdrop-blur transition hover:border-cyan-300/60 hover:shadow-[0_0_42px_rgba(34,211,238,0.16)]"
          >
            <div className="mb-6 grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-cyan-300 to-fuchsia-500 font-black text-slate-950 shadow-[0_0_30px_rgba(34,211,238,0.24)]">
              {service.icon}
            </div>
            <h3 className="text-xl font-semibold text-[var(--text)]">
              {service.title}
            </h3>
            <p className="mt-3 leading-7 text-[var(--muted)]">
              {service.description}
            </p>
          </motion.article>
        ))}
      </motion.div>
    </MotionSection>
  );
}

function HowItWorks() {
  return (
    <MotionSection
      id="how-it-works"
      className="bg-[var(--section-bg)] px-5 py-24 sm:px-8"
    >
      <SectionHeading
        eyebrow="How It Works"
        title="From strategy to success in four steps"
        description="Discover our four-step method for unleashing your brand's true potential and achieving lasting growth."
      />
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-4">
        {howItWorksSteps.map((item) => (
          <motion.article
            key={item.title}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            className="relative min-h-[350px] overflow-hidden rounded-[1.35rem] border border-[var(--border)] bg-[var(--surface-strong)] p-7 shadow-xl"
          >
            <span className="text-8xl font-black leading-none text-blue-200/80">
              {item.step}
            </span>
            <Image
              src={item.image}
              alt={item.title}
              width={360}
              height={240}
              loading="lazy"
              className="absolute right-0 top-0 h-36 w-44 rounded-bl-[4rem] object-cover"
            />
            <div className="relative mt-10">
              <h3 className="text-2xl font-bold leading-tight text-[var(--text)]">
                {item.title}
              </h3>
              <p className="mt-4 leading-7 text-[var(--muted)]">
                {item.description}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
      <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
        <a
          href="#consultation"
          className="rounded-md bg-blue-600 px-7 py-4 text-center text-sm font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-blue-500"
        >
          Pay As You Go
        </a>
        <a
          href="#services"
          className="rounded-md border border-blue-600 px-7 py-4 text-center text-sm font-bold text-blue-600 transition hover:-translate-y-1 hover:bg-blue-50"
        >
          Bundled Packages
        </a>
      </div>
    </MotionSection>
  );
}

function WhyChooseUs() {
  return (
    <MotionSection className="px-5 py-24 sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 backdrop-blur-xl sm:p-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-fuchsia-300">
            Why Choose Us
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-[var(--text)] sm:text-5xl">
            Strategy, execution, and reporting in one growth team.
          </h2>
          <p className="mt-5 text-lg leading-8 text-[var(--muted)]">
            RankForge blends technical SEO, local search expertise, and paid
            acquisition to create a clear path from impression to inquiry.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {advantages.map((item) => (
            <motion.div
              key={item}
              whileHover={{ y: -5 }}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] p-5"
            >
              <span className="mb-4 grid size-9 place-items-center rounded-full bg-cyan-300/15 text-cyan-600">
                +
              </span>
              <p className="text-lg font-semibold text-[var(--text)]">{item}</p>
            </motion.div>
          ))}
          {counters.map((counter) => (
            <motion.div
              key={counter.label}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface-strong)] p-5"
            >
              <p className="text-4xl font-black text-[var(--text)]">
                {counter.value}
              </p>
              <p className="mt-2 text-sm text-[var(--muted)]">
                {counter.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}

function Process() {
  return (
    <MotionSection id="process" className="px-5 py-24 sm:px-8">
      <SectionHeading
        eyebrow="Process"
        title="A clear path from audit to compounding growth"
        description="Our process gives local businesses a practical, measurable SEO roadmap without mystery or agency fog."
      />
      <div className="relative mx-auto grid max-w-7xl gap-6 lg:grid-cols-4">
        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 1 }}
          className="absolute left-0 right-0 top-10 hidden h-px origin-left bg-gradient-to-r from-cyan-300 via-blue-500 to-fuchsia-500 lg:block"
        />
        {processSteps.map((item) => (
          <motion.article
            key={item.title}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6"
          >
            <span className="mb-8 grid size-20 place-items-center rounded-full border border-cyan-600/30 bg-cyan-300/10 text-xl font-black text-cyan-400">
              {item.step}
            </span>
            <h3 className="text-xl font-semibold text-[var(--text)]">
              {item.title}
            </h3>
            <p className="mt-3 leading-7 text-[var(--muted)]">
              {item.description}
            </p>
          </motion.article>
        ))}
      </div>
    </MotionSection>
  );
}

function Results() {
  return (
    <MotionSection id="results" className="px-5 py-24 sm:px-8">
      <SectionHeading
        eyebrow="Results"
        title="Local SEO wins you can measure"
        description="Case-study style snapshots show how better rankings, stronger pages, and clean tracking become real demand."
      />
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-3">
        {caseStudies.map((study) => (
          <motion.article
            key={study.company}
            whileHover={{ y: -8 }}
            className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 backdrop-blur"
          >
            <p className="text-sm font-semibold text-[var(--muted)]">
              {study.company}
            </p>
            <p className="mt-4 text-5xl font-black tracking-tight text-[var(--text)]">
              {study.metric}
            </p>
            <p className="mt-2 text-cyan-800">{study.label}</p>
            <div className="mt-7 flex h-40 items-end gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] p-4">
              {study.bars.map((bar, index) => (
                <motion.div
                  key={bar}
                  initial={{ height: 0 }}
                  whileInView={{ height: `${bar}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.75, delay: index * 0.12 }}
                  className="flex-1 rounded-t-xl bg-gradient-to-t from-blue-600 to-cyan-300"
                />
              ))}
            </div>
            <p className="mt-5 text-sm text-[var(--muted)]">{study.ranking}</p>
          </motion.article>
        ))}
      </div>
    </MotionSection>
  );
}

function Testimonials() {
  const loop = [...testimonials, ...testimonials];

  return (
    <MotionSection id="testimonials" className="px-5 py-24 sm:px-8">
      <SectionHeading
        eyebrow="Client Success Stories"
        title="What Our Clients Say About Us"
        description="Real results from real businesses. Here's what our clients experienced working with our digital marketing team."
      />
      <div className="mx-auto max-w-7xl overflow-hidden">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          className="flex w-max gap-5"
        >
          {loop.map((item, index) => (
            <article
              key={`${item.name}-${index}`}
              className="w-[320px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 backdrop-blur sm:w-[420px]"
            >
              <div className="mb-5 text-cyan-500">★★★★★</div>
              <p className="leading-7 text-[var(--text)]">
                &ldquo;{item.quote}&rdquo;
              </p>
              <div className="mt-6 border-t border-[var(--border)] pt-5">
                <p className="font-semibold text-[var(--text)]">{item.name}</p>
                <p className="mt-1 text-sm text-[var(--muted)]">{item.role}</p>
              </div>
            </article>
          ))}
        </motion.div>
      </div>
    </MotionSection>
  );
}

function LeadGeneration() {
  return (
    <MotionSection id="consultation" className="px-5 py-24 sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 rounded-[2rem] border border-[var(--border)] bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.18),transparent_34%),var(--surface)] p-6 backdrop-blur-xl sm:p-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-cyan-300">
            Free Consultation
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-[var(--text)] sm:text-5xl">
            Start with a Free SEO Consultation
          </h2>
          <p className="mt-5 text-lg leading-8 text-[var(--muted)]">
            Get a practical SEO plan for your Los Angeles market, your website,
            and your next best customers.
          </p>
          <div className="mt-8 grid gap-4">
            {["Identify customer drop-offs", "Custom growth strategy"].map(
              (item) => (
                <div key={item} className="flex items-center gap-3">
                  <span className="grid size-8 place-items-center rounded-full bg-emerald-400/15 text-emerald-200">
                    +
                  </span>
                  <span className="font-medium text-[var(--text)]">{item}</span>
                </div>
              ),
            )}
          </div>
        </div>
        <form className="grid gap-4 rounded-3xl border border-[var(--border)] bg-[var(--surface-strong)] p-5 shadow-2xl sm:p-7">
          {["Name", "Email", "Business Name", "Website URL"].map((label) => (
            <label key={label} className="grid gap-2 text-sm text-[var(--muted)]">
              {label}
              <input
                type={label === "Email" ? "email" : "text"}
                placeholder={label}
                className="h-13 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 text-[var(--text)] outline-none transition placeholder:text-slate-400 focus:border-cyan-300/60 focus:ring-4 focus:ring-cyan-300/10"
              />
            </label>
          ))}
          <button
            type="button"
            className="mt-2 rounded-full bg-gradient-to-r from-cyan-300 to-fuchsia-400 px-7 py-4 text-sm font-black text-slate-950 shadow-[0_0_35px_rgba(34,211,238,0.28)] transition hover:-translate-y-1"
          >
            Get My Free SEO Plan
          </button>
        </form>
      </div>
    </MotionSection>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[var(--border)] px-5 py-12 sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="mb-4 flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl border border-cyan-300/30 bg-white/30 font-black text-blue-700">
              RF
            </span>
            <div>
              <p className="text-lg font-bold">RankForge</p>
              <p className="text-sm text-[var(--muted)]">
                Turning Searches into Sales
              </p>
            </div>
          </div>
          <p className="max-w-md leading-7 text-[var(--muted)]">
            Premium SEO and digital marketing for local businesses across Los
            Angeles.
          </p>
        </div>
        <div>
          <p className="mb-4 font-semibold text-[var(--text)]">Services</p>
          <div className="grid gap-2 text-sm text-[var(--muted)]">
            {footerServices.map((service) => (
              <a key={service} href="#services" className="hover:text-blue-600">
                {service}
              </a>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-4 font-semibold text-[var(--text)]">Contact</p>
          <div className="grid gap-2 text-sm text-[var(--muted)]">
            <a href="mailto:hello@rankforge.com" className="hover:text-blue-600">
              hello@rankforge.com
            </a>
            <a href="tel:+12135550199" className="hover:text-blue-600">
              (213) 555-0199
            </a>
            <p>Los Angeles, CA</p>
            <div className="mt-3 flex gap-3">
              {["X", "in", "ig"].map((social) => (
                <a
                  key={social}
                  href="#top"
                  className="grid size-9 place-items-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-xs font-bold text-[var(--muted)] transition hover:border-cyan-300/50 hover:text-blue-600"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FloatingChat() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open ? (
        <motion.div
          id="message-popup"
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="mb-4 w-[min(calc(100vw-2.5rem),360px)] overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface-strong)] shadow-2xl backdrop-blur"
        >
          <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4">
            <div>
              <p className="font-bold text-[var(--text)]">RankForge Support</p>
              <p className="text-sm text-[var(--muted)]">
                We usually reply in a few minutes.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="grid size-9 place-items-center rounded-full border border-[var(--border)] text-[var(--muted)] transition hover:bg-[var(--surface-muted)]"
              aria-label="Close message popup"
            >
              X
            </button>
          </div>
          <div className="space-y-4 p-5">
            <div className="max-w-[86%] rounded-2xl bg-[var(--surface-muted)] p-4 text-sm leading-6 text-[var(--text)]">
              Hi, tell us your website and your main city. We will point you to
              the fastest SEO opportunities.
            </div>
            <label className="grid gap-2 text-sm font-medium text-[var(--muted)]">
              Message
              <textarea
                rows={4}
                placeholder="I want more local leads from Google..."
                className="resize-none rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 text-[var(--text)] outline-none transition placeholder:text-slate-400 focus:border-cyan-300/60 focus:ring-4 focus:ring-cyan-300/10"
              />
            </label>
            <button
              type="button"
              className="w-full rounded-full bg-gradient-to-r from-cyan-300 to-blue-600 px-5 py-3 text-sm font-black text-white shadow-lg transition hover:-translate-y-0.5"
            >
              Send Message
            </button>
          </div>
        </motion.div>
      ) : null}
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="ml-auto flex items-center gap-3 rounded-full bg-blue-600 px-5 py-4 text-sm font-black text-white shadow-[0_18px_45px_rgba(37,99,235,0.35)] transition hover:-translate-y-1 hover:bg-blue-500"
        aria-expanded={open}
        aria-controls="message-popup"
      >
        <span className="grid size-8 place-items-center rounded-full bg-white/18">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="size-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M4 5h16v10H8l-4 4V5Z" />
            <path d="M8 9h8M8 12h5" />
          </svg>
        </span>
        Message
      </button>
    </div>
  );
}
