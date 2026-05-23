/* eslint-disable @next/next/no-img-element */
"use client";

import {
  ArrowLeft,
  BadgeDollarSign,
  Brain,
  Check,
  CheckCircle,
  CheckCircle2,
  Code,
  ComputerIcon,
  Database,
  Factory,
  FactoryIcon,
  FileText,
  FileWarning,
  Link,
  Mail,
  Presentation,
  Rocket,
  Rss,
  ShieldUser,
  Smartphone,
  Verified,
  X,
} from "lucide-react";
import React, { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    // Smooth reveal on scroll for sections
    const observerOptions = {
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove("opacity-0");
          entry.target.classList.add("fade-in");
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const sections = document.querySelectorAll("section");
    sections.forEach((section) => {
      section.classList.add("opacity-0");
      observer.observe(section);
    });

    // Parallax-ish blob movement
    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX / window.innerWidth;
      const y = e.clientY / window.innerHeight;

      const blob1 = document.querySelector(".blob-1") as HTMLElement | null;
      const blob2 = document.querySelector(".blob-2") as HTMLElement | null;

      if (blob1) blob1.style.transform = `translate(${x * 50}px, ${y * 50}px)`;
      if (blob2)
        blob2.style.transform = `translate(${-x * 30}px, ${-y * 30}px)`;
    };

    document.addEventListener("mousemove", handleMouseMove);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      sections.forEach((section) => {
        observer.unobserve(section);
      });
    };
  }, []);

  return (
    <div className="bg-background text-on-background font-body-md selection:bg-primary-fixed selection:text-on-primary-fixed overflow-x-hidden relative min-h-screen">
      {/* Background Atmosphere Blobs */}
      <div className="bg-atmosphere">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 flex justify-between items-center px-gutter py-4 w-full max-w-container-max-width mx-auto bg-surface/80 glass-nav border-b border-surface-container-low transition-all duration-300">
        <div className="font-headline-md text-headline-md font-bold text-primary">
          Helixaa Academy
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a
            className="font-label-md text-label-md text-primary border-b-2 border-primary pb-1"
            href="#"
          >
            About
          </a>
          <a
            className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
            href="#"
          >
            Programme
          </a>
          <a
            className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
            href="#"
          >
            Certifications
          </a>
          <a
            className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
            href="#"
          >
            Verify
          </a>
        </div>
        <button className="bg-primary-container text-on-primary-container font-label-md text-label-md px-6 py-2.5 rounded-lg hover:opacity-90 active:scale-95 transition-all duration-300 shadow-sm">
          Apply Now
        </button>
      </nav>

      {/* Hero Section */}
      <section className="relative px-gutter py-section-padding w-full max-w-container-max-width mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
        <div className="fade-in">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-md text-label-md mb-6">
            Enrolling for 2024 Batch
          </span>
          <h1 className="font-display-lg text-display-lg mb-6 leading-tight">
            Become a world-class{" "}
            <span className="wavy-underline">engineer.</span>
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-10 max-w-xl">
            Bridge the gap between education and industry. Helixaa Academy
            provides intensive training and guaranteed internships for the next
            generation of tech talent.
          </p>
          <div className="flex flex-wrap gap-4 items-center">
            <button className="pulse-ring bg-primary text-on-primary font-label-md text-label-md px-8 py-4 rounded-lg flex items-center gap-2 hover:translate-y-[-2px] ">
              View Programmes{" "}
              <ArrowLeft className="transform rotate-180" size={20} />
            </button>
            <div className="flex -space-x-3">
              <div className="w-10 h-10 rounded-full border-2 border-surface bg-slate-200 overflow-hidden">
                <img
                  className="w-full h-full object-cover"
                  alt="diverse male student"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDX6dC5bI65VJtxDDlwP5Tx2139DjwcjtY1Yxkm3BFZeHnMoffY5zWwT7pbx6HFaMd7kuU5vjh3kePeR5V7AlRmQ3Ae4iX0EL4SzO46moXrixSz0dNuX_WZalXdihQki5-xeRkuxm5VW3BATj7sEYL_05H1Uf1z3H6fxXpqFN06NusevhDhLT3hSWL2tOjv3njR5_uWeh7-fQk2xfF7hE3XlwfRz8024iojuiQtPaSDAh28bRMASwYhqvmn1RzuqAF1UFrjK4TSqFw"
                />
              </div>
              <div className="w-10 h-10 rounded-full border-2 border-surface bg-slate-200 overflow-hidden">
                <img
                  className="w-full h-full object-cover"
                  alt="young female professional"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDe6ROu0QqGUEiAJDz6WN1w6qwmuha-W4VU4o9EuojeJkmQoe9yrPmvaVRu48ZsP2ktucnRQ1NR0013fKyHqQJrGWzYxBlOtE07-haV4Li9sLauOE8KmzL1slhYlKX6vHevLPLVrNxbfV583rZ-CMP6Q7dxphDLEa-66cfP49zuUgTJvzMeWmHgXqJutJOXnfRaMOmQBJvppH7bVZtiYLpIJDdiC1WruxdKY0JJrRJQS4s6nsN8xKNd76GzKlDVIhFE3OMTG2HjOyc"
                />
              </div>
              <div className="w-10 h-10 rounded-full border-2 border-surface bg-slate-200 overflow-hidden">
                <img
                  className="w-full h-full object-cover"
                  alt="focused young man"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDkKk92-0DPLZV60eF_FGxNNt1d-M__mDWaBuAT_K-GTejFqhgdKiDfDwWpLWQKf3rDTmVgHH3W3Du4gP1l37SKPRfJ2SEinCldQIZWbJk31cL1n7QWpKSliSywNX2ceXeEWmWhRKgEZgwQxqD1F3JtG3cqpSOLoyCUVn9CqvgRc_qBwRXWwsniRu386q9xferHcdi7OJbzjRsh5UwtrLbK9JfEfW7UDz99jlMmhVDPUYnkKF1NFvEabJXMBwHNuhN9kv7Jh6T0vco"
                />
              </div>
              <div className="w-10 h-10 rounded-full border-2 border-surface bg-slate-200 flex items-center justify-center bg-surface-container-highest text-label-md font-bold">
                +2k
              </div>
            </div>
            <span className="font-label-md text-on-surface-variant ml-2">
              Joined Helixaa
            </span>
          </div>
          <div className="mt-16 grid grid-cols-3 gap-6">
            <div className="flex flex-col">
              <span className="font-headline-md text-primary">12 Weeks</span>
              <span className="font-label-md text-on-surface-variant">
                Intensive Core
              </span>
            </div>
            <div className="flex flex-col border-l border-outline-variant pl-6">
              <span className="font-headline-md text-primary">6 Months</span>
              <span className="font-label-md text-on-surface-variant">
                Paid Internship
              </span>
            </div>
            <div className="flex flex-col border-l border-outline-variant pl-6">
              <span className="font-headline-md text-primary">98%</span>
              <span className="font-label-md text-on-surface-variant">
                Job Placement
              </span>
            </div>
          </div>
        </div>
        <div className="relative fade-in reveal-delay-1">
          <div className="relative z-10 rounded-2xl overflow-hidden soft-shadow bg-surface-container-low aspect-[4/3]">
            <img
              className="w-full h-full object-cover"
              alt="Helixaa Intern working"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAGtTRKXS_1J1cceMwO9Dsqni23haW96yt3_9qfTj4JC8bX8hb2bYkoiJnaiIgtrnGBS3OBSqOZJrv-iDVzPDWBP--rBG00hP0Mw4NXuz9AlU0UT12iVE9bavxO7nC393eOUbrB78eEgMP2DPnjkv_c1Qxin-Is2Cmvpr2YUR7Oxp53ak3vRFFea46o0tL50ZmNhgH5G3tegTvE8KgijgufiPmBV_sWiLz6W9L8G-1Hp7AsnDS8ia-5VNwLEDezm5TAsGyGEtPtyvY"
            />
            {/* Floating Badge */}
            <div className="absolute top-6 left-6 bg-surface/90 backdrop-blur-md p-4 rounded-xl soft-shadow border border-white/50 flex items-center gap-3 animate-bounce shadow-xl">
              <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
                <Verified className="text-on-secondary" size={20} />
              </div>
              <div>
                <div className="font-label-md text-label-md text-on-surface">
                  Helixaa Intern
                </div>
                <div className="text-[10px] text-secondary font-bold uppercase tracking-wider">
                  Placement Ready
                </div>
              </div>
            </div>
            {/* Floating Pill */}
            <div className="absolute bottom-10 right-[-20px] bg-primary p-4 rounded-xl soft-shadow flex flex-col items-center justify-center min-w-[120px] text-on-primary">
              <span className="font-headline-md leading-none">100+</span>
              <span className="font-label-md text-[12px] opacity-80">
                Partner Firms
              </span>
            </div>
          </div>
          {/* Atmospheric Glow */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/10 blur-[60px] rounded-full -z-10"></div>
        </div>
      </section>

      {/* Logo Marquee */}
      <section className="py-12 bg-surface">
        <p className="text-center font-label-md text-on-surface-variant mb-10 opacity-60">
          GRADUATES NOW HIRED BY INDUSTRY LEADERS
        </p>
        <div className="marquee-container overflow-hidden whitespace-nowrap relative">
          <div className="flex gap-20 items-center animate-marquee">
            {/* Logos */}
            <div className="text-3xl font-bold text-outline grayscale opacity-50 flex items-center gap-2">
              <span className="material-symbols-outlined">auto_awesome</span>{" "}
              Helixaa Labs
            </div>
            <div className="text-3xl font-bold text-outline grayscale opacity-50 flex items-center gap-2">
              <span className="material-symbols-outlined">rocket_launch</span>{" "}
              StarSystem
            </div>
            <div className="text-3xl font-bold text-outline grayscale opacity-50 flex items-center gap-2">
              <span className="material-symbols-outlined">token</span>{" "}
              BlockChainX
            </div>
            <div className="text-3xl font-bold text-outline grayscale opacity-50 flex items-center gap-2">
              <span className="material-symbols-outlined">data_object</span>{" "}
              DataMind
            </div>
            <div className="text-3xl font-bold text-outline grayscale opacity-50 flex items-center gap-2">
              <span className="material-symbols-outlined">terminal</span>{" "}
              CodeStream
            </div>
            {/* Duplicate for infinite effect */}
            <div className="text-3xl font-bold text-outline grayscale opacity-50 flex items-center gap-2">
              <span className="material-symbols-outlined">auto_awesome</span>{" "}
              Helixaa Labs
            </div>
            <div className="text-3xl font-bold text-outline grayscale opacity-50 flex items-center gap-2">
              <span className="material-symbols-outlined">rocket_launch</span>{" "}
              StarSystem
            </div>
            <div className="text-3xl font-bold text-outline grayscale opacity-50 flex items-center gap-2">
              <span className="material-symbols-outlined">token</span>{" "}
              BlockChainX
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="bg-primary py-16">
        <div className="max-w-container-max-width mx-auto px-gutter grid grid-cols-1 md:grid-cols-3 gap-12 text-center items-center">
          <div className="text-on-primary">
            <div className="font-display-lg text-display-lg mb-2">$45k+</div>
            <div className="font-label-md opacity-80 uppercase tracking-widest">
              Avg Starting Salary
            </div>
          </div>
          <div className="text-on-primary border-y md:border-y-0 md:border-x border-on-primary/20 py-8 md:py-0">
            <div className="font-display-lg text-display-lg mb-2">500+</div>
            <div className="font-label-md opacity-80 uppercase tracking-widest">
              Hiring Partners
            </div>
          </div>
          <div className="text-on-primary">
            <div className="font-display-lg text-display-lg mb-2">0</div>
            <div className="font-label-md opacity-80 uppercase tracking-widest">
              Upfront Tuition Cost
            </div>
          </div>
        </div>
      </section>

      {/* Problem Cards */}
      <section className="px-gutter py-section-padding w-full max-w-container-max-width mx-auto">
        <div className="text-center mb-16 fade-in">
          <h2 className="font-headline-lg text-headline-lg mb-4 text-on-surface">
            The Education Gap
          </h2>
          <p className="font-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Standard degrees often miss the practical skills industry demands.
            We focus on what matters.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
          <div className="md:col-span-3 bg-surface-container-lowest p-8 rounded-2xl soft-shadow border-l-4 border-primary hover:translate-y-[-4px] transition-transform flex flex-col gap-4">
            <Brain className="text-primary h-12 w-12" />
            <h3 className="font-headline-md">Theoretical Burnout</h3>
            <p className="text-on-surface-variant">
              Stop memorizing facts and start building systems that solve real
              problems.
            </p>
          </div>
          <div className="md:col-span-3 bg-surface-container-lowest p-8 rounded-2xl soft-shadow border-l-4 border-primary hover:translate-y-[-4px] transition-transform flex flex-col gap-4">
            <FactoryIcon className="text-primary h-12 w-12" />
            <h3 className="font-headline-md">Industry Mismatch</h3>
            <p className="text-on-surface-variant">
              Traditional curricula lag behind by 3-5 years. We update our stack
              monthly.
            </p>
          </div>
          <div className="md:col-span-2 bg-surface-container-lowest p-8 rounded-2xl soft-shadow border-l-4 border-primary hover:translate-y-[-4px] transition-transform flex flex-col gap-4">
            <h3 className="font-headline-md">High Risk</h3>
            <p className="text-on-surface-variant">
              Student debt with no guarantee. We succeed only if you get hired.
            </p>
          </div>
          <div className="md:col-span-2 bg-surface-container-lowest p-8 rounded-2xl soft-shadow border-l-4 border-primary hover:translate-y-[-4px] transition-transform flex flex-col gap-4">
            <h3 className="font-headline-md">Lack of Network</h3>
            <p className="text-on-surface-variant">
              Who you know matters. Our alumni are in top-tier tech companies
              globally.
            </p>
          </div>
          <div className="md:col-span-2 bg-surface-container-lowest p-8 rounded-2xl soft-shadow border-l-4 border-primary hover:translate-y-[-4px] transition-transform flex flex-col gap-4">
            <h3 className="font-headline-md">Soft Skill Void</h3>
            <p className="text-on-surface-variant">
              Code isn't enough. We teach communication, agile, and team
              leadership.
            </p>
          </div>
        </div>
      </section>

      {/* Programme Overview */}
      <section className="px-gutter py-section-padding bg-surface-container-low">
        <div className="max-w-container-max-width mx-auto">
          <div className="mb-12">
            <h2 className="font-headline-lg text-headline-lg text-on-surface mb-2">
              Our Learning Track
            </h2>
            <div className="h-1.5 w-24 bg-primary rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            <div className="bg-surface-container-lowest p-6 rounded-2xl soft-shadow group">
              <div className="text-primary-fixed-dim font-display-lg-mobile mb-4 group-hover:text-primary transition-colors">
                01
              </div>
              <h4 className="font-headline-md mb-2">Foundation</h4>
              <p className="text-on-surface-variant text-sm">
                Logic, CS fundamentals, and modern web architectures.
              </p>
            </div>
            <div className="bg-surface-container-lowest p-6 rounded-2xl soft-shadow group">
              <div className="text-primary-fixed-dim font-display-lg-mobile mb-4 group-hover:text-primary transition-colors">
                02
              </div>
              <h4 className="font-headline-md mb-2">Fullstack</h4>
              <p className="text-on-surface-variant text-sm">
                Advanced React, Next.js, and Distributed Databases.
              </p>
            </div>
            <div className="bg-surface-container-lowest p-6 rounded-2xl soft-shadow group">
              <div className="text-primary-fixed-dim font-display-lg-mobile mb-4 group-hover:text-primary transition-colors">
                03
              </div>
              <h4 className="font-headline-md mb-2">Specialization</h4>
              <p className="text-on-surface-variant text-sm">
                Cloud Infrastructure, AI Ops, or Mobile Systems.
              </p>
            </div>
            <div className="bg-surface-container-lowest p-6 rounded-2xl soft-shadow group">
              <div className="text-primary-fixed-dim font-display-lg-mobile mb-4 group-hover:text-primary transition-colors">
                04
              </div>
              <h4 className="font-headline-md mb-2">Certification</h4>
              <p className="text-on-surface-variant text-sm">
                Rigorous examination and portfolio peer-reviews.
              </p>
            </div>
            <div className="bg-gradient-to-br from-primary-container to-secondary p-8 rounded-2xl soft-shadow text-on-primary-container relative overflow-hidden group hover:scale-[1.02] transition-all">
              <div className="relative z-10">
                <span className="inline-block px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-md text-[10px] mb-6 uppercase tracking-wider">
                  Helixaa PLACEMENT
                </span>
                <div className="text-white/40 font-display-lg-mobile mb-4">
                  05
                </div>
                <h4 className="font-headline-lg-mobile mb-3">Internship</h4>
                <p className="text-on-primary-container/90">
                  6-month paid placement at a vetted partner company.
                </p>
              </div>
              <span className="material-symbols-outlined absolute -bottom-4 -right-4 text-9xl opacity-10 group-hover:rotate-12 transition-transform">
                work
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Why Helixaa */}
      <section className="px-gutter py-section-padding w-full max-w-container-max-width mx-auto">
        <h2 className="font-headline-lg text-headline-lg text-center mb-16">
          Why Global Talents Choose Us
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="relative group p-8 bg-surface rounded-2xl border border-outline-variant/30 overflow-hidden">
            <div className="absolute -bottom-10 -right-4 text-8xl font-black text-on-surface/5 group-hover:text-primary/10 transition-colors pointer-events-none">
              01
            </div>
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6">
              <ShieldUser className="text-primary" />
            </div>
            <h4 className="font-headline-md mb-4">Lead Mentors</h4>
            <p className="text-on-surface-variant">
              Learn directly from Senior Architects who have built systems at
              FAANG companies.
            </p>
          </div>
          <div className="relative group p-8 bg-surface rounded-2xl border border-outline-variant/30 overflow-hidden">
            <div className="absolute -bottom-10 -right-4 text-8xl font-black text-on-surface/5 group-hover:text-primary/10 transition-colors pointer-events-none">
              02
            </div>
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6">
              <BadgeDollarSign className="text-primary" />
            </div>
            <h4 className="font-headline-md mb-4">Income Share</h4>
            <p className="text-on-surface-variant">
              Don't pay a cent until you are earning above the threshold salary.
              We share the risk.
            </p>
          </div>
          <div className="relative group p-8 bg-surface rounded-2xl border border-outline-variant/30 overflow-hidden">
            <div className="absolute -bottom-10 -right-4 text-8xl font-black text-on-surface/5 group-hover:text-primary/10 transition-colors pointer-events-none">
              03
            </div>
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6">
              <ComputerIcon className="text-primary" />
            </div>
            <h4 className="font-headline-md mb-4">Direct Pipeline</h4>
            <p className="text-on-surface-variant">
              Our internship partners get first-pick of our graduates, ensuring
              a seamless job entry.
            </p>
          </div>
        </div>
      </section>

      {/* Internship Pathway Split */}
      <section className="px-gutter py-section-padding w-full max-w-container-max-width mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="order-2 lg:order-1">
          <h2 className="font-headline-lg text-headline-lg mb-6">
            The Pathway to Professional Excellence
          </h2>
          <p className="font-body-lg text-on-surface-variant mb-8">
            Our rigorous assessment ensures that every Helixaa graduate is not
            just a coder, but a professional ready to deliver value from day
            one.
          </p>
          <ul className="space-y-6">
            <li className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container">
                <CheckCircle className="text-secondary" />
              </div>
              <div>
                <h5 className="font-label-md text-label-md">
                  Phase 1: Skills Calibration
                </h5>
                <p className="text-on-surface-variant text-sm">
                  Initial 4-week bootcamp to level the playing field.
                </p>
              </div>
            </li>
            <li className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container">
                <CheckCircle className="text-secondary" />
              </div>
              <div>
                <h5 className="font-label-md text-label-md">
                  Phase 2: Project Immersion
                </h5>
                <p className="text-on-surface-variant text-sm">
                  Building a production-ready application in a team sprint.
                </p>
              </div>
            </li>
          </ul>
        </div>
        <div className="order-1 lg:order-2 flex justify-center">
          <div className="bg-surface p-10 rounded-3xl soft-shadow border border-outline-variant/30 w-full max-w-md relative">
            <div className="text-center mb-10">
              <div className="w-24 h-24 bg-primary-fixed-dim/30 rounded-full mx-auto flex items-center justify-center mb-4">
                <ShieldUser className="text-primary h-12 w-12" />
              </div>
              <div className="font-headline-md">QUALIFIED</div>
              <p className="text-on-surface-variant text-sm">
                Academy Graduate #892
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-lg bg-surface-container-low">
                <span className="font-label-md">Technical Assessment</span>
                <CheckCircle className="text-secondary" />
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-surface-container-low">
                <span className="font-label-md">Soft Skills Vetting</span>
                <CheckCircle className="text-secondary" />
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-surface-container-low">
                <span className="font-label-md">Security Clearance</span>
                <CheckCircle className="text-secondary" />
              </div>
            </div>
            <div className="mt-10 pt-10 border-t border-outline-variant/30 flex justify-between items-center">
              <div className="text-center">
                <div className="font-headline-md text-primary">A+</div>
                <div className="text-[10px] text-on-surface-variant uppercase">
                  Rating
                </div>
              </div>
              <div className="text-center">
                <div className="font-headline-md text-primary">1200h</div>
                <div className="text-[10px] text-on-surface-variant uppercase">
                  Coding
                </div>
              </div>
              <div className="text-center">
                <div className="font-headline-md text-primary">12</div>
                <div className="text-[10px] text-on-surface-variant uppercase">
                  Projects
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="px-gutter py-section-padding bg-surface">
        <div className="max-w-container-max-width mx-auto">
          <h2 className="font-headline-lg text-headline-lg text-center mb-16">
            Global Certifications
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-surface-container-lowest p-8 rounded-2xl soft-shadow border-t-4 border-primary text-center hover:translate-y-[-4px] transition-transform">
              <div className="w-20 h-20 bg-primary/10 rounded-[24%] mx-auto mb-6 flex items-center justify-center transform rotate-12 transition-transform">
                <Code className="text-primary h-12 w-12" />
              </div>
              <h4 className="font-headline-md mb-2">Frontend Specialist</h4>
              <p className="text-on-surface-variant mb-6 text-sm">
                React, Next.js, and Performance Architecture.
              </p>
              <button className="text-primary font-bold hover:underline">
                View Syllabus
              </button>
            </div>
            <div className="bg-surface-container-lowest p-8 rounded-2xl soft-shadow border-t-4 border-primary text-center hover:translate-y-[-4px] transition-transform">
              <div className="w-20 h-20 bg-primary/10 rounded-[24%] mx-auto mb-6 flex items-center justify-center transform -rotate-6">
                <Database className="text-primary h-12 w-12" />
              </div>
              <h4 className="font-headline-md mb-2">Backend Architect</h4>
              <p className="text-on-surface-variant mb-6 text-sm">
                Microservices, Node.js, and Cloud Infrastructure.
              </p>
              <button className="text-primary font-bold hover:underline">
                View Syllabus
              </button>
            </div>
            <div className="bg-surface-container-lowest p-8 rounded-2xl soft-shadow border-t-4 border-tertiary-fixed text-center opacity-60 relative overflow-hidden">
              <div className="absolute top-4 -right-8 bg-tertiary text-on-tertiary text-[10px] font-bold px-10 py-1 rotate-45 z-10">
                COMING SOON
              </div>
              <div className="w-20 h-20 bg-tertiary-fixed/30 rounded-[24%] mx-auto mb-6 flex items-center justify-center">
                <Smartphone className="text-tertiary h-12 w-12" />
              </div>
              <h4 className="font-headline-md mb-2">Android Developer</h4>
              <p className="text-on-surface-variant mb-6 text-sm">
                Kotlin, Jetpack Compose, and Mobile Security.
              </p>
              <button className="text-on-surface-variant font-bold cursor-not-allowed">
                Waitlist Open
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Who It's For */}
      <section className="px-gutter py-section-padding w-full max-w-container-max-width mx-auto">
        <div className="bg-surface-container rounded-3xl overflow-hidden soft-shadow grid grid-cols-1 md:grid-cols-2">
          <div className="p-12 md:border-r border-outline-variant/30">
            <div className="flex items-center gap-3 mb-8">
              <span className="w-4 h-4 rounded-full bg-secondary"></span>
              <h3 className="font-headline-md text-secondary">
                Ideal Candidate
              </h3>
            </div>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <Check className="text-secondary" />
                <p className="text-on-surface-variant">
                  Self-taught coders looking for professional structure and
                  industry entry.
                </p>
              </li>
              <li className="flex items-start gap-4">
                <Check className="text-secondary" />

                <p className="text-on-surface-variant">
                  STEM graduates who want to pivot into high-growth software
                  roles.
                </p>
              </li>
              <li className="flex items-start gap-4">
                <Check className="text-secondary" />
                <p className="text-on-surface-variant">
                  Relentless problem solvers with high grit and learning
                  velocity.
                </p>
              </li>
            </ul>
          </div>
          <div className="p-12 bg-surface-container-low">
            <div className="flex items-center gap-3 mb-8">
              <span className="w-4 h-4 rounded-full bg-outline"></span>
              <h3 className="font-headline-md text-on-surface-variant">
                Not For You If...
              </h3>
            </div>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 opacity-70">
                <X className="text-outline" />
                <p className="text-on-surface-variant">
                  You are looking for a passive lecture-style environment.
                </p>
              </li>
              <li className="flex items-start gap-4 opacity-70">
                <X className="text-outline" />
                <p className="text-on-surface-variant">
                  You expect a job without doing the grueling project work.
                </p>
              </li>
              <li className="flex items-start gap-4 opacity-70">
                <X className="text-outline" />
                <p className="text-on-surface-variant">
                  You aren't ready to commit 40+ hours a week for 6 months.
                </p>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* How to Apply */}
      <section className="px-gutter py-section-padding w-full max-w-container-max-width mx-auto">
        <h2 className="font-headline-lg text-headline-lg text-center mb-20">
          Your Journey Starts Here
        </h2>
        <div className="relative">
          {/* Connector Line */}
          <div className="hidden md:block absolute top-10 left-0 w-full h-0.5 bg-outline-variant/30 -z-10"></div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            <div className="text-center group">
              <div className="w-20 h-20 bg-surface-container-lowest rounded-full mx-auto flex items-center justify-center soft-shadow border-4 border-background mb-6 group-hover:border-primary transition-all">
                <FileText className="text-primary h-10 w-10" />
              </div>
              <h5 className="font-label-md mb-2">1. Application</h5>
              <p className="text-[12px] text-on-surface-variant">
                5-minute online form
              </p>
            </div>
            <div className="text-center group">
              <div className="w-20 h-20 bg-surface-container-lowest rounded-full mx-auto flex items-center justify-center soft-shadow border-4 border-background mb-6 group-hover:border-primary transition-all">
                <Brain className="text-primary h-10 w-10" />
              </div>
              <h5 className="font-label-md mb-2">2. Assessment</h5>
              <p className="text-[12px] text-on-surface-variant">
                Logic & Coding Basics
              </p>
            </div>
            <div className="text-center group">
              <div className="w-20 h-20 bg-surface-container-lowest rounded-full mx-auto flex items-center justify-center soft-shadow border-4 border-background mb-6 group-hover:border-primary transition-all">
                <Presentation className="text-primary h-10 w-10" />
              </div>
              <h5 className="font-label-md mb-2">3. Interview</h5>
              <p className="text-[12px] text-on-surface-variant">
                Cultural & Tech Fit
              </p>
            </div>
            <div className="text-center group">
              <div className="w-20 h-20 bg-surface-container-lowest rounded-full mx-auto flex items-center justify-center soft-shadow border-4 border-background mb-6 group-hover:border-primary transition-all">
                <Mail className="text-primary h-10 w-10" />
              </div>
              <h5 className="font-label-md mb-2">4. Admission</h5>
              <p className="text-[12px] text-on-surface-variant">
                Secure your spot
              </p>
            </div>
            <div className="text-center group">
              <div className="w-20 h-20 bg-primary-container rounded-full mx-auto flex items-center justify-center soft-shadow border-4 border-background mb-6 group-hover:scale-110 transition-all">
                <Rocket className="text-on-primary-container h-10 w-10" />
              </div>
              <h5 className="font-label-md mb-2">5. Liftoff</h5>
              <p className="text-[12px] text-on-surface-variant">
                Bootcamp begins
              </p>
            </div>
          </div>
        </div>
        <div className="mt-24 text-center">
          <button className="bg-gradient-to-r from-primary to-primary-container text-on-primary px-12 py-6 rounded-2xl font-headline-md soft-shadow hover:translate-y-[-4px] transition-all group">
            Apply for the Summer Batch{" "}
          </button>
          <p className="mt-6 text-on-surface-variant text-sm font-label-md">
            Next deadline: June 10th, 2026
          </p>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="px-gutter py-section-padding bg-surface-container-low/50 overflow-x-auto">
        <div className="max-w-container-max-width mx-auto">
          <h2 className="font-headline-lg text-headline-lg text-center mb-16">
            How We Compare
          </h2>
          <table className="w-full min-w-[800px] border-collapse">
            <thead>
              <tr>
                <th className="p-6 text-left font-headline-md text-on-surface">
                  Feature
                </th>
                <th className="p-6 text-center font-headline-md text-on-surface-variant">
                  University CS
                </th>
                <th className="p-6 text-center font-headline-md bg-primary-fixed/50 rounded-t-2xl">
                  Helixaa Academy
                </th>
                <th className="p-6 text-center font-headline-md text-on-surface-variant">
                  General Bootcamp
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/30">
              <tr>
                <td className="p-6 font-label-md">Duration</td>
                <td className="p-6 text-center text-on-surface-variant">
                  3-4 Years
                </td>
                <td className="p-6 text-center font-bold text-primary bg-primary-fixed/50">
                  9 Months Total
                </td>
                <td className="p-6 text-center text-on-surface-variant">
                  3 Months
                </td>
              </tr>
              <tr>
                <td className="p-6 font-label-md">Upfront Tuition</td>
                <td className="p-6 text-center text-on-surface-variant">
                  $40,000+
                </td>
                <td className="p-6 text-center font-bold text-primary bg-primary-fixed/50">
                  $0 Initial
                </td>
                <td className="p-6 text-center text-on-surface-variant">
                  $15,000
                </td>
              </tr>
              <tr>
                <td className="p-6 font-label-md">Guaranteed Internship</td>
                <td className="p-6 text-center text-on-surface-variant">
                  <X className=" text-error inline-block" />
                </td>
                <td className="p-6 text-center font-bold text-primary bg-primary-fixed/50">
                  <Check className=" inline-block" />
                </td>
                <td className="p-6 text-center text-on-surface-variant">
                  Varies
                </td>
              </tr>
              <tr>
                <td className="p-6 font-label-md">Industry Mentors</td>
                <td className="p-6 text-center text-on-surface-variant">
                  Academia only
                </td>
                <td className=" text-center font-bold text-primary bg-primary-fixed/50">
                  <Check className=" inline-block" />
                </td>
                <td className="p-6 text-center  text-on-surface-variant">
                  <Check className=" inline-block" />
                </td>
              </tr>
              <tr>
                <td className="p-6 font-label-md rounded-bl-2xl">
                  Placement Rate
                </td>
                <td className="p-6 text-center text-on-surface-variant">65%</td>
                <td className="p-6 text-center font-bold text-primary bg-primary-fixed/50 rounded-br-2xl">
                  98%
                </td>
                <td className="p-6 text-center text-on-surface-variant">72%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Workshop CTA */}
      <section className="px-gutter py-section-padding w-full max-w-container-max-width mx-auto">
        <div className="bg-gradient-to-r from-on-primary-fixed to-primary-container rounded-[2rem] p-12 md:p-20 text-on-primary flex flex-col md:flex-row items-center gap-12 relative overflow-hidden">
          <div className="flex-1 relative z-10">
            <h2 className="font-display-lg text-display-lg mb-6">
              Not ready to apply? Try a Free Workshop.
            </h2>
            <p className="font-body-lg text-lg opacity-80 mb-10">
              Get a taste of our curriculum with a 2-hour live session on
              "Building Distributed React Apps".
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-surface text-on-surface font-label-md px-8 py-4 rounded-xl hover:bg-surface-dim transition-colors">
                Register for Free
              </button>
              <button className="border border-white/30 text-white font-label-md px-8 py-4 rounded-xl hover:bg-white/10 transition-colors">
                See Past Events
              </button>
            </div>
          </div>
          <div className="w-full md:w-1/3 relative z-10">
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-3 h-3 rounded-full bg-error animate-pulse"></div>
                <span className="text-sm font-label-md">LIVE SESSION</span>
              </div>
              <div className="font-headline-md mb-2">
                Next Workshop: Saturday
              </div>
              <div className="flex items-center gap-2 text-sm opacity-80 mb-4">
                <span className="material-symbols-outlined text-sm">
                  schedule
                </span>{" "}
                14:00 GMT+1
              </div>
              <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full border border-white/20 bg-slate-400"></div>
                <div className="w-8 h-8 rounded-full border border-white/20 bg-slate-500"></div>
                <div className="w-8 h-8 rounded-full border border-white/20 bg-slate-600"></div>
                <div className="w-12 h-8 rounded-full bg-primary/40 flex items-center justify-center text-[10px]">
                  +450
                </div>
              </div>
            </div>
          </div>
          {/* Decorative circle */}
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#111827] text-white py-section-padding px-gutter">
        <div className="max-w-container-max-width mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
            <div className="font-headline-md text-headline-md font-bold mb-6">
              Helixaa Academy
            </div>
            <p className="text-surface-variant text-sm mb-8 leading-relaxed">
              The premier engineering academy for high-velocity software
              careers. Bridging the gap between theory and industry.
            </p>
            <div className="flex gap-4">
              <a
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors"
                href="#"
              >
                <Link className="h-4 w-4" />
              </a>
              <a
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors"
                href="#"
              >
                <Rss className="h-4 w-4" />
              </a>
            </div>
          </div>
          <div>
            <h6 className="font-label-md mb-6 uppercase tracking-widest text-xs opacity-50">
              Academy
            </h6>
            <ul className="space-y-4 text-surface-variant text-sm">
              <li>
                <a className="hover:text-primary transition-colors" href="#">
                  About Helixaa
                </a>
              </li>
              <li>
                <a className="hover:text-primary transition-colors" href="#">
                  Our Programme
                </a>
              </li>
              <li>
                <a className="hover:text-primary transition-colors" href="#">
                  Industry Partners
                </a>
              </li>
              <li>
                <a className="hover:text-primary transition-colors" href="#">
                  Alumni Network
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h6 className="font-label-md mb-6 uppercase tracking-widest text-xs opacity-50">
              Legal
            </h6>
            <ul className="space-y-4 text-surface-variant text-sm">
              <li>
                <a className="hover:text-primary transition-colors" href="#">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a className="hover:text-primary transition-colors" href="#">
                  Terms of Service
                </a>
              </li>
              <li>
                <a className="hover:text-primary transition-colors" href="#">
                  Certification Verification
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h6 className="font-label-md mb-6 uppercase tracking-widest text-xs opacity-50">
              Contact
            </h6>
            <ul className="space-y-4 text-surface-variant text-sm">
              <li>Email: academy@Helixaa.com</li>
              <li>Support: support@Helixaa.com</li>
              <li>Location: Global Remote</li>
            </ul>
          </div>
        </div>
        <div className="max-w-container-max-width mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-surface-variant text-xs font-label-md">
          <div>© 2026 Helixaa Academy. All rights reserved.</div>
          <div className="flex gap-8">
            <a href="#">LinkedIn</a>
            <a href="#">X (Twitter)</a>
            <a href="#">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
