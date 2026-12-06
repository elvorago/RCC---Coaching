import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import {
  ArrowRight, Award, BookOpen, Check, ChevronRight, CircleHelp, Clock3,
  FlaskConical, GraduationCap, Lightbulb, MapPin, Menu, MessageCircle,
  Phone, Send, Sparkles, Target, UserRoundCheck, UsersRound, X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const enquiryMessage = encodeURIComponent("Hello Rahul Chemistry Classes, I would like to know more about your courses.");
const whatsappUrl = `https://wa.me/?text=${enquiryMessage}`;
const directionsUrl = "https://www.google.com/maps/dir/?api=1&destination=27.137195,78.0179281";

const navItems = [
  ["Home", "home"], ["About", "about"], ["Courses", "courses"],
  ["Why RCC", "why-rcc"], ["Results", "results"], ["Contact", "contact"],
];

const strengths = [
  { icon: Lightbulb, title: "Concept-focused learning", text: "Clear explanations designed to build lasting understanding of chemistry." },
  { icon: UsersRound, title: "Personal attention", text: "A student-centred environment with guidance through each learning stage." },
  { icon: BookOpen, title: "Regular practice", text: "Structured practice that helps reinforce concepts and improve confidence." },
  { icon: CircleHelp, title: "Doubt support", text: "Dedicated space for questions so students can keep moving forward." },
  { icon: Target, title: "Exam-oriented preparation", text: "Focused preparation aligned with each student’s academic goals." },
  { icon: UserRoundCheck, title: "Student-focused guidance", text: "Thoughtful mentoring that recognises individual learning needs." },
];

const courses = [1, 2, 3].map((number) => ({
  eyebrow: `PROGRAM ${String(number).padStart(2, "0")}`,
  title: "Course name to be added",
  description: "Add a short description of the class level, syllabus, and intended learning outcomes.",
  highlights: ["Class level to be added", "Schedule to be added", "Format to be added"],
}));

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Rahul Chemistry Classes | Quality Education" },
      { name: "description", content: "Rahul Chemistry Classes offers focused chemistry learning, regular practice, doubt support, and student guidance." },
      { property: "og:title", content: "Rahul Chemistry Classes — Pioneer in Quality Education" },
      { property: "og:description", content: "Build strong chemistry concepts with focused learning and dedicated student guidance at RCC." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Brand({ compact = false }: { compact?: boolean }) {
  return (
  <a
  href="#home"
  className="flex min-w-0 items-center gap-3"
  aria-label="Rahul Chemistry Classes home"
>
  <img
    src="/rcc-logo.png"
    alt="RCC — Rahul Chemistry Classes logo"
    className={`${compact ? "h-12 w-12" : "h-11 w-11 sm:h-12 sm:w-12"} shrink-0 rounded-full object-contain`}
  />

  <span className="min-w-0">
    <strong className="block truncate font-display text-sm font-extrabold text-primary sm:text-base">
      Rahul Chemistry Classes
    </strong>
    <span className="block text-[10px] font-bold uppercase text-brand-red sm:text-[11px]">
      Pioneer in Quality Education
    </span>
  </span>
</a>
  );
}

function ChemistryVisual({ large = false }: { large?: boolean }) {
  return (
    <div aria-hidden="true" className={`relative ${large ? "h-[350px] sm:h-[430px]" : "h-64"} w-full overflow-hidden rounded-2xl bg-secondary`}>
      <div className="absolute inset-0 opacity-60 [background-image:radial-gradient(var(--border)_1px,transparent_1px)] [background-size:22px_22px]" />
      <svg viewBox="0 0 500 430" className="absolute inset-0 h-full w-full" fill="none">
        <g className="animate-orbit-slow" style={{ transformOrigin: "250px 215px" }}>
          <ellipse cx="250" cy="215" rx="170" ry="70" stroke="var(--brand-bright)" strokeWidth="2" opacity=".34" />
          <ellipse cx="250" cy="215" rx="170" ry="70" transform="rotate(60 250 215)" stroke="var(--brand-red)" strokeWidth="2" opacity=".34" />
          <ellipse cx="250" cy="215" rx="170" ry="70" transform="rotate(120 250 215)" stroke="var(--primary)" strokeWidth="2" opacity=".34" />
          <circle cx="80" cy="215" r="9" fill="var(--brand-red)" />
          <circle cx="420" cy="215" r="9" fill="var(--brand-bright)" />
        </g>
        <g className="animate-line">
          <path d="M72 88 L145 126 L203 76" stroke="var(--primary)" strokeWidth="3" />
          <path d="M363 320 L427 276 L462 335" stroke="var(--brand-red)" strokeWidth="3" />
          <circle cx="72" cy="88" r="10" fill="var(--brand-bright)" /><circle cx="145" cy="126" r="15" fill="var(--primary)" /><circle cx="203" cy="76" r="8" fill="var(--brand-red)" />
          <circle cx="363" cy="320" r="11" fill="var(--primary)" /><circle cx="427" cy="276" r="16" fill="var(--brand-red)" /><circle cx="462" cy="335" r="8" fill="var(--brand-bright)" />
        </g>
      </svg>
<div className="absolute left-1/2 top-1/2 flex h-40 w-40 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-card shadow-card sm:h-52 sm:w-52">
  <img
    src="/rcc-logo.png"
    alt="Rahul Chemistry Classes logo"
    className="h-[88%] w-[88%] rounded-full object-contain"
  />
</div>
      <span className="animate-float-slow absolute left-[12%] top-[19%] font-display text-2xl font-bold text-primary/40">H₂O</span>
      <span className="animate-float-slow absolute bottom-[14%] right-[11%] font-display text-xl font-bold text-brand-red/45 [animation-delay:1s]">CO₂</span>
    </div>
  );
}

function SectionHeading({ eyebrow, title, description, center = false }: { eyebrow: string; title: string; description: string; center?: boolean }) {
  return <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
    <p className="mb-3 text-xs font-extrabold uppercase text-brand-red">{eyebrow}</p>
    <h2 className="text-3xl font-extrabold leading-tight text-primary sm:text-4xl">{title}</h2>
    <p className="mt-4 leading-7 text-muted-foreground">{description}</p>
  </div>;
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <main className="overflow-hidden bg-background">
      <header className="sticky top-0 z-50 border-b border-border/70 bg-background/95 shadow-xs backdrop-blur">
        <div className="mx-auto grid h-20 max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 sm:px-6 lg:px-8">
          <Brand />
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
            {navItems.map(([label, id]) => <a key={id} href={`#${id}`} className="text-sm font-semibold text-muted-foreground transition-colors hover:text-primary">{label}</a>)}
            <Button asChild variant="accent"><a href="#enquiry">Enquire Now <ArrowRight /></a></Button>
          </nav>
          <Button variant="ghost" size="icon" className="lg:hidden" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? <X /> : <Menu />}
          </Button>
        </div>
        {menuOpen && <nav className="border-t border-border bg-background px-4 py-4 lg:hidden" aria-label="Mobile navigation">
          <div className="mx-auto grid max-w-7xl gap-1">
            {navItems.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)} className="rounded-md px-3 py-3 text-sm font-semibold text-foreground hover:bg-secondary">{label}</a>)}
            <Button asChild variant="accent" className="mt-2"><a href="#enquiry" onClick={() => setMenuOpen(false)}>Enquire Now</a></Button>
          </div>
        </nav>}
      </header>

      <section id="home" className="relative border-b border-border/70">
        <div className="absolute inset-0 -z-0 bg-[radial-gradient(circle_at_80%_20%,color-mix(in_oklab,var(--secondary)_90%,transparent),transparent_38%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_.95fr] lg:px-8 lg:py-24">
          <div className="animate-fade-in max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-bold text-primary shadow-soft"><Sparkles className="h-4 w-4 text-brand-red" /> Pioneer in Quality Education</div>
            <h1 className="text-4xl font-extrabold leading-[1.08] text-primary sm:text-5xl lg:text-6xl">Chemistry education built on <span className="text-brand-red">clarity, practice</span> and guidance.</h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">Rahul Chemistry Classes helps students strengthen core concepts through focused learning, regular practice, and attentive academic support.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="accent" size="lg"><a href="#enquiry">Enquire Now <ArrowRight /></a></Button>
              <Button asChild variant="outline" size="lg"><a href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle /> WhatsApp Us</a></Button>
            </div>
            <div className="mt-10 grid gap-3 sm:grid-cols-3">
              {["Experienced teaching", "Focused learning", "Student guidance"].map((item) => <div key={item} className="flex items-center gap-2 text-sm font-semibold text-foreground"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-secondary text-primary"><Check className="h-3.5 w-3.5" /></span>{item}</div>)}
            </div>
          </div>
          <div className="animate-fade-in [animation-delay:120ms]"><ChemistryVisual large /></div>
        </div>
      </section>

      <section id="about" className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="relative order-2 lg:order-1">
            <div className="rounded-2xl border border-border bg-card p-4 shadow-card"><ChemistryVisual /></div>
            <div className="absolute -bottom-5 right-4 flex items-center gap-3 rounded-xl border border-border bg-card p-4 shadow-card sm:right-8"><div className="grid h-10 w-10 place-items-center rounded-lg bg-accent text-brand-red"><FlaskConical /></div><div><p className="text-xs text-muted-foreground">Our focus</p><p className="font-display font-bold text-primary">Chemistry, made clear</p></div></div>
          </div>
          <div className="order-1 lg:order-2">
            <SectionHeading eyebrow="About RCC" title="A focused place to understand chemistry with confidence." description="Rahul Chemistry Classes is dedicated to quality chemistry education. The learning approach centres on clear concepts, thoughtful practice, and consistent guidance that helps every student move forward." />
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div className="border-l-2 border-brand-red pl-4"><h3 className="font-bold text-primary">Strong foundations</h3><p className="mt-1 text-sm leading-6 text-muted-foreground">Build understanding before moving to application.</p></div>
              <div className="border-l-2 border-brand-bright pl-4"><h3 className="font-bold text-primary">Purposeful progress</h3><p className="mt-1 text-sm leading-6 text-muted-foreground">Learn with structure, practice, and direction.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section id="courses" className="border-y border-border/70 bg-card py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading center eyebrow="Courses & Programs" title="Focused chemistry learning for every stage." description="Course details can be updated here as soon as the final class levels, schedules, and formats are available." />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {courses.map((course) => <article key={course.eyebrow} className="group flex flex-col rounded-xl border border-border bg-background p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card">
              <span className="text-xs font-extrabold text-brand-red">{course.eyebrow}</span>
              <h3 className="mt-3 text-xl font-bold text-primary">{course.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{course.description}</p>
              <ul className="mt-6 flex-1 space-y-3">{course.highlights.map((item) => <li key={item} className="flex gap-2 text-sm text-foreground"><Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-bright" />{item}</li>)}</ul>
              <Button asChild variant="outline" className="mt-7 w-full group-hover:border-primary"><a href="#enquiry">Enquire Now <ChevronRight /></a></Button>
            </article>)}
          </div>
        </div>
      </section>

      <section id="why-rcc" className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Why Choose RCC" title="The support students need to keep progressing." description="A balanced learning approach that combines understanding, practice, and individual attention." />
          <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {strengths.map(({ icon: Icon, title, text }) => <article key={title} className="group bg-card p-6 transition-colors hover:bg-secondary/70 sm:p-8"><div className="grid h-11 w-11 place-items-center rounded-lg bg-secondary text-primary transition-transform group-hover:-translate-y-1"><Icon /></div><h3 className="mt-5 text-lg font-bold text-primary">{title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p></article>)}
          </div>
        </div>
      </section>

      <section id="results" className="border-y border-border/70 bg-card py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
            <SectionHeading eyebrow="Student Success" title="Progress worth recognising." description="This space is ready to showcase verified student results, milestones, and stories as they become available." />
            <div className="grid grid-cols-2 gap-4">
              {["Result statistic", "Student milestone", "Academic highlight", "Achievement detail"].map((label) => <div key={label} className="rounded-xl border border-border bg-background p-5"><p className="font-display text-2xl font-extrabold text-brand-bright">—</p><p className="mt-2 text-xs font-bold uppercase text-muted-foreground">{label}</p></div>)}
            </div>
          </div>
          <div className="mt-10 rounded-xl border border-dashed border-primary/30 bg-secondary/50 p-8 text-center sm:p-12"><Award className="mx-auto h-9 w-9 text-brand-red" /><h3 className="mt-4 text-xl font-bold text-primary">Student stories coming soon</h3><p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-muted-foreground">Verified testimonials, result cards, and student achievements can be added here without changing the page structure.</p></div>
        </div>
      </section>

      <section aria-label="Chemistry in motion" className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[.9fr_1.1fr] lg:px-8">
          <div><p className="text-xs font-extrabold uppercase text-brand-red">The Science of Understanding</p><h2 className="mt-3 text-3xl font-extrabold text-primary sm:text-4xl">Every concept connects.</h2><p className="mt-4 max-w-xl leading-7 text-muted-foreground">From atoms and bonds to reactions and applications, chemistry becomes simpler when each idea is understood as part of a larger system.</p><div className="mt-7 flex flex-wrap gap-2">{["Atoms", "Bonds", "Equations", "Reactions"].map((item) => <span key={item} className="rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-primary shadow-xs">{item}</span>)}</div></div>
          <ChemistryVisual />
        </div>
      </section>

      <section id="enquiry" className="border-y border-border/70 bg-secondary/60 py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[.8fr_1.2fr] lg:px-8">
          <div><SectionHeading eyebrow="Admissions & Enquiries" title="Start a conversation about the right learning path." description="Share a few details and the RCC team can follow up using your preferred contact method." /><div className="mt-8 flex items-start gap-3"><div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-card text-primary shadow-soft"><Clock3 /></div><p className="text-sm leading-6 text-muted-foreground"><strong className="block text-foreground">Contact hours</strong>Timings to be updated</p></div></div>
          <div className="rounded-xl border border-border bg-card p-5 shadow-card sm:p-8">
            {submitted ? <div className="flex min-h-[480px] flex-col items-center justify-center text-center" role="status"><div className="grid h-16 w-16 place-items-center rounded-full bg-secondary text-success"><Check className="h-8 w-8" /></div><h3 className="mt-5 text-2xl font-bold text-primary">Enquiry ready</h3><p className="mt-3 max-w-sm leading-7 text-muted-foreground">Thank you. Your details have been validated. Please use WhatsApp to send your enquiry directly to RCC.</p><Button asChild variant="whatsapp" size="lg" className="mt-6"><a href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle /> Continue on WhatsApp</a></Button><Button variant="ghost" className="mt-2" onClick={() => setSubmitted(false)}>Send another enquiry</Button></div> : <form onSubmit={submitEnquiry} className="grid gap-5" noValidate={false}>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Student Name" htmlFor="student"><Input id="student" name="student" required maxLength={100} autoComplete="name" placeholder="Enter student name" /></Field>
                <Field label="Parent / Guardian Name" htmlFor="guardian"><Input id="guardian" name="guardian" required maxLength={100} placeholder="Enter parent or guardian name" /></Field>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Phone Number" htmlFor="phone"><Input id="phone" name="phone" required type="tel" inputMode="tel" minLength={8} maxLength={15} pattern="[0-9+() -]{8,15}" autoComplete="tel" placeholder="Enter phone number" /></Field>
                <Field label="Class / Course" htmlFor="course"><Input id="course" name="course" required maxLength={100} placeholder="Enter class or course" /></Field>
              </div>
              <Field label="Preferred Contact Method" htmlFor="contact-method"><select id="contact-method" name="contactMethod" required defaultValue="" className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground shadow-sm outline-hidden focus:ring-3 focus:ring-ring/30"><option value="" disabled>Select contact method</option><option value="phone">Phone call</option><option value="whatsapp">WhatsApp</option></select></Field>
              <Field label="Message" htmlFor="message"><Textarea id="message" name="message" maxLength={1000} className="min-h-28" placeholder="Tell us what you would like to know" /></Field>
              <Button type="submit" variant="accent" size="lg" className="w-full sm:w-fit">Submit Enquiry <Send /></Button>
            </form>}
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Contact RCC" title="Visit, call, or message us." description="Use the map to find Rahul Chemistry Classes, or reach out to discuss admissions and course availability." />
          <div className="mt-12 grid overflow-hidden rounded-xl border border-border bg-card shadow-card lg:grid-cols-[.85fr_1.15fr]">
            <div id="contact-details" className="p-6 sm:p-9">
              <Brand compact />
              <div className="mt-8 space-y-6">
                <ContactLine icon={MapPin} title="Address" text="Full postal address to be updated" />
                <ContactLine icon={Phone} title="Phone & WhatsApp" text="Contact number to be updated" />
                <ContactLine icon={Clock3} title="Contact hours" text="Opening and contact hours to be updated" />
              </div>
              <div className="mt-8 grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                <Button asChild variant="hero"><a href={directionsUrl} target="_blank" rel="noreferrer"><MapPin /> Get Directions</a></Button>
                <Button asChild variant="outline"><a href="#contact-details" aria-label="Phone number will be added here"><Phone /> Call Now</a></Button>
                <Button asChild variant="whatsapp"><a href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle /> WhatsApp</a></Button>
              </div>
            </div>
            <iframe title="Rahul Chemistry Classes location map" src="https://www.google.com/maps?q=27.137195,78.0179281&z=16&output=embed" className="min-h-[380px] w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </section>

      <footer className="border-t border-border bg-card py-12">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.2fr_.8fr_.8fr] lg:px-8">
          <div><Brand compact /><p className="mt-4 max-w-sm text-sm leading-6 text-muted-foreground">Focused chemistry education built on clarity, practice, and student guidance.</p></div>
          <div><h3 className="text-sm font-bold text-primary">Explore</h3><nav className="mt-4 grid grid-cols-2 gap-3">{navItems.map(([label, id]) => <a key={id} href={`#${id}`} className="text-sm text-muted-foreground hover:text-primary">{label}</a>)}</nav></div>
          <div><h3 className="text-sm font-bold text-primary">Connect</h3><div className="mt-4 grid gap-3 text-sm"><a href={whatsappUrl} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary">WhatsApp RCC</a><a href={directionsUrl} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary">View on Google Maps</a><span className="text-muted-foreground">Phone to be updated</span></div></div>
        </div>
        <div className="mx-auto mt-10 max-w-7xl border-t border-border px-4 pt-6 text-xs text-muted-foreground sm:px-6 lg:px-8">© {new Date().getFullYear()} Rahul Chemistry Classes. All rights reserved.</div>
      </footer>

      <Button asChild variant="whatsapp" size="icon" className="fixed bottom-5 right-5 z-40 h-14 w-14 rounded-full shadow-card" aria-label="WhatsApp Rahul Chemistry Classes"><a href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle className="h-6 w-6" /></a></Button>
    </main>
  );
}

function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: React.ReactNode }) {
  return <div className="grid gap-2"><label htmlFor={htmlFor} className="text-sm font-bold text-foreground">{label}</label>{children}</div>;
}

function ContactLine({ icon: Icon, title, text }: { icon: typeof MapPin; title: string; text: string }) {
  return <div className="flex gap-3"><div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-secondary text-primary"><Icon /></div><div><h3 className="text-sm font-bold text-primary">{title}</h3><p className="mt-1 text-sm text-muted-foreground">{text}</p></div></div>;
}
