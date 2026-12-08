'use client';
import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { profile, projects, skills, designProjectNames, platformArchitecture } from '../app/data';
import Theme from './Theme';

export default function Portfolio() {
  const [filter, setFilter] = useState('All');
  const reduced = useReducedMotion();
  const arch = platformArchitecture;

  return (
    <>
      <header>
        <div className="shell flex flex-wrap items-center justify-between gap-3 py-3">
          <a href="#home" className="font-bold text-xl accent">
            KC / engineering
          </a>
          <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-4 text-sm">
            <a href="#projects">Projects</a>
            <a href="#architecture">Architecture</a>
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
            <Theme />
          </nav>
        </div>
      </header>
      <main id="home">
        <section className="hero">
          <div className="shell grid md:grid-cols-[1.5fr_1fr] gap-10 items-center">
            <motion.div initial={reduced ? false : { opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
              <p className="eyebrow">Bengaluru · India</p>
              <h1 className="text-5xl md:text-7xl font-bold mt-4">
                Krishna
                <br />
                Charan<span className="accent">.</span>
              </h1>
              <h2 className="text-2xl mt-5">{profile.role}</h2>
              <p className="muted max-w-xl mt-4">
                I build enterprise frontends, NestJS product microservices and Python/FastAPI AI services —
                including Data Explorer, document intelligence and cloud-native platforms. I also explore
                hands-on HLD/LLD applications and modern RAG and agent-based AI engineering.
              </p>
              <div className="flex flex-wrap gap-3 mt-7">
                <a className="btn primary" href="#projects">
                  Explore my work →
                </a>
                <a className="btn" href={profile.resume} download>
                  Download resume
                </a>
                <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn ↗
                </a>
              </div>
            </motion.div>
            <div className="panel">
              <p className="eyebrow">Engineering focus</p>
              <div className="text-5xl font-bold mt-5">
                5.5+ <span className="text-xl muted">years</span>
              </div>
              <div className="grid grid-cols-2 gap-4 mt-6">
                {['Full stack', 'Python / FastAPI', 'NestJS', 'AI / LLM'].map((x) => (
                  <div className="pill" key={x}>
                    {x}
                  </div>
                ))}
              </div>
              <p className="muted mt-6 text-sm">Microfrontends · NestJS · FastAPI · GenAI</p>
            </div>
          </div>
        </section>

        <div className="shell">
          <section id="projects" className="section">
            <p className="eyebrow">01 / Selected work</p>
            <h2 className="text-4xl font-bold mt-2">Engineering case studies</h2>
            <p className="muted mt-3">Problems, technical decisions, contributions and outcomes.</p>
            <div className="flex flex-wrap gap-2 my-6">
              {['All', 'Cloud', 'AI', 'Frontend', 'Backend', 'System Design'].map((x) => (
                <button
                  key={x}
                  aria-pressed={filter === x}
                  className={'btn ' + (filter === x ? 'primary' : '')}
                  onClick={() => setFilter(x)}
                >
                  {x}
                </button>
              ))}
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {projects
                .filter((p) => filter === 'All' || p.category === filter)
                .map((p) => (
                  <motion.article
                    layout={!reduced}
                    initial={reduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    key={p.slug}
                    className="panel project"
                  >
                    <p className="eyebrow">
                      {p.category} / {p.company}
                    </p>
                    <h3 className="text-2xl font-bold mt-3">{p.title}</h3>
                    <p className="muted mt-3">{p.summary}</p>
                    <div className="flex flex-wrap gap-2 my-5">
                      {p.stack.slice(0, 5).map((s) => (
                        <span key={s} className="pill">
                          {s}
                        </span>
                      ))}
                    </div>
                    <Link className="accent font-bold" href={'/projects/' + p.slug}>
                      Read case study →
                    </Link>
                  </motion.article>
                ))}
            </div>
          </section>

          <section id="architecture" className="section">
            <p className="eyebrow">Platform overview</p>
            <h2 className="text-4xl font-bold mt-2">{arch.title}</h2>
            <p className="muted mt-3 mb-6 max-w-3xl">{arch.subtitle}</p>

            <div className="arch">
              <div className="arch-layer">
                <p className="arch-label">{arch.frontend.title}</p>
                <div className="arch-card arch-frontend">
                  <div className="flex flex-wrap gap-2">
                    {arch.frontend.items.map((item) => (
                      <span className="pill" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="arch-flow" aria-hidden>
                ↓
              </div>

              <div className="arch-backends">
                {arch.backends.map((backend) => (
                  <div className={`arch-card arch-${backend.tone}`} key={backend.title}>
                    <p className="arch-backend-title">{backend.title}</p>
                    <p className="muted text-sm mb-4">{backend.subtitle}</p>
                    <ul className="arch-list">
                      {backend.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="arch-flow" aria-hidden>
                ↕
              </div>

              <div className="arch-layer">
                <p className="arch-label">{arch.data.title}</p>
                <div className="arch-card">
                  <p className="text-sm font-bold mb-2">Stores</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {arch.data.stores.map((item) => (
                      <span className="pill" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                  <p className="text-sm font-bold mb-2">Messaging</p>
                  <div className="flex flex-wrap gap-2">
                    {arch.data.messaging.map((item) => (
                      <span className="pill" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="arch-flow" aria-hidden>
                ↓
              </div>

              <div className="arch-layer">
                <p className="arch-label">{arch.cloud.title}</p>
                <div className="arch-card">
                  <div className="flex flex-wrap gap-2">
                    {arch.cloud.items.map((item) => (
                      <span className="pill" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="arch-flow" aria-hidden>
                ↓
              </div>

              <div className="arch-layer">
                <p className="arch-label">{arch.observability.title}</p>
                <div className="arch-card arch-obs">
                  <div className="flex flex-wrap gap-2">
                    {arch.observability.items.map((item) => (
                      <span className="pill" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <figure className="arch-figure mt-8">
              <img
                src={arch.image}
                alt="Enterprise platform architecture: Angular frontend, NestJS core platform, Python FastAPI AI services, data/messaging, cloud and observability"
                className="arch-image"
              />
              <figcaption className="muted text-sm mt-3">
                Reference architecture diagram for NestJS product services and Python/FastAPI AI workloads.
              </figcaption>
            </figure>
          </section>

          <section id="design-labs" className="section">
            <p className="eyebrow">Hands-on technical practice</p>
            <h2 className="text-4xl font-bold mt-2">HLD, LLD & LLM project catalogue</h2>
            <p className="muted mt-3 mb-6">
              Named architecture exercises and AI experiments. Production contributions are documented separately
              above.
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                { name: 'High-Level Design (HLD)', items: designProjectNames.hld },
                { name: 'Low-Level Design (LLD)', items: designProjectNames.lld },
                { name: 'LLM / GenAI', items: designProjectNames.llm },
              ].map((group) => (
                <div className="panel" key={group.name}>
                  <h3 className="text-xl font-bold mb-4">{group.name}</h3>
                  <ul className="list-disc pl-5 space-y-2 muted">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section id="experience" className="section">
            <p className="eyebrow">02 / Career</p>
            <h2 className="text-4xl font-bold mt-2 mb-6">Professional experience</h2>
            <div className="grid gap-4">
              {[
                {
                  company: 'JK Tech Pvt. Ltd. · Client: Inveniam',
                  role: 'Consultant – Full Stack Software Engineer',
                  date: 'May 2025 – Present',
                  desc: 'Cloud-native platform using NestJS for core product microservices and Python/FastAPI for AI, document extraction and Data Explorer workflows — including windowed Mongo query optimisation, compound index backfill, LLM observability and Angular microfrontends.',
                },
                {
                  company: 'Tricon Infotech',
                  role: 'Senior Software Engineer',
                  date: 'Aug 2021 – Apr 2025',
                  desc: 'Taylor & Francis: full stack features with Angular, TypeScript and Node.js; Python backend work alongside enterprise services; AWS/Terraform migration; ~90% hosting cost reduction via S3 + CloudFront; SonarCloud and New Relic.',
                },
              ].map((e) => (
                <article className="panel" key={e.company}>
                  <p className="eyebrow">{e.date}</p>
                  <h3 className="text-2xl font-bold mt-2">{e.company}</h3>
                  <p className="accent mt-1">{e.role}</p>
                  <p className="muted mt-3">{e.desc}</p>
                </article>
              ))}
            </div>
          </section>

          <section id="skills" className="section">
            <p className="eyebrow">03 / Toolkit</p>
            <h2 className="text-4xl font-bold mt-2 mb-6">Technical expertise</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {skills.map(([group, ...items]) => (
                <div className="panel" key={group}>
                  <h3 className="text-xl font-bold mb-4">{group}</h3>
                  <div className="flex flex-wrap gap-2">
                    {items.map((s) => (
                      <span key={s} className="pill">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="section grid md:grid-cols-2 gap-4">
            <div className="panel">
              <p className="eyebrow">04 / Education</p>
              <h3 className="text-2xl font-bold mt-3">Vasavi College of Engineering</h3>
              <p className="muted mt-3">B.E. Electronics & Communication Engineering · 2021 · CGPA 8.11</p>
            </div>
            <div className="panel">
              <p className="eyebrow">05 / Engineering practice</p>
              <h3 className="text-2xl font-bold mt-3">Architecture & AI projects</h3>
              <p className="muted mt-3">
                Hands-on LLD/HLD designs, RAG experiments and agent workflow studies, presented separately from
                production work.
              </p>
            </div>
          </section>

          <section id="certifications" className="section">
            <p className="eyebrow">AWS credentials</p>
            <h2 className="text-4xl font-bold mt-2 mb-6">Professional certifications</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {['AWS Certified Cloud Practitioner', 'AWS Certified Solutions Architect – Associate'].map((name) => (
                <article className="panel" key={name}>
                  <p className="eyebrow">Amazon Web Services</p>
                  <h3 className="text-xl font-bold mt-3">{name}</h3>
                </article>
              ))}
            </div>
          </section>

          <section id="contact" className="section">
            <div className="panel">
              <p className="eyebrow">06 / Connect</p>
              <h2 className="text-4xl font-bold mt-3">Let&apos;s build something reliable.</h2>
              <p className="muted mt-3">
                Open to discussing senior full-stack, backend and cloud engineering opportunities.
              </p>
              <div className="flex flex-wrap gap-3 mt-5">
                <a className="btn primary" href={profile.linkedin} target="_blank" rel="noreferrer">
                  Connect on LinkedIn ↗
                </a>
                {profile.github && (
                  <a className="btn" href={profile.github}>
                    GitHub
                  </a>
                )}
                {profile.email && (
                  <a className="btn" href={'mailto:' + profile.email}>
                    Email
                  </a>
                )}
              </div>
            </div>
          </section>

          <footer className="muted text-sm py-8 border-t" style={{ borderColor: 'var(--line)' }}>
            © {new Date().getFullYear()} {profile.shortName} · Built with Next.js
          </footer>
        </div>
      </main>
    </>
  );
}
