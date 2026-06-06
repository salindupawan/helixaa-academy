/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight, Quote, Star } from "lucide-react";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroTitleRef = useRef<HTMLHeadingElement>(null);
  const heroBadgeRef = useRef<HTMLDivElement>(null);
  const rotatingBadgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Register ScrollTrigger inside client browser
    if (typeof window !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);
    }

    const ctx = gsap.context(() => {
      // 1. Hero Reveal Animation
      const titleLines =
        heroTitleRef.current?.querySelectorAll(".hero-title-line");
      if (titleLines && titleLines.length > 0) {
        gsap.fromTo(
          titleLines,
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.2,
            stagger: 0.2,
            ease: "power4.out",
          },
        );
      }

      if (heroBadgeRef.current) {
        gsap.fromTo(
          heroBadgeRef.current,
          { scale: 0.8, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 1,
            delay: 0.6,
            ease: "back.out(1.7)",
          },
        );
      }

      if (rotatingBadgeRef.current) {
        gsap.fromTo(
          rotatingBadgeRef.current,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 1.2,
            delay: 0.8,
            ease: "back.out(1.5)",
          },
        );
      }

      // 2. Scroll-triggered reveal for sections with vertical side rails
      const sections = containerRef.current?.querySelectorAll(
        "section.reveal-section",
      );
      sections?.forEach((section) => {
        const sideRail = section.querySelector(".side-rail");
        const content = section.querySelector(".section-content");

        gsap.fromTo(
          section,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.4,
            scrollTrigger: {
              trigger: section,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          },
        );

        if (sideRail) {
          gsap.fromTo(
            sideRail,
            { scaleY: 0, transformOrigin: "top" },
            {
              scaleY: 1,
              duration: 1.2,
              ease: "power3.out",
              scrollTrigger: {
                trigger: section,
                start: "top 80%",
                toggleActions: "play none none none",
              },
            },
          );
        }

        if (content) {
          gsap.fromTo(
            content,
            { y: 60, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: section,
                start: "top 80%",
                toggleActions: "play none none none",
              },
            },
          );
        }
      });

      // 3. Stats Count Up Animation in About Section
      const statsList = [
        { id: "stat-projects", target: 30, suffix: "" },
        { id: "stat-members", target: 8, suffix: "" },
        { id: "stat-experience", target: 2, suffix: "" },
        { id: "stat-clients", target: 5, suffix: "K" }, // Animates to 5, format as +5K
      ];

      statsList.forEach((stat) => {
        const element = document.getElementById(stat.id);
        if (element) {
          const obj = { value: 0 };
          gsap.to(obj, {
            value: stat.target,
            duration: 2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: element,
              start: "top 90%",
              toggleActions: "play none none none",
            },
            onUpdate: () => {
              element.innerHTML = `+${Math.floor(obj.value)}${stat.suffix}`;
            },
          });
        }
      });

      // 4. Parallax scroll effect for Giant Background text in Footer
      const footerText = document.querySelector(".giant-footer-text");
      if (footerText) {
        gsap.to(footerText, {
          x: "-15%",
          scrollTrigger: {
            trigger: "footer",
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      }
    }, containerRef);

    return () => ctx.revert(); // Cleanup GSAP Context on component unmount
  }, []);

  return (
    <div
      ref={containerRef}
      className="bg-background text-on-surface font-body-md overflow-x-hidden relative min-h-screen"
    >
      {/* Background Atmosphere Blobs */}
      <div className="bg-atmosphere">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      {/* Top Navigation */}
      <header className="sticky top-0 z-50 flex justify-between items-center px-gutter py-4 w-full max-w-container-max-width mx-auto glass-nav border-b border-white/5">
        <div className="font-headline-md text-headline-md font-bold text-primary tracking-tight">
          Helixa Academy
        </div>
        <nav className="hidden md:flex gap-8 items-center bg-white/5 px-6 py-2 rounded-full border border-white/10">
          <a
            className="font-label-md text-label-md text-primary border-b-2 border-primary pb-1"
            href="#"
          >
            Courses
          </a>
          <a
            className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
            href="#"
          >
            Curriculum
          </a>
          <a
            className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
            href="#"
          >
            Admissions
          </a>
          <a
            className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
            href="#"
          >
            Research
          </a>
          <a
            className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
            href="#"
          >
            Faculty
          </a>
        </nav>
        <button className="bg-primary text-on-primary px-6 py-2.5 rounded-full font-label-md text-label-md hover:scale-95 transition-transform duration-300 shadow-lg shadow-primary/20">
          Get Started
        </button>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
          <div className="absolute inset-0 z-0 opacity-40">
            <img
              className="w-full h-full object-cover grayscale"
              alt="Futuristic engineering artwork"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAffNAwlOXsCMd7gjj--GqfKAjioPMBTV0degbDGyZ3hxA_P_-aI5iBIaFwz6M5eOUpmnWizoU0rnyq5FsFbV-TvOd_csyIzMIymJU83owlxErqxRQ1eCiEVhV_TJ3UddV2kFwuK5VlIhfb_Noi5H78A7PEGC0G-F4EmeSlo70t9AhkUlteHN9O23SZTwIWE6A-q7HYLM37owuDgEARVHbcz3h8iLtn4nLKeKwaLG6zAAXa3kW-5WMUlg33KOTTjF_VQb1qygpyqOE"
            />
          </div>
          <div className="container-max-width mx-auto px-gutter relative z-10 flex flex-col items-start w-full">
            <div
              ref={heroBadgeRef}
              className="flex items-center gap-2 mb-8 bg-white/10 backdrop-blur px-4 py-2 rounded-full border border-white/10 opacity-0"
            >
              <div className="flex text-yellow-400 ">
                <Star className="fill-yellow-400" />
                <Star className="fill-yellow-400" />
                <Star className="fill-yellow-400" />
                <Star className="fill-yellow-400" />
                <Star className="fill-yellow-400" />
              </div>
              <span className="text-label-md font-label-md">
                5.0 | 50 Reviews
              </span>
            </div>

            <h1
              ref={heroTitleRef}
              className="font-display-lg text-display-lg-mobile md:text-display-lg uppercase max-w-4xl leading-none tracking-tighter mb-12 flex flex-col overflow-hidden"
            >
              <span className="hero-title-line inline-block opacity-0">
                We Make
              </span>
              <span className="hero-title-line inline-block text-primary opacity-0">
                Amazing
              </span>
              <span className="hero-title-line inline-block opacity-0">
                Development
              </span>
            </h1>

            <div
              ref={rotatingBadgeRef}
              className="absolute right-gutter bottom-24 flex flex-col items-center gap-4 opacity-0"
            >
              <div className="relative w-24 h-24 flex items-center justify-center bg-white/5 backdrop-blur-md rounded-full border border-white/10">
                <svg
                  className="rotating-text-circle w-[120%] h-[120%] absolute"
                  viewBox="0 0 100 100"
                >
                  <defs>
                    <path
                      d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                      id="textCircle"
                    ></path>
                  </defs>
                  <text className="fill-white/40 text-[9.5px] font-bold">
                    <textPath xlinkHref="#textCircle">
                      BUSINESS DEVELOPMENT • STRATEGY •{" "}
                    </textPath>
                  </text>
                </svg>
                <ArrowDown className="text-white/60 animate-bounce h-10 w-7" />
              </div>
            </div>
          </div>
        </section>

        {/* Marquee Text */}
        <div className="py-12 border-y border-white/10 bg-surface-container overflow-hidden">
          <div className="marquee-text font-display-lg text-primary/10 text-8xl uppercase font-bold px-4">
            Harness the power of cutting edge engineering • Innovation meets
            precision • Scaling your future •&nbsp; Harness the power of cutting
            edge engineering • Innovation meets precision • Scaling your future
            •&nbsp;
          </div>
        </div>

        {/* Services Section */}
        <section className="reveal-section flex relative border-b border-white/5">
          <div className="side-rail w-16 bg-primary text-on-primary flex items-center justify-center transition-transform scale-y-0">
            <span className="side-label whitespace-nowrap">Our Services</span>
          </div>
          <div className="section-content flex-1 py-section-padding px-gutter bg-background opacity-0">
            <div className="max-w-container-max-width mx-auto">
              <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 mb-20">
                <h2 className="font-headline-lg text-headline-lg max-w-xl">
                  For you, We offer several services.
                </h2>
                <div className="max-w-xs lg:text-right">
                  <p className="font-body-md text-body-md text-on-surface-variant mb-4">
                    Explore a suite of tailored solutions designed to drive your
                    business forward.
                  </p>
                  <button className="bg-white text-black px-6 py-2.5 rounded-full font-label-md text-label-md hover:bg-primary hover:text-white transition-all duration-300">
                    Explore More Services
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Web Development Card */}
                <div className="group relative bg-surface-container-high rounded-3xl p-8 overflow-hidden transition-all duration-500 hover:-translate-y-2 border border-white/5 hover:border-primary/20">
                  <div className="absolute -right-10 -bottom-10 opacity-10 group-hover:opacity-25 group-hover:scale-115 transition-all duration-500">
                    <img
                      className="w-64 h-64 rounded-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                      alt="Coding project workspace"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCivlLbEZlYp7Ju2ZWri-jJ0PiRYXRrg35eDYB_FP5e1FlLf9OPGKmsrl-QhEjEnO9WOs0mI4A8qDdPOt6Qo-RJHlJvmIQNvQ_028J0oL0J7ONrafiR6iKpmH8YzokR9blWs1jjUuXGdxJKqtyL_vxRMPpIrPRWyJVelIf0UGiCJLfcVMXSg3YC35kBU29ybYZJnGOqkgjClWTSaOgPnNzUvULj4KCuELA52rfnrIrV2BFdEpIjYcrlpcpnDNNyIiF4tkZc9KzwlQU"
                    />
                  </div>
                  <h3 className="font-headline-md text-headline-md mb-4 text-white">
                    Web Development
                  </h3>
                  <div className="flex gap-2 flex-wrap mb-8">
                    <span className="bg-white/5 border border-white/10 px-3 py-1 rounded-full text-xs text-on-surface-variant">
                      Node.js
                    </span>
                    <span className="bg-white/5 border border-white/10 px-3 py-1 rounded-full text-xs text-on-surface-variant">
                      React JS
                    </span>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant relative z-10">
                    Scalable web applications built with performance and
                    security at the core.
                  </p>
                </div>

                {/* Mobile App Card */}
                <div className="group relative bg-primary rounded-3xl p-8 overflow-hidden transition-all duration-500 hover:-translate-y-2 border border-primary-container/20">
                  <div className="absolute -right-4 -bottom-4 opacity-20 group-hover:opacity-40 group-hover:scale-115 transition-all duration-500">
                    <img
                      className="w-48 h-80 object-cover rounded-2xl rotate-12"
                      alt="Vibrant mobile app mockups"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBG5UT09KEV11QUNp-coXfMSccqvj-JKhwgPGkJmYAQRjhdmCizk9cHhoyqlmujJujv1Pb6aG0QH-yNbXhVm9tDlBl4ORIo9vAua_cR_p-h_YGYvl4ZLYPT1KMFMxSYDy962n4qYxbjz_scJNLV_5fdC-SESmWi4r57hO7tFcCBBqa4qbB02Db-uHnGaygNt0LNR8-DcouP3RyL9w4EBuL1WfP_5nHzLDX-COQP0xQlhAVdOjfllXgRhKIaeiN6afkSKXq8Qfyv7KY"
                    />
                  </div>
                  <h3 className="font-headline-md text-headline-md mb-4 text-white">
                    Mobile App Development
                  </h3>
                  <div className="flex gap-2 flex-wrap mb-8">
                    <span className="bg-black/20 border border-white/20 px-3 py-1 rounded-full text-xs text-white">
                      Flutter
                    </span>
                    <span className="bg-black/20 border border-white/20 px-3 py-1 rounded-full text-xs text-white">
                      iOS / Android
                    </span>
                  </div>
                  <p className="font-body-md text-body-md text-white/90 relative z-10">
                    Seamless mobile experiences for every platform with
                    native-level performance.
                  </p>
                </div>

                {/* Desktop App Card */}
                <div className="group relative bg-surface-container-high rounded-3xl p-8 overflow-hidden transition-all duration-500 hover:-translate-y-2 border border-white/5 hover:border-primary/20">
                  <div className="absolute -right-10 top-20 opacity-10 group-hover:opacity-25 group-hover:rotate-6 transition-all duration-500">
                    <img
                      className="w-64 h-64 object-cover rounded-3xl grayscale group-hover:grayscale-0 transition-all duration-500"
                      alt="Professional developer monitors"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCsNM650MlwaSyDwTfUBY6lSp-vMTvGAv9R8fnwdSaIhPRXO5_35HJ_KorL2LMtXyGJoBpstK_99M8eC4aNX0cxSkNbzFa5B1tdSX6DnSv_LZfT44xOvHPOnYvSJE0GRW3Vti0ZHo8dzU1fXEk-EqKWjlY2_Glm2SBnW2IsSQYa-qD9joilupiVMZ9LVdmvMbVN_jdbTS9v3VjgMOnvAcIB0G1Glv6tfcMlnSelr0Fj3eES_Q83ToKIH_tB9c4MQ6Gm0go39FaAT0Q"
                    />
                  </div>
                  <h3 className="font-headline-md text-headline-md mb-4 text-white">
                    Desktop App Development
                  </h3>
                  <div className="flex gap-2 flex-wrap mb-8">
                    <span className="bg-white/5 border border-white/10 px-3 py-1 rounded-full text-xs text-on-surface-variant">
                      Electron
                    </span>
                    <span className="bg-white/5 border border-white/10 px-3 py-1 rounded-full text-xs text-on-surface-variant">
                      Python
                    </span>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant relative z-10">
                    Powerful cross-platform desktop applications tailored to
                    your specific workflows.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="reveal-section flex relative bg-surface-container-low border-b border-white/5">
          <div className="side-rail w-16 bg-primary/20 text-primary flex items-center justify-center border-r border-white/5 scale-y-0">
            <span className="side-label whitespace-nowrap">About Us</span>
          </div>
          <div className="section-content flex-1 py-section-padding px-gutter opacity-0">
            <div className="max-w-container-max-width mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                <div>
                  <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg mb-8 text-white leading-tight">
                    Pioneering the future of software solutions, we intertwine
                    innovation and reliability.
                  </h2>
                  <p className="font-body-lg text-body-lg text-on-surface-variant mb-12">
                    At Helixa, we envision a world where technology not only
                    simplifies tasks but also amplifies human potential,
                    propelling businesses and individuals towards a brighter,
                    interconnected future.
                  </p>
                  <div className="grid grid-cols-2 gap-8">
                    <div className="p-6 bg-white/5 rounded-2xl border border-white/10 hover:border-primary/30 transition-colors duration-300">
                      <div
                        id="stat-projects"
                        className="text-4xl font-bold text-primary mb-2"
                      >
                        +0
                      </div>
                      <div className="text-label-md font-label-md text-on-surface-variant uppercase tracking-wider">
                        Projects Finished
                      </div>
                    </div>
                    <div className="p-6 bg-white/5 rounded-2xl border border-white/10 hover:border-primary/30 transition-colors duration-300">
                      <div
                        id="stat-members"
                        className="text-4xl font-bold text-primary mb-2"
                      >
                        +0
                      </div>
                      <div className="text-label-md font-label-md text-on-surface-variant uppercase tracking-wider">
                        Team Members
                      </div>
                    </div>
                    <div className="p-6 bg-white/5 rounded-2xl border border-white/10 hover:border-primary/30 transition-colors duration-300">
                      <div
                        id="stat-experience"
                        className="text-4xl font-bold text-primary mb-2"
                      >
                        +0
                      </div>
                      <div className="text-label-md font-label-md text-on-surface-variant uppercase tracking-wider">
                        Years Experience
                      </div>
                    </div>
                    <div className="p-6 bg-white/5 rounded-2xl border border-white/10 hover:border-primary/30 transition-colors duration-300">
                      <div
                        id="stat-clients"
                        className="text-4xl font-bold text-primary mb-2"
                      >
                        +0K
                      </div>
                      <div className="text-label-md font-label-md text-on-surface-variant uppercase tracking-wider">
                        Happy Clients
                      </div>
                    </div>
                  </div>
                </div>
                <div className="relative flex justify-center">
                  <div className="absolute -inset-10 bg-primary/10 blur-[100px] rounded-full pointer-events-none"></div>
                  <img
                    className="relative z-10 rounded-3xl w-full max-w-md h-auto shadow-2xl hover:scale-[1.02] transition-transform duration-500"
                    alt="Developer holding digital tech"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDrKlBRISWTOymygAGNt55F0-mT_eAqYRiTYqcLuDUJRww3EYzd80kooFvViEfyd2wAJPgqKeicOVQRxKrJsPfd1dcsban0gNoQFb9BsmUG9unQXk3hQ9BrnHPoTydxuTVovMzG80ifbuBvWg4BxiAo0pu-hGLSJyq4fU3Ou6MHJ5VyTLCYv1CEFa1_-kq-pA_3UzgCoic7VN4sBb4K5TejeWfqAbOsxLoCRmlhcfDU3b_NcLq54JFaNyfbZEX7DdDzLOcQQ20WFzc"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio Section */}
        <section className="reveal-section flex relative border-b border-white/5">
          <div className="side-rail w-16 bg-primary text-on-primary flex items-center justify-center scale-y-0">
            <span className="side-label whitespace-nowrap">Our Portfolio</span>
          </div>
          <div className="section-content flex-1 py-section-padding px-gutter bg-background opacity-0">
            <div className="max-w-container-max-width mx-auto">
              <div className="mb-20 text-center">
                <h2 className="font-headline-lg text-headline-lg mb-4 text-white">
                  Browse highlights of our top projects
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Showcasing our expertise in digital transformation
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
                {/* Project 1 */}
                <div className="group bg-surface-container rounded-3xl overflow-hidden hover:bg-primary transition-all duration-500 border border-white/5">
                  <div className="h-64 overflow-hidden relative">
                    <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                    <img
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 grayscale group-hover:grayscale-0"
                      alt="E-commerce Analytics dashboard"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuAxeeMAGS0ErQVPtzZFL9XmqiSqGCiA56rm0OQjAaAG28HAps468keoMi08Vh8X6eOwTarikMvnDvmcwCUQ83ZiZaNeldaa5Rh0Og7sPnNJL37bnGtbSfRj0SQK4be61zzBKPjodW5kfMZATaRfgfJulQp3jPwi69S0AAxAzQAsSeY9BJdhTXrho6dp2gYuAaDf_nSYuYFqPYv6ZEy14Jbzrcg0PvrG-uV7Q5FiXnpcXYVR3xbZhj6UNfSmI3gOkUoKmhABPrbIVbo"
                    />
                  </div>
                  <div className="p-8 flex justify-between items-center relative z-20">
                    <div>
                      <h4 className="text-xl font-bold mb-1 text-white">
                        Fort Center E-commerce
                      </h4>
                      <p className="text-on-surface-variant group-hover:text-white/80 transition-colors">
                        Retail Management System
                      </p>
                    </div>
                    <div className="flex items-center gap-1 text-primary group-hover:text-white transition-all duration-300 border border-primary rounded-full p-2 group-hover:translate-x-1 group-hover:-translate-y-1 cursor-pointer">
                      <ArrowUpRight />
                    </div>
                  </div>
                </div>

                {/* Project 2 */}
                <div className="group bg-surface-container rounded-3xl overflow-hidden hover:bg-primary transition-all duration-500 border border-white/5">
                  <div className="h-64 overflow-hidden relative">
                    <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                    <img
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 grayscale group-hover:grayscale-0"
                      alt="LMS Interface"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuA4_vDc97gVpefexhvUlOxD5ihlHgoTOztixwhpq0ELCv-7q0MuEOF_eZPL10DS1sAuj2KydFgisE4Fk9CG2XnVnny7_JbAfLxIIOhhg7HMmRSfoVSesN6m8C3ejnqdIdlnKBTToP4qK-_6Sdrdtkgqm_vszeBconfbzZKLq_BStNi3dU3tqDUT6XQlac4_wpX4XiF1e5cVxdX36rovSib3SZ_IDSpIHHHIT6IZwAEu5qhPg9vvc9KAp4swT7AsnEcem9EcRJ1tqjs"
                    />
                  </div>
                  <div className="p-8 flex justify-between items-center relative z-20">
                    <div>
                      <h4 className="text-xl font-bold mb-1 text-white">
                        Adyapana Institute
                      </h4>
                      <p className="text-on-surface-variant group-hover:text-white/80 transition-colors">
                        LMS & Student Portal
                      </p>
                    </div>
                    <div className="flex items-center gap-1 text-primary group-hover:text-white transition-all duration-300 border border-primary rounded-full p-2 group-hover:translate-x-1 group-hover:-translate-y-1 cursor-pointer">
                      <ArrowUpRight />
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative Banner */}
              <div className="relative bg-gradient-mesh border border-white/10 rounded-[3rem] p-12 md:p-20 text-center overflow-hidden">
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                  <div className="absolute top-0 left-0 w-40 h-40 bg-primary blur-3xl"></div>
                  <div className="absolute bottom-0 right-0 w-40 h-40 bg-secondary-container blur-3xl"></div>
                </div>
                <h3 className="font-display-lg text-3xl md:text-5xl mb-8 leading-tight text-white max-w-4xl mx-auto">
                  Our designs{" "}
                  <span className="italic text-primary">
                    bring your imagination
                  </span>{" "}
                  to life, effortlessly and joyfully realizing your{" "}
                  <span className="underline decoration-primary">
                    greatest ambitions
                  </span>
                  .
                </h3>
                <button className="bg-primary text-white px-8 py-4 rounded-full font-bold hover:scale-105 active:scale-95 transition-all shadow-lg shadow-primary/30">
                  Start a Project
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Why Us Section */}
        <section className="reveal-section flex relative bg-surface-container-low border-b border-white/5">
          <div className="side-rail w-16 bg-primary/20 text-primary flex items-center justify-center border-r border-white/5 scale-y-0">
            <span className="side-label whitespace-nowrap">Why Choose Us</span>
          </div>
          <div className="section-content flex-1 py-section-padding px-gutter opacity-0">
            <div className="max-w-container-max-width mx-auto">
              <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 mb-20">
                <h2 className="font-headline-lg text-headline-lg max-w-xl text-white">
                  We're Turning Your Ideas into Digital Reality.
                </h2>
                <button className="border border-primary text-primary px-8 py-3 rounded-full hover:bg-primary hover:text-white transition-all duration-300 font-label-md">
                  Contact Us
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                <div className="grid grid-cols-1 gap-6">
                  <div className="p-8 bg-surface-container rounded-3xl border border-white/5 hover:border-primary/30 transition-colors duration-300">
                    <h4 className="text-xl font-bold mb-4 text-white">
                      Innovative Excellence
                    </h4>
                    <p className="text-on-surface-variant font-body-md">
                      We live and breathe innovation. At Helixa, we pride
                      ourselves on staying at the forefront of technology.
                    </p>
                  </div>
                  <div className="p-8 bg-surface-container rounded-3xl border border-white/5 hover:border-primary/30 transition-colors duration-300">
                    <h4 className="text-xl font-bold mb-4 text-white">
                      Tailored Solutions
                    </h4>
                    <p className="text-on-surface-variant font-body-md">
                      We understand that every business is unique. That's why we
                      don't believe in one-size-fits-all solutions.
                    </p>
                  </div>
                  <div className="p-8 bg-surface-container rounded-3xl border border-white/5 hover:border-primary/30 transition-colors duration-300">
                    <h4 className="text-xl font-bold mb-4 text-white">
                      Security and Reliability
                    </h4>
                    <p className="text-on-surface-variant font-body-md">
                      We prioritize the security and reliability of your
                      software with robust systems and stringent security
                      measures.
                    </p>
                  </div>
                </div>
                <div className="relative flex justify-center">
                  <div className="absolute -inset-10 bg-primary/10 blur-[120px] rounded-full pointer-events-none"></div>
                  <img
                    className="rounded-[3rem] w-full max-w-md h-auto object-cover shadow-2xl hover:scale-[1.02] transition-transform duration-500"
                    alt="Digital infrastructure isometric rendering"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuArBYIlmnKpGvs-3iH_Tah3XEL-S6kxuM3oq8HEEiVI9lo6X88ZKKvf_a9n2EOoWdI5p5TD1mm3oL4HinSJ8v39h95-KSbj3n4u61i2ahbkwyQIi-sHqNstW9POtXi4hB24wD_WoRbpry6ga-crqEB6xo_AemjVJhF2YUycIVBMSfI52DFeFykikCDRbw7rQbJn2B-fCMIaUHG88wIYg6w5_5dnS_ESk9SYPyOAqp3djMXpvE9KHQ4RgGgJMrYf05VIUwcHGdvNYUU"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="reveal-section flex relative border-b border-white/5">
          <div className="side-rail w-16 bg-primary text-on-primary flex items-center justify-center scale-y-0">
            <span className="side-label whitespace-nowrap">Testimonials</span>
          </div>
          <div className="section-content flex-1 py-section-padding px-gutter bg-background opacity-0">
            <div className="max-w-container-max-width mx-auto">
              <div className="mb-16">
                <span className="text-primary font-bold uppercase tracking-widest text-sm">
                  What Our Clients Say
                </span>
                <h2 className="text-4xl font-bold mt-4 text-white">
                  They are satisfied with the results we provided
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-4 flex flex-col gap-8">
                  <div className="p-8 bg-surface-container rounded-2xl border border-white/5 hover:border-primary/20 transition-colors">
                    <div className="font-bold text-2xl mb-4 text-white">
                      THE WEBBY AWARDS
                    </div>
                    <p className="text-on-surface-variant">
                      Global excellence in web and design
                    </p>
                  </div>
                  <div className="flex gap-4 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300">
                    <img
                      alt="Partner Logo Webby"
                      className="h-12 w-auto object-contain"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuAO6zMLeAF8QIT7DyUEmAu-EG4w1bxO3hzBDHSH9Hr_qHK4_xf5bjhhQrHW55LzamTdJ-tu0NLma6TT8md6J7xF10peLv7TEPuEQHGC4seFJAzX0BRk4isofgMT-jHBGjmEODv0RaWOmkugcgbIxNhJPGscOY1Y1L3rdiseAB6OzC8qdPKnvsGNBnFGsg1-qsCVUs2ZVx94f0Yau7sK_l5ghUhivs-pvqXPQvKgkDW8ZFPPeaRFf_24wYZXTmleqWQFJ4vq5mebBeo"
                    />
                    <img
                      alt="Partner Logo Tech"
                      className="h-12 w-auto object-contain"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBlAHmYiOrMWSDNoscjl4qX4ArRyV0VYMHTotHlyBc99ScnV3t2R9tAFO-PcsXDJ6gzhtC3z93cpxn6iTUg0HdosjMAMOchQbi605sB4d6GPZfvGfp4JvEqep0FMzo1uY82diZefjx6-DQwbQ132TMWlCCZvJTeU63JCxKuoDoXPODBjj-w8_0LWFo8AZtCUvPpemyjcvU__IILRNgG_Bb6NG4i6knJKaA3AHsYxPOMGFg7tNAe4CRByXZCS7VI2vnnRShQ0GuAG_I"
                    />
                    <img
                      alt="Partner Logo Studio"
                      className="h-12 w-auto object-contain"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBixf3ahXjOeNDDxi7BqxplSmg8VoXwvt8tXSo8xP1HpFqMNOyyDjTYLKlfIGx7IxCtxCcb-7jYMS7wlIz4lBderYOvjdo_F2ATf0XRSjMmNUO7t2pyyISBvCDhvJ1vB5yb25qgWb1I61da6LDnau-wZKdFPlpg5HeiJNu4GXMfAI9m5BGWgC1GJRk3sW7pOf72ryiPallccEN0scmcZeds4BSjGA-V2Et6oa5WgMpeUvDe-igVPjeMig0tCdRGaDe160RBL7G6IVY"
                    />
                  </div>
                </div>

                <div className="lg:col-span-8 p-8 md:p-12 bg-surface-container-high rounded-[3rem] border border-white/5 relative">
                  
                  <Quote className="material-symbols-outlined text-8xl text-primary/10 absolute top-8 left-8 h-20 w-20 select-none pointer-events-none" />
                  <p className="text-xl md:text-2xl font-medium leading-relaxed mb-12 text-white relative z-10 pt-8">
                    "I've been using Helixa's software suite for the past year,
                    and it's genuinely transformed how I approach my daily
                    tasks. Not only is the user interface intuitive, but their
                    customer support has been a game-changer. Whenever I've had
                    a question, they've been prompt and helpful. Would highly
                    recommend!"
                  </p>
                  <div className="flex items-center gap-4 relative z-10">
                    <img
                      className="w-16 h-16 rounded-full object-cover border-2 border-primary"
                      alt="Samuel V. profile headshot"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuDwevPL3r2WX5LXDvSTgW2q5OJ53dMUqwPNoW-kw9cm2VtoN-RAld8h28KxVe59cid5M29xFENhonfuT6PkzO0hn6mhTJo_nzrOjDr89v49p19mOmoe9s7j7gGef9HguBNzH4Qtp402Jg8MjnuX_nRjHRENfppOH9_WZWJZbjMrHUXz2M1l8iIFPU7ofZBq8y3F-lVCd8_DkG_bARqFbI6h-tHosNqv3WIpHwadH5Tw-QPjX3mg-J-JheNyeiR8ZnJsWjIZS8kq49Q"
                    />
                    <div>
                      <div className="font-bold text-xl text-white">
                        Samuel V.
                      </div>
                      <div className="text-on-surface-variant">
                        CEO, Founder of TechScale
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-surface-container-low border-t border-white/5 relative pt-32 pb-12 px-gutter overflow-hidden">
        {/* Giant Background Text */}
        <div className="absolute top-0 left-0 w-full overflow-hidden opacity-5 pointer-events-none select-none">
          <div className="giant-footer-text font-display-lg text-[25vw] font-black whitespace-nowrap leading-none tracking-tighter text-white translate-x-[10%]">
            HELIXAA HELIXAA HELIXAA
          </div>
        </div>

        <div className="max-w-container-max-width mx-auto relative z-10">
          {/* Call to Action Bar */}
          <div className="flex flex-wrap justify-between items-center py-12 border-b border-white/10 mb-20 gap-8">
            <div className="flex items-center gap-8">
              <span className="font-bold text-lg hover:text-primary transition-colors cursor-pointer text-white">
                Become a Client
              </span>
              <span className="hidden sm:inline-block font-bold text-lg hover:text-primary transition-colors cursor-pointer text-white">
                Become a Client
              </span>
              <span className="hidden md:inline-block font-bold text-lg hover:text-primary transition-colors cursor-pointer text-white">
                Become a Client
              </span>
            </div>

            <div className="relative w-24 h-24 flex items-center justify-center bg-primary rounded-full hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer shadow-lg shadow-primary/30">
              <svg
                className="rotating-text-circle absolute w-[140%] h-[140%]"
                viewBox="0 0 100 100"
              >
                <defs>
                  <path
                    d="M 50, 50 m -40, 0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0"
                    id="footerCircle"
                  ></path>
                </defs>
                <text className="fill-white text-[8px] font-bold">
                  <textPath xlinkHref="#footerCircle">
                    WORK WITH US • GROW YOUR BUSINESS •{" "}
                  </textPath>
                </text>
              </svg>
              
              <ArrowUpRight className="w-12 h-12" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 mb-20">
            <div>
              <h5 className="text-primary font-bold mb-6">Explore</h5>
              <ul className="space-y-4 text-on-surface-variant">
                <li>
                  <a className="hover:text-primary transition-colors" href="#">
                    Home
                  </a>
                </li>
                <li>
                  <a className="hover:text-primary transition-colors" href="#">
                    Academy
                  </a>
                </li>
                <li>
                  <a className="hover:text-primary transition-colors" href="#">
                    About
                  </a>
                </li>
                <li>
                  <a className="hover:text-primary transition-colors" href="#">
                    Projects
                  </a>
                </li>
                <li>
                  <a className="hover:text-primary transition-colors" href="#">
                    Shop
                  </a>
                </li>
                <li>
                  <a className="hover:text-primary transition-colors" href="#">
                    Career
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h5 className="text-primary font-bold mb-6">Resources</h5>
              <ul className="space-y-4 text-on-surface-variant">
                <li>
                  <a className="hover:text-primary transition-colors" href="#">
                    Blog
                  </a>
                </li>
                <li>
                  <a className="hover:text-primary transition-colors" href="#">
                    FAQs
                  </a>
                </li>
                <li>
                  <a className="hover:text-primary transition-colors" href="#">
                    Reviews
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h5 className="text-primary font-bold mb-6">Contact</h5>
              <ul className="space-y-4 text-on-surface-variant text-sm">
                <li>helixaaofficial@gmail.com</li>
                <li>+94 76 707 1129</li>
                <li>388/C First Lane, Hanwella Road, Colombo</li>
              </ul>
            </div>
            <div>
              <h5 className="text-primary font-bold mb-6">Social</h5>
              <ul className="space-y-4 text-on-surface-variant">
                <li>
                  <a className="hover:text-primary transition-colors" href="#">
                    Facebook
                  </a>
                </li>
                <li>
                  <a className="hover:text-primary transition-colors" href="#">
                    Instagram
                  </a>
                </li>
                <li>
                  <a className="hover:text-primary transition-colors" href="#">
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a className="hover:text-primary transition-colors" href="#">
                    GitHub
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap justify-between items-center py-8 border-t border-white/5 text-sm text-on-surface-variant gap-4">
            <div className="flex gap-8">
              <a className="hover:text-primary" href="#">
                Privacy Policy
              </a>
              <a className="hover:text-primary" href="#">
                Terms & Conditions
              </a>
            </div>
            <div>
              © 2026 Helixa Academy. Engineering the future of education.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
