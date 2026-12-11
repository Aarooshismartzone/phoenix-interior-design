"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import ThemeToggle from "../components/ThemeToggle";

/* ------------------------------------------------------------------ */
/*  Content config (edit here, markup below is data-driven)            */
/* ------------------------------------------------------------------ */

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "About Us", href: "#about" },
  { label: "Our Clients", href: "#clients" },
];

const HERO_STATS = [
  { value: "2019", label: "ABID Association" },
  { value: "Creative", label: "Design Approach" },
  { value: "Personal", label: "Design Experience" },
];

const PROJECTS = [
  {
    src: "/portfolio/img_1.jpeg",
    alt: "Phoenix Interior Design Studio project one",
    title: "Thoughtful Interiors",
  },
  {
    src: "/portfolio/img_2.jpeg",
    alt: "Phoenix Interior Design Studio project two",
    title: "Inspired Living Spaces",
  },
];

const CLIENTS = [
  "Army Soldiers at Ballygunge Military Camp",
  "Gurudas College",
  "Teleperformance",
  "Dreamzone School of Interior Design",
];

const CONTACT_FIELDS = [
  { id: "name", label: "Your Name", type: "text", placeholder: "Enter your full name" },
  { id: "city", label: "City", type: "text", placeholder: "Enter your city" },
  { id: "phone", label: "Contact Number", type: "tel", placeholder: "Enter your contact number" },
];

const pad = (n: number) => String(n).padStart(2, "0");
const rise = (ms: number) => ({ animationDelay: `${ms}ms` });

const FIELD =
  "w-full border border-night-line bg-night px-4 py-3.5 text-sm text-on-night outline-none transition placeholder:text-night-muted/70 focus:border-gold-night focus:ring-1 focus:ring-gold-night";

/* ------------------------------------------------------------------ */
/*  Small shared pieces                                                */
/* ------------------------------------------------------------------ */

function Eyebrow({
  children,
  onNight = false,
}: {
  children: ReactNode;
  onNight?: boolean;
}) {
  return (
    <p
      className={`flex items-center gap-3 text-sm font-medium ${
        onNight ? "text-gold-night" : "text-gold"
      }`}
    >
      <span className="h-px w-8 bg-current" />
      {children}
    </p>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-paper text-ink">
      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-line bg-paper/85 backdrop-blur-xl">
        <nav
          aria-label="Primary"
          className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-8"
        >
          <a href="#" className="flex items-center">
            <Image
              src="/pid-light-bgd.png"
              alt="Phoenix Interior Design Studio"
              width={260}
              height={260}
              className="h-14 w-auto object-contain dark:hidden"
            />
            <Image
              src="/pid-dark-bgd.png"
              alt="Phoenix Interior Design Studio"
              width={260}
              height={260}
              className="hidden h-14 w-auto object-contain dark:block"
            />
          </a>

          <div className="hidden items-center gap-10 text-sm font-medium md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-muted transition hover:text-gold"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle />

            <a
              href="#contact"
              className="hidden rounded-full bg-gold-fill px-5 py-2.5 text-sm font-semibold text-on-gold transition hover:bg-gold-fill-hover md:inline-flex"
            >
              Get In Touch
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition hover:border-gold hover:text-gold md:hidden"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                aria-hidden="true"
              >
                {menuOpen ? (
                  <path d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div id="mobile-menu" className="border-t border-line bg-paper md:hidden">
            <div className="mx-auto flex max-w-7xl flex-col px-5 pb-6 pt-2 sm:px-8">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-line py-4 font-display text-2xl transition hover:text-gold"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="mt-6 rounded-full bg-gold-fill px-6 py-3.5 text-center text-sm font-semibold text-on-gold transition hover:bg-gold-fill-hover"
              >
                Get In Touch
              </a>
            </div>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section id="home" className="relative scroll-mt-20 overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 py-14 sm:px-8 md:grid-cols-12 md:gap-10 md:py-24">
          <div className="relative z-10 md:col-span-7">
            <p
              style={rise(0)}
              className="mb-7 flex items-center gap-3 text-sm font-medium text-gold animate-rise motion-reduce:animate-none"
            >
              <span className="h-px w-8 bg-current" />
              Phoenix Interior Design Studio
            </p>

            <h1
              style={rise(120)}
              className="font-display text-[3.1rem] leading-[1.02] tracking-tight animate-rise motion-reduce:animate-none sm:text-7xl lg:text-[5.5rem]"
            >
              Spaces That
              <br />
              Inspire.
              <br />
              <span className="italic text-gold">Designs That</span>
              <br />
              <span className="italic text-gold">Last.</span>
            </h1>

            <p
              style={rise(260)}
              className="mt-8 max-w-lg text-base leading-8 text-muted animate-rise motion-reduce:animate-none"
            >
              Transforming ordinary spaces into extraordinary experiences.
              We bring together creativity, functionality and thoughtful
              design to create interiors that reflect your lifestyle,
              personality and aspirations.
            </p>

            <div
              style={rise(380)}
              className="mt-10 flex flex-wrap items-center gap-4 animate-rise motion-reduce:animate-none"
            >
              <a
                href="#portfolio"
                className="rounded-full bg-gold-fill px-8 py-4 text-sm font-semibold text-on-gold transition hover:bg-gold-fill-hover"
              >
                Explore Our Work
              </a>

              <a
                href="#contact"
                className="rounded-full border border-ink/30 px-8 py-4 text-sm font-semibold transition hover:border-gold hover:text-gold"
              >
                Start Your Project
              </a>
            </div>

            <div
              style={rise(500)}
              className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-line pt-6 animate-rise motion-reduce:animate-none"
            >
              {HERO_STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-xl text-gold sm:text-2xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-muted">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* HERO IMAGE: arched, like a doorway into a room */}
          <div
            style={rise(200)}
            className="relative mx-auto w-full max-w-md animate-rise motion-reduce:animate-none md:col-span-5"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-full border border-gold/60"
            />

            <div className="relative aspect-[4/5] overflow-hidden rounded-t-full bg-sunken">
              <Image
                src="/portfolio/img_1.jpeg"
                alt="Phoenix Interior Design Studio - Interior design project"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition duration-700 hover:scale-105"
              />
            </div>

            <div className="absolute -bottom-6 -left-3 border-l-2 border-gold-night bg-night px-6 py-4 text-on-night shadow-xl sm:-left-8">
              <p className="text-xs text-night-muted">Crafted With Vision</p>
              <p className="mt-1 font-display text-xl">Designed to Inspire</p>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION STRIP */}
      <section className="bg-night py-20 text-on-night sm:py-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="flex justify-center">
            <Eyebrow onNight>The Phoenix Philosophy</Eyebrow>
          </div>

          <h2 className="mt-8 text-center font-display text-3xl leading-[1.2] sm:text-5xl">
            Every space has a story.
            <span className="italic text-gold-night">
              {" "}We bring that story to life.
            </span>
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-center text-base leading-8 text-night-muted">
            At Phoenix Interior Design Studio, we believe exceptional
            interiors are more than beautiful spaces. They are an expression
            of identity, comfort and the way people experience life.
          </p>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section id="portfolio" className="scroll-mt-20 px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <Eyebrow>Selected Projects</Eyebrow>

              <h2 className="mt-5 font-display text-4xl tracking-tight sm:text-6xl">
                Our Portfolio
              </h2>

              <p className="mt-5 max-w-xl text-base leading-8 text-muted">
                A glimpse into our creative world, where aesthetics meet
                functionality and every detail has a purpose.
              </p>
            </div>

            <p className="font-display text-xl italic text-muted">
              Designed with Purpose.
            </p>
          </div>

          <div className="grid gap-x-12 gap-y-16 md:grid-cols-2">
            {PROJECTS.map((project, i) => (
              <div
                key={project.src}
                className={`group ${i % 2 === 1 ? "md:mt-24" : ""}`}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-sunken">
                  <Image
                    src={project.src}
                    alt={project.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="mt-5 flex items-end justify-between border-b border-line pb-5 transition-colors group-hover:border-gold">
                  <div>
                    <p className="text-sm text-gold">
                      Project {pad(i + 1)}
                    </p>
                    <h3 className="mt-2 font-display text-2xl sm:text-3xl">
                      {project.title}
                    </h3>
                  </div>
                  <span className="font-display text-5xl leading-none text-gold/60">
                    {pad(i + 1)}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-16 text-center text-sm text-muted">
            Each project represents our commitment to creativity and
            thoughtful design.
          </p>
        </div>
      </section>

      {/* ABOUT FOUNDER */}
      <section id="about" className="scroll-mt-20 bg-sunken py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 md:grid-cols-12 md:gap-12">
          {/* FOUNDER IMAGE */}
          <div className="relative mx-auto w-full max-w-md md:col-span-5">
            <div
              aria-hidden="true"
              className="absolute inset-0 -translate-x-3 translate-y-3 border border-gold/50"
            />

            <div className="relative aspect-[4/5] overflow-hidden bg-line">
              <Image
                src="/portfolio/sumit.jpeg"
                alt="Sumit Kumar Choubey addressing an audience"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover"
              />
            </div>

            <div className="absolute -bottom-5 right-0 bg-night px-5 py-3 text-on-night sm:-right-6">
              <p className="text-sm text-gold-night">The Vision Behind Phoenix</p>
            </div>
          </div>

          {/* FOUNDER DETAILS */}
          <div className="md:col-span-7 md:pl-8">
            <Eyebrow>Leadership & Vision</Eyebrow>

            <h2 className="mt-5 font-display text-4xl leading-tight sm:text-6xl">
              Meet the Founder
            </h2>

            <h3 className="mt-8 font-display text-2xl text-gold sm:text-3xl">
              Sumit Kumar Choubey
            </h3>

            <p className="mt-3 max-w-xl text-sm font-medium leading-7 text-muted">
              Professional Soft Skills & Corporate Trainer |
              Interior Designer | Founder of Phoenix Academy of Designs
              & Lifestyle
            </p>

            <div className="my-8 h-px w-20 bg-gold" />

            <p className="max-w-xl text-base leading-8 text-muted">
              With a passion for design, creativity and professional
              development, Sumit Kumar Choubey brings together a
              multidisciplinary perspective to the world of interior
              design.
            </p>

            <p className="mt-5 max-w-xl text-base leading-8 text-muted">
              A member of <strong className="font-semibold text-gold">ABID Interiors since 2019</strong>,
              he has consistently engaged with evolving industry trends
              while contributing to the growth of the interior design
              community.
            </p>

            <blockquote className="mt-10 max-w-xl border-l-2 border-gold pl-6">
              <p className="font-display text-xl italic leading-9 sm:text-2xl">
                &quot;Great design is not simply about how a space looks.
                It is about how that space makes you feel.&quot;
              </p>
            </blockquote>
          </div>
        </div>
      </section>

      {/* CLIENTS */}
      <section id="clients" className="scroll-mt-20 px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <Eyebrow>Our Professional Network</Eyebrow>

            <h2 className="mt-5 font-display text-4xl leading-tight sm:text-6xl">
              Trusted by Top-Tier Clients
            </h2>

            <p className="mt-6 max-w-md text-base leading-8 text-muted">
              Our professional journey has included collaborations with
              distinguished organisations and institutions.
            </p>
          </div>

          <ul className="md:col-span-7">
            {CLIENTS.map((client) => (
              <li
                key={client}
                className="group flex items-center justify-between gap-6 border-t border-line py-7 last:border-b"
              >
                <h3 className="font-display text-xl leading-snug transition-colors group-hover:text-gold sm:text-3xl">
                  {client}
                </h3>
                <span
                  aria-hidden="true"
                  className="h-px w-8 shrink-0 bg-gold transition-all duration-500 group-hover:w-16"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="scroll-mt-20 bg-night py-20 text-on-night sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 md:grid-cols-2">
          {/* CONTACT INTRO */}
          <div className="flex flex-col justify-center">
            <Eyebrow onNight>Let&apos;s Create Something Beautiful</Eyebrow>

            <h2 className="mt-7 font-display text-5xl leading-[1.05] sm:text-7xl">
              Your Space.
              <br />
              Your Vision.
              <br />
              <span className="italic text-gold-night">Our Expertise.</span>
            </h2>

            <p className="mt-8 max-w-md text-base leading-8 text-night-muted">
              Have a space waiting to be transformed? Tell us about your
              requirements. We would love to understand your vision and
              explore how Phoenix Interior Design Studio can bring it
              to life.
            </p>

            <div className="mt-12">
              <Image
                src="/pid-dark-bgd.png"
                alt="Phoenix Interior Design Studio"
                width={300}
                height={300}
                className="h-36 w-auto object-contain"
              />
            </div>
          </div>

          {/* CONTACT FORM */}
          <div className="border border-night-line bg-night-raised p-7 sm:p-10">
            <h3 className="font-display text-3xl">
              Tell Us About Your Project
            </h3>

            <p className="mt-2 text-sm text-night-muted">
              Fill in your details and let&apos;s get started.
            </p>

            <form
              className="mt-9 space-y-6"
              onSubmit={(e) => e.preventDefault()}
            >
              {CONTACT_FIELDS.map((field) => (
                <div key={field.id}>
                  <label htmlFor={field.id} className="mb-2 block text-sm font-medium">
                    {field.label}
                  </label>
                  <input
                    id={field.id}
                    name={field.id}
                    type={field.type}
                    required
                    placeholder={field.placeholder}
                    className={FIELD}
                  />
                </div>
              ))}

              <div>
                <label htmlFor="requirement" className="mb-2 block text-sm font-medium">
                  Your Requirement
                </label>
                <textarea
                  id="requirement"
                  name="requirement"
                  required
                  rows={5}
                  placeholder="Tell us about your interior design requirements..."
                  className={`${FIELD} resize-none`}
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gold-night px-8 py-4 text-sm font-semibold tracking-wider text-night transition hover:brightness-110"
              >
                SEND ENQUIRY →
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-night-line bg-night px-5 py-8 text-on-night sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
          <div>
            <p className="font-display text-lg">
              Phoenix Interior Design Studio
            </p>
            <p className="mt-2 text-xs text-night-muted">
              Designed to Inspire. Created to Last.
            </p>
          </div>

          <p className="text-xs text-night-muted">
            © {new Date().getFullYear()} Phoenix Interior Design Studio.
            All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}