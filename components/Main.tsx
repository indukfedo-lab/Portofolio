"use client";

import CircularCarousel from "@/components/CircularCarousel";
import AeroShards from "@/components/AeroShards";
import FlipCard from "@/components/FlipCard";
import GhostFibers from "./GhostFibers";
import PatternWaves from "@/components/PatternWaves";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import LiquidCursorReveal from "./LiquidCursorReveal";
import { CometCard } from "@/components/ui/comet-card";
import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";
import Image from "next/image";
import React, {
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type MouseEvent as ReactMouseEvent,
  useEffect,
} from "react";
import { kronaOne, jersey10, outfit } from "../app/fonts";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconCode,
} from "@tabler/icons-react";
import MyAnimation from "./MyAnimation";
import Text3DFlip from "./ui/text-3d-flip";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const TEXT_CAROUSEL_ROW_1 = [
  "Meet the most efficient",
  "effective and reliable",
  "software engineer",
  "you can find",
];

const TEXT_CAROUSEL_ROW_2 = [
  "Plan and execute with precision",
  "fully independent ",
  "web and mobile",
  "any platform you need",
];

const EXPERIENCE_ITEMS = [
  {
    institution: "Public Junior High School 8 Pekanbaru",
    description: "1 year experience of Junior High School",
  },
  {
    institution: "Al-Madina Junior High School Semarang",
    description: "2 years experience of Junior High School",
  },
  {
    institution: "Genrus Nusantara Boarding High School",
    description: "3 years experience of High School on Science",
  },
  {
    institution: "Telkom University",
    description: "Undergraduate Software Engineering Student",
  },
];

const CONTACT_EMAIL = "indukfedo@gmail.com";

const CONTACT_LINKS = [
  {
    label: "GitHub",
    subtitle: "Explore my projects",
    href: "https://github.com/indukfedo-lab",
    icon: "github",
  },
  {
    label: "Devpost",
    subtitle: "My Hackathon projects",
    href: "https://devpost.com/indukfedo?ref_content=user-portfolio&ref_feature=portfolio&ref_medium=global-nav&_gl=1*usm3q2*_gcl_au*MTU5NTY1ODAwMC4xNzk2OTY5ODk3*_ga*NDcwNTU3OTk2LjE3OTUyNjA2MzU.*_ga_0YHJK3Y10M*czE3OTY5Njk5MjckbzckZzEkdDE3OTY5NzA0MTUkajQwJGwwJGgw",
    icon: "devpost",
  },
  {
    label: "LinkedIn",
    subtitle: "Connect professionally",
    href: "https://www.linkedin.com/in/fedo-fauzan-sya-bani-57769a394/",
    icon: "linkedin",
  },
] as const;

function Main() {
  const profileRef = useRef<HTMLImageElement>(null);
  const lanyardRef = useRef<HTMLImageElement>(null);
  const tinyRobotRef = useRef<any>(null);

  const [showNavbar, setShowNavbar] = useState(true);
  const lastScrollY = useRef(0);

  const experienceSectionRef = useRef<HTMLElement>(null);
  const experienceTrackRef = useRef<HTMLDivElement>(null);
  const experienceSpineRef = useRef<HTMLDivElement>(null);
  const experienceHudBarRef = useRef<HTMLDivElement>(null);
  const experienceCards = useRef<(HTMLElement | null)[]>([]);

  const [dragging, setDragging] = useState(false);
  const [activeExpIndex, setActiveExpIndex] = useState(0);
  const [copiedContact, setCopiedContact] = useState(false);
  const [isContactVisible, setIsContactVisible] = useState(false);

  const handleCopyContact = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = CONTACT_EMAIL;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopiedContact(true);
    window.setTimeout(() => setCopiedContact(false), 2000);
  };

  const containerRef = useRef<HTMLDivElement | null>(null);
  const pinRef = useRef<HTMLElement | null>(null);
  const heroRef = useRef<HTMLDivElement | null>(null);
  const testimonialsRef = useRef<HTMLDivElement | null>(null);
  const circularCarouselRef = useRef<HTMLDivElement | null>(null);
  const contactRef = useRef<HTMLDivElement | null>(null);
  const isProgrammaticScrollRef = useRef(false);
  const navScrollTweenRef = useRef<gsap.core.Tween | null>(null);

  const techItems = [
    {
      src: "/dubai-agentic-poster.jpeg",
      alt: "dubai agentic poster",
      title: "Dubai AI Agentic\nCompetition",
      subtitle: "Ongoing Participant",
    },
    {
      src: "/google-blockbuster-poster.jpeg",
      alt: "Google Blockbuster poster",
      title: "Google Blockbuster",
      subtitle: "Participant",
    },
    {
      src: "/qloo-hackathon-poster.jpeg",
      alt: "Qloo Hackathon poster",
      title: "Qloo Hackathon",
      subtitle: "Participant",
    },
    {
      src: "/qwen-hackathon-poster.jpeg",
      alt: "Qwen Hackathon poster",
      title: "Qwen Hackathon",
      subtitle: "Participant",
    },
    {
      src: "/revenuecat_hackathon_poster.jpeg",
      alt: "RevenueCat Hackathon poster",
      title: "RevenueCat Hackathon",
      subtitle: "Participant",
    },
    {
      src: "/h2s-challenge-poster.jpeg",
      alt: "H2S Challenge poster",
      title: "H2S Challenge",
      subtitle: "Participant",
    },
    {
      src: "/martech-hackathon-poster.jpeg",
      alt: "Martech Hackathon poster",
      title: "Martech Hackathon",
      subtitle: "Ongoing Participant",
    },
  ];

  const dragOffset = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY < 80) {
        // Kembali tampil ketika di dekat paling atas
        setShowNavbar(true);
      } else if (currentScrollY > lastScrollY.current) {
        // Scroll ke bawah
        setShowNavbar(false);
      } else {
        // Scroll ke atas
        setShowNavbar(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const smooth = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          } else {
            entry.target.classList.remove("show");
          }
        });
      },
      {
        threshold: 0,
      },
    );

    const elements = document.querySelectorAll(".transitioned");

    elements.forEach((element) => {
      smooth.observe(element);
    });

    return () => smooth.disconnect();
  }, []);

  // Scroll-driven Experience Timeline progress & active milestone tracking
  useGSAP(
    () => {
      const track = experienceTrackRef.current;
      const spine = experienceSpineRef.current;
      const hudBar = experienceHudBarRef.current;
      const cards = experienceCards.current.filter(Boolean) as HTMLElement[];

      if (!track || cards.length === 0) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (spine) {
        gsap.set(spine, { scaleY: prefersReducedMotion ? 1 : 0 });
      }
      if (hudBar) {
        gsap.set(hudBar, { scaleX: prefersReducedMotion ? 1 : 0 });
      }

      const progressTrigger = ScrollTrigger.create({
        trigger: track,
        start: "top 65%",
        end: "bottom 55%",
        scrub: prefersReducedMotion ? false : 0.25,
        onUpdate: (self) => {
          const p = prefersReducedMotion ? 1 : self.progress;
          if (spine) {
            spine.style.transform = `scaleY(${p})`;
          }
          if (hudBar) {
            hudBar.style.transform = `scaleX(${p})`;
          }
        },
      });

      const cardTriggers = cards.map((card, index) =>
        ScrollTrigger.create({
          trigger: card,
          start: "top 62%",
          end: "bottom 48%",
          onEnter: () => setActiveExpIndex(index),
          onEnterBack: () => setActiveExpIndex(index),
        }),
      );

      // Fallback card reveal only for browsers without CSS view() timeline support
      const supportsCssViewTimeline =
        typeof CSS !== "undefined" &&
        CSS.supports(
          "(animation-timeline: view()) and (animation-range: entry)",
        );

      if (!supportsCssViewTimeline && !prefersReducedMotion) {
        cards.forEach((card) => {
          gsap.fromTo(
            card,
            { opacity: 0.2, y: 40, scale: 0.96 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: card,
                start: "top 88%",
                end: "top 58%",
                scrub: 0.3,
              },
            },
          );
        });
      }

      return () => {
        progressTrigger.kill();
        cardTriggers.forEach((t) => t.kill());
      };
    },
    { scope: experienceSectionRef },
  );

  // Unified auto-pull & lock for full-screen pages (AnimatedTestimonials, CircularCarousel, Contact Me) at 55% visibility
  useEffect(() => {
    const sections = [
      testimonialsRef.current,
      circularCarouselRef.current,
      contactRef.current,
    ].filter(Boolean) as HTMLDivElement[];

    if (sections.length === 0) return;

    let activeLockedEl: HTMLElement | null = null;
    let isSnapping = false;
    let snapTween: gsap.core.Tween | null = null;
    let unlockTimer: number | null = null;

    const getVisibleRatio = (el: HTMLElement) => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const visibleHeight = Math.max(
        0,
        Math.min(rect.bottom, vh) - Math.max(rect.top, 0),
      );
      return visibleHeight / Math.max(1, Math.min(rect.height, vh));
    };

    const preventMomentum = (e: Event) => {
      if (isSnapping) {
        e.preventDefault();
      }
    };

    const preventKeyboardScroll = (e: KeyboardEvent) => {
      if (!isSnapping) return;

      const scrollKeys = [
        "ArrowDown",
        "ArrowUp",
        "PageDown",
        "PageUp",
        "Home",
        "End",
        " ",
      ];

      if (scrollKeys.includes(e.key)) {
        e.preventDefault();
      }
    };

    const checkSnap = () => {
      if (isSnapping || isProgrammaticScrollRef.current) return;

      // Clear active lock once user scrolls away (< 45% visible)
      if (activeLockedEl && getVisibleRatio(activeLockedEl) < 0.45) {
        activeLockedEl = null;
      }

      // Trigger immediately when any other full-screen section reaches >= 55% visibility
      const candidate = sections.find(
        (el) => el !== activeLockedEl && getVisibleRatio(el) >= 0.55,
      );

      if (!candidate) return;

      activeLockedEl = candidate;
      isSnapping = true;

      const targetTop = Math.round(
        candidate.getBoundingClientRect().top + window.scrollY,
      );

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      snapTween?.kill();
      if (unlockTimer !== null) {
        window.clearTimeout(unlockTimer);
        unlockTimer = null;
      }

      if (prefersReducedMotion || Math.abs(window.scrollY - targetTop) < 2) {
        window.scrollTo(0, targetTop);
        unlockTimer = window.setTimeout(() => {
          isSnapping = false;
        }, 160);
        return;
      }

      const proxy = { y: window.scrollY };
      snapTween = gsap.to(proxy, {
        y: targetTop,
        duration: 0.45,
        ease: "power3.out",
        onUpdate: () => {
          window.scrollTo(0, proxy.y);
        },
        onComplete: () => {
          window.scrollTo(0, targetTop);
          unlockTimer = window.setTimeout(() => {
            isSnapping = false;
          }, 150);
        },
      });
    };

    window.addEventListener("wheel", preventMomentum, { passive: false });
    window.addEventListener("touchmove", preventMomentum, { passive: false });
    window.addEventListener("keydown", preventKeyboardScroll);
    window.addEventListener("scroll", checkSnap, { passive: true });

    return () => {
      snapTween?.kill();
      navScrollTweenRef.current?.kill();
      if (unlockTimer !== null) {
        window.clearTimeout(unlockTimer);
      }
      isSnapping = false;
      isProgrammaticScrollRef.current = false;
      window.removeEventListener("wheel", preventMomentum);
      window.removeEventListener("touchmove", preventMomentum);
      window.removeEventListener("keydown", preventKeyboardScroll);
      window.removeEventListener("scroll", checkSnap);
    };
  }, []);

  const handleNavScroll = (
    e: ReactMouseEvent<HTMLAnchorElement>,
    targetId: string,
  ) => {
    e.preventDefault();
    const target = document.getElementById(targetId);
    if (!target) return;

    const targetTop = Math.round(
      target.getBoundingClientRect().top + window.scrollY,
    );

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    navScrollTweenRef.current?.kill();
    isProgrammaticScrollRef.current = true;

    if (prefersReducedMotion) {
      window.scrollTo(0, targetTop);
      isProgrammaticScrollRef.current = false;
      return;
    }

    const proxy = { y: window.scrollY };
    navScrollTweenRef.current = gsap.to(proxy, {
      y: targetTop,
      duration: 0.9,
      ease: "power3.inOut",
      onUpdate: () => {
        window.scrollTo(0, proxy.y);
      },
      onComplete: () => {
        window.scrollTo(0, targetTop);
        window.setTimeout(() => {
          isProgrammaticScrollRef.current = false;
        }, 120);
      },
    });
  };

  // Trigger smooth in/out transition on Contact Me panel matching the 55% section threshold
  useEffect(() => {
    const section = contactRef.current;
    if (!section) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIsContactVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.55) {
          setIsContactVisible(true);
        } else if (entry.intersectionRatio < 0.45) {
          setIsContactVisible(false);
        }
      },
      {
        threshold: [0.45, 0.55],
      },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  function startDrag(event: ReactPointerEvent<HTMLImageElement>) {
    const rect = event.currentTarget.getBoundingClientRect();

    dragOffset.current = {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    };

    setDragging(true);

    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function onDrag(event: React.PointerEvent<HTMLImageElement>) {
    if (!dragging) return;

    const updatedLeft = event.clientX - dragOffset.current.x;

    const updatedTop = event.clientY - dragOffset.current.y;

    event.currentTarget.style.left = `${updatedLeft}px`;
    event.currentTarget.style.top = `${updatedTop}px`;
  }

  function stopDrag(event: React.PointerEvent<HTMLImageElement>) {
    setDragging(false);

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }

  function cardTilt(event: ReactMouseEvent<HTMLImageElement>) {
    if (dragging) return;

    const image = profileRef.current;

    if (!image) return;

    const bounds = image.getBoundingClientRect();

    const rotateX = ((event.clientY - bounds.top) / bounds.height - 0.5) * -24;

    const rotateY = ((event.clientX - bounds.left) / bounds.width - 0.5) * 24;

    image.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.025)`;
  }

  function resetCardTilt() {
    if (profileRef.current) {
      profileRef.current.style.transform =
        "perspective(900px) rotateX(0) rotateY(0) scale(1)";
    }
  }

  const testimonials = [
    {
      quote:
        "The need of receiving a service in time and accurate is crucial in any situations. CallWay steps in to help",
      name: "CallWay",
      designation: "Web Platform",
      src: "/callway-poster.jpeg",
    },
    {
      quote:
        "Chatbot can answer any questions, but can it understand your taste? Meet Loom, your culturally intelligent AI.",
      name: "Loom",
      designation: "Web Platform",
      src: "/loom-poster.jpeg",
    },
    {
      quote:
        "Pass every regulation in Dubai before launching a skincare product is a challenge, get your product approved with ease and speed.",
      name: "MizanClear",
      designation: "Web Platform",
      src: "/mizanclear-poster.jpeg",
    },
    {
      quote:
        "Wildfire and haze issue has been a major problem in country like Indonesia lately, Monitor condition of any location and protect your health with HazeGuard",
      name: "HazeGuard",
      designation: "Mobile Application",
      src: "/hazeguard-poster.jpeg",
    },
    {
      quote:
        "AI Video Generation is expensive and unpredictable, customize your own AI content creating workflow using Noosa Studio for more control.",
      name: "Noosa Studio",
      designation: "Web Platform",
      src: "/noosa-poster.jpeg",
    },
    {
      quote:
        "Skin and appearance is important for anyone, monitor your skin condition and get personalized skincare recommendation with Beaulytics",
      name: "Beaulytics",
      designation: "Mobile Application",
      src: "/beaulytics-poster.jpeg",
    },
    {
      quote:
        "Any chatbot can answers simple questions, but can it deeply analyze and helps research activities? Meet Quorra, your research assistant.",
      name: "Quorra",
      designation: "Web Platform",
      src: "/quorra-poster.jpeg",
    },
  ];

  useGSAP(
    () => {
      const hero = heroRef.current;
      const pin = pinRef.current;

      if (!hero || !pin) return;

      gsap.to(hero, {
        scale: 0.3,
        borderRadius: "28px",
        ease: "none",

        scrollTrigger: {
          trigger: pin,
          start: "top top",
          end: "+=100%",
          scrub: 1,
          pin: pin,
          pinSpacing: false,
          anticipatePin: 1,
          markers: false,
        },
      });
    },
    { scope: containerRef },
  );

  return (
    <>
      <section>
        {/* NAVBAR */}
        <nav
          className={`fixed top-[30px] inset-x-0 z-[999] flex items-center justify-between px-7 py-6 text-2xl ${jersey10.className} bg-[rgba(255,255,255,0.2)] rounded-[40px] mx-[50px] transition-transform duration-300 ease-in-out ${
            showNavbar ? "translate-y-0" : "-translate-y-[200%]"
          }`}
        >
          <div className="cursor-target logo flex justify-center items-center overflow-visible">
            <Image
              src="/fedo_herologo.png"
              alt="Logo"
              width={420}
              height={420}
              className="mr-2 w-20 h-auto shrink-0"
            />

            <p className="text-yellow-400 font-bold text-2xl mix-blend-mode: difference">
              Fedo<span className="text-yellow-500">Fauzan</span>
            </p>
          </div>

          <ul className="flex space-x-4 gap-8">
            <li>
              <a
                href="#academic"
                onClick={(e) => handleNavScroll(e, "academic")}
                className="cursor-target text-yellow-400 hover:text-yellow-200"
              >
                Academic
              </a>
            </li>

            <li>
              <a
                href="#projects"
                onClick={(e) => handleNavScroll(e, "projects")}
                className="cursor-target text-yellow-400 hover:text-yellow-200"
              >
                Projects
              </a>
            </li>

            <li>
              <a
                href="#hackathons"
                onClick={(e) => handleNavScroll(e, "hackathons")}
                className="cursor-target text-yellow-400 hover:text-yellow-200"
              >
                Hackathons
              </a>
            </li>

            <li>
              <a
                href="#contact"
                onClick={(e) => handleNavScroll(e, "contact")}
                className="cursor-target text-yellow-400 hover:text-yellow-200"
              >
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </section>

      {/* LANDING SECTION */}
      <main
        ref={containerRef}
        className="relative min-h-[300vh] w-full min-w-0 overflow-x-clip"
      >
        <div className="pointer-events-none absolute inset-0 z-0 flex flex-col gap-8">
          <div className="relative w-full">
            <GhostFibers />
          </div>
          <div className="relative w-full">
            <GhostFibers />
          </div>
          <div className="relative w-full">
            <GhostFibers />
          </div>
        </div>

        <div className="relative z-10">
          <section
            ref={pinRef}
            className={`hero-pin relative min-h-screen w-full overflow-x-clip ${kronaOne.className} cursor-none`}
          >
            {/* TEXT CAROUSELS — STICK & ALIGN DI TENGAH VERTIKAL HERO SAAT PINNED & SHRINK */}
            <div className="pointer-events-none absolute inset-0 z-0 flex flex-col justify-center gap-6 overflow-hidden select-none">
              {/* TEXT CAROUSEL 1 — KE KANAN */}
              <div className="w-full overflow-hidden">
                <div className="text-carousel-right">
                  <div className="flex shrink-0 items-center gap-12 pr-12">
                    {TEXT_CAROUSEL_ROW_1.map((item, idx) => (
                      <span
                        key={`r1-a-${idx}`}
                        className={`${kronaOne.className} whitespace-nowrap text-5xl font-bold uppercase tracking-wider text-black md:text-7xl`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <div
                    aria-hidden="true"
                    className="flex shrink-0 items-center gap-12 pr-12"
                  >
                    {TEXT_CAROUSEL_ROW_1.map((item, idx) => (
                      <span
                        key={`r1-b-${idx}`}
                        className={`${kronaOne.className} whitespace-nowrap text-5xl font-bold uppercase tracking-wider text-black md:text-7xl`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* TEXT CAROUSEL 2 — KE KIRI */}
              <div className="w-full overflow-hidden">
                <div className="text-carousel-left">
                  <div className="flex shrink-0 items-center gap-12 pr-12">
                    {TEXT_CAROUSEL_ROW_2.map((item, idx) => (
                      <span
                        key={`r2-a-${idx}`}
                        className={`${kronaOne.className} whitespace-nowrap text-5xl font-bold uppercase tracking-wider text-white [-webkit-text-stroke:1.5px_#000000] md:text-7xl`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <div
                    aria-hidden="true"
                    className="flex shrink-0 items-center gap-12 pr-12"
                  >
                    {TEXT_CAROUSEL_ROW_2.map((item, idx) => (
                      <span
                        key={`r2-b-${idx}`}
                        className={`${kronaOne.className} whitespace-nowrap text-5xl font-bold uppercase tracking-wider text-white [-webkit-text-stroke:1.5px_#000000] md:text-7xl`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div
              ref={heroRef}
              className="hero-frame relative z-10 flex min-h-[100vh] w-full items-end justify-center overflow-hidden px-30"
            >
              <div className="pointer-events-none absolute inset-0 z-0">
                <PatternWaves
                  preset="silk"
                  color="#ffffff"
                  backgroundColor="#e3f465"
                  interactive={true}
                />
              </div>
              <Text3DFlip
                className="absolute z-10 bg-transparent p-[20px] text-9xl font-bold text-white md:text-9xl lg:text-9xl mt-[20%] md:mt-[10%] lg:mt-[5%] rounded-[30px]"
                textClassName="bg-transparent text-yellow-400"
                flipTextClassName="bg-transparent text-yellow-400"
                rotateDirection="top"
              >
                Fedo Fauzan Sya&apos; Bani
              </Text3DFlip>
              <div className="pointer-events-none absolute inset-0 z-90">
                <LiquidCursorReveal />
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* ACADEMIC HISTORY — SCROLL-BASED */}
      <section
        ref={experienceSectionRef}
        id="academic"
        className={`relative w-full overflow-x-clip bg-[#0b0614] py-28 md:py-36 ${outfit.className}`}
      >
        {/* Subtle architectural dot matrix */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:28px_28px] opacity-60"
        />

        <div className="relative z-10 mx-auto flex max-w-7xl flex-col gap-16 px-6 md:px-12 lg:flex-row lg:items-start lg:gap-14 lg:px-16">
          {/* LEFT STICKY SCROLL HUD */}
          <div className="w-full lg:sticky lg:top-32 lg:w-[38%]">
            <h2
              className={`${kronaOne.className} text-3xl leading-tight text-white md:text-5xl`}
            >
              Academic History
              <span className="bg-gradient-to-r from-[#e3f465] via-yellow-300 to-[#8b5cf6] bg-clip-text text-transparent"></span>
            </h2>

            {/* Scroll Telemetry & Quick Milestone Selector */}
            <div className="mt-8 rounded-[28px] border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md">
              <div className="flex items-end justify-between">
                <div
                  aria-hidden="true"
                  className={`${jersey10.className} flex items-baseline gap-2 leading-none`}
                >
                  <span className="text-6xl text-[#e3f465]">
                    0{activeExpIndex + 1}
                  </span>
                  <span className="text-2xl text-white/35">
                    / 0{EXPERIENCE_ITEMS.length}
                  </span>
                </div>
              </div>

              {/* Horizontal Scroll-Synced Bar */}
              <div
                aria-hidden="true"
                className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/10"
              >
                <div
                  ref={experienceHudBarRef}
                  className="h-full w-full origin-left scale-x-0 rounded-full bg-yellow-400"
                />
              </div>

              {/* Interactive Node Jump Pills */}
              <div className="mt-6 grid grid-cols-4 gap-2.5">
                {EXPERIENCE_ITEMS.map((_, idx) => {
                  const isCurrent = idx === activeExpIndex;
                  const isPassed = idx <= activeExpIndex;
                  return (
                    <button
                      key={`exp-nav-${idx}`}
                      type="button"
                      aria-label={`Milestone ${idx + 1}`}
                      onClick={() => {
                        experienceCards.current[idx]?.scrollIntoView({
                          behavior: "smooth",
                          block: "center",
                        });
                      }}
                      className={`cursor-target flex items-center justify-center rounded-2xl border py-2.5 transition-colors duration-300 ${
                        jersey10.className
                      } text-2xl ${
                        isCurrent
                          ? "border-[#e3f465] bg-[#e3f465]/20 text-[#e3f465]"
                          : isPassed
                            ? "border-white/25 bg-white/[0.06] text-white/85 hover:border-[#e3f465]/60"
                            : "border-white/10 bg-white/[0.02] text-white/35 hover:border-white/25 hover:text-white/70"
                      }`}
                    >
                      0{idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT SCROLL-DRIVEN SPINE & MILESTONE CARDS */}
          <div ref={experienceTrackRef} className="relative w-full lg:w-[62%]">
            {/* Vertical Base Spine */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-4 left-5 top-4 w-[3px] -translate-x-1/2 rounded-full bg-white/10 md:left-8"
            >
              {/* Scroll-Driven Active Spine Fill (compositor scaleY) */}
              <div
                ref={experienceSpineRef}
                className="h-full w-full origin-top scale-y-0 rounded-full bg-yellow-400"
              />
            </div>

            {/* Cards List */}
            <ol className="relative flex flex-col gap-12 md:gap-16">
              {EXPERIENCE_ITEMS.map((item, index) => {
                const isActive = index === activeExpIndex;
                const isReached = index <= activeExpIndex;
                const staggerClass = index % 2 === 1 ? "md:ml-10" : "md:mr-6";

                return (
                  <li
                    key={`exp-card-${index}`}
                    ref={(el) => {
                      experienceCards.current[index] = el;
                    }}
                    className="exp-scroll-card relative pl-14 md:pl-24"
                  >
                    {/* Timeline Spine Node Marker */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute left-5 top-10 z-10 -translate-x-1/2 -translate-y-1/2 md:left-8"
                    >
                      <span
                        className={`block h-3.5 w-3.5 rounded-full transition-all duration-300 ${
                          isActive
                            ? "scale-125 bg-yellow-400"
                            : isReached
                              ? "bg-yellow-400"
                              : "bg-yellow-400/35"
                        }`}
                      />
                    </div>

                    {/* Horizontal Connector Beam from Spine to Card */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute left-5 top-10 h-[2px] w-9 -translate-y-1/2 transition-colors duration-300 md:left-8 md:w-16 ${
                        isReached ? "bg-yellow-400" : "bg-white/10"
                      }`}
                    />

                    {/* Milestone Card */}
                    <article
                      className={`cursor-target group relative overflow-hidden rounded-[28px] border p-7 backdrop-blur-md transition-all duration-300 md:p-9 ${staggerClass} ${
                        isActive
                          ? "border-[#e3f465]/70 bg-gradient-to-br from-[#26143d]/90 via-[#160b26]/95 to-[#0e0718]/95"
                          : "border-white/12 bg-white/[0.035] hover:border-[#e3f465]/40 hover:bg-white/[0.06]"
                      }`}
                    >
                      {/* Giant Decorative Step Watermark */}
                      <span
                        aria-hidden="true"
                        className={`${jersey10.className} pointer-events-none absolute right-6 top-3 select-none text-7xl leading-none transition-colors duration-300 md:text-7xl ${
                          isActive
                            ? "text-[#e3f465]/20"
                            : "text-white/[0.06] group-hover:text-white/10"
                        }`}
                      >
                        0{index + 1}
                      </span>

                      <div className="relative z-10 flex flex-col gap-3 pr-12">
                        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#e3f465] md:text-base">
                          {item.institution}
                        </p>

                        <h3
                          className={`${kronaOne.className} text-lg leading-snug text-white md:text-2xl`}
                        >
                          {item.description}
                        </h3>
                      </div>
                    </article>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      <section>
        <div
          ref={testimonialsRef}
          id="projects"
          className="relative h-[100dvh] min-h-[100dvh] max-h-[100dvh] w-full overflow-hidden"
        >
          <AnimatedTestimonials testimonials={testimonials} />
        </div>

        <div
          ref={circularCarouselRef}
          id="hackathons"
          className="relative flex h-[100dvh] min-h-[100dvh] max-h-[100dvh] w-full items-center justify-center overflow-hidden"
        >
          <CircularCarousel
            {...({} as any)}
            items={techItems}
            preset="panorama"
            intro="rise"
            cardWidth={220}
            aspectRatio={1}
            speed={14}
            captions={true}
            gap={25}
            autoplay="drift"
            direction="left"
            momentum={0.6}
            snap
            pauseOnHover
            focusOnClick
            draggable
            parallax={0.3}
            stretch={0.5}
            cornerRadius={12}
          />
        </div>

        {/* CONTACT ME */}
        <div
          ref={contactRef}
          id="contact"
          className={`contact-me relative flex h-[100dvh] min-h-[100dvh] max-h-[100dvh] w-full items-center justify-center overflow-hidden bg-rgba[255,255,255,0] px-6 py-12 md:px-12 ${outfit.className}`}
        >
          {/* AEROSHARDS BACKGROUND */}
          <div className="pointer-events-none absolute inset-0 z-0 h-full w-full">
            <AeroShards
              shardColor="#896ABD"
              accentColor="#A855F7"
              backgroundColor="transparent"
              lightMode={false}
              placement="full"
              material="glass"
              count={1300}
              shardSize={1}
              spread={1}
              twist={1}
              billow={1}
              speed={1}
              scale={1}
              depthOfField={0.75}
              glow={0.35}
              grain={0.06}
              vignette={0.3}
              intro={true}
              mouseInteraction={true}
              mouseStrength={0.6}
              markers="plus"
              pulseOnClick={true}
              holdToGather={true}
              parallax={0.5}
              paused={false}
              dpr={2}
              className="h-full w-full"
            />
          </div>

          {/* CONTACT PANEL */}
          <div
            className={`contact-panel relative z-10 w-full max-w-3xl rounded-[32px] border border-white/15 bg-[#0d0818]/65 p-8 backdrop-blur-xl transition-all duration-700 ease-out md:p-12 ${
              isContactVisible
                ? "translate-y-0 scale-100 opacity-100"
                : "translate-y-12 scale-95 opacity-0"
            }`}
          >
            <div className="flex flex-col gap-3">
              <span
                className={`${jersey10.className} text-2xl tracking-widest text-yellow-400`}
              >
                LET&apos;S CONNECT
              </span>
              <h2
                className={`${kronaOne.className} text-3xl leading-tight text-white md:text-5xl`}
              >
                Contact Me
              </h2>
              <p className="max-w-xl text-sm text-white/70 md:text-base">
                Open for collaborations, hackathon teams, and software
                engineering opportunities.
              </p>
            </div>

            {/* COPY INFO BAR */}
            <div className="mt-8">
              <p className="mb-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
                Copy Info
              </p>
              <div className="flex flex-col gap-3 rounded-2xl border border-white/15 bg-white/[0.04] p-3 sm:flex-row sm:items-center sm:justify-between sm:pl-5">
                <div className="flex items-center gap-3 overflow-hidden">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-transparent text-yellow-400">
                    <Mail className="h-5 w-5" />
                  </span>
                  <span className="truncate text-base font-medium text-white md:text-lg">
                    {CONTACT_EMAIL}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleCopyContact}
                  className="cursor-target inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-yellow-400 px-5 py-2.5 text-sm font-bold text-[#090611] transition-colors hover:bg-yellow-300"
                >
                  {copiedContact ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* GO TO LINKS */}
            <div className="mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
                Go To
              </p>
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                {CONTACT_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cursor-target group flex items-center justify-between rounded-2xl border border-white/15 bg-white/[0.04] p-4 transition-all duration-200 hover:border-yellow-400/70 hover:bg-white/[0.09]"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] text-white transition-colors group-hover:border-yellow-400/50 group-hover:text-yellow-400">
                        {link.icon === "github" && (
                          <IconBrandGithub className="h-6 w-6" />
                        )}
                        {link.icon === "devpost" && (
                          <IconCode className="h-6 w-6" />
                        )}
                        {link.icon === "linkedin" && (
                          <IconBrandLinkedin className="h-6 w-6" />
                        )}
                      </span>
                      <div className="flex flex-col">
                        <span className="text-base font-semibold text-white">
                          {link.label}
                        </span>
                        <span className="text-xs text-white/55">
                          {link.subtitle}
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-white/45 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-yellow-400" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
        {/* TECH STACK */}
        <div className="tech-stack-container transitioned transition-up stacks p-[10%]">
          <h1
            className={`${kronaOne.className} bg-[rgba(255,255,255,0.2)] mt-[7%] text-center text-4xl text-yellow-400 p-[20px] border border-white rounded-[30px]`}
          >
            Stack
          </h1>

          <div className="tech-stack-row-one">
            {/* GROUP 1 */}
            <div className="tech-stack-group">
              {/* Kotlin */}
              <div className="group shrink-0 w-fit h-auto bg-[rgba(255,255,255,0.2)] mt-[2%] text-center text-3xl text-white p-[24px] border border-white rounded-[30px]">
                <Image
                  src="/kotlin-logoreal.png"
                  alt="Kotlin"
                  width={200}
                  height={400}
                  className="w-[13vw] h-auto"
                />
                <h2 className="mt-[20px]">Kotlin</h2>
              </div>

              {/* HTML */}
              <div className="group shrink-0 w-fit h-auto bg-[rgba(255,255,255,0.2)] mt-[2%] text-center text-3xl text-white p-[24px] border border-white rounded-[30px]">
                <Image
                  src="/html-logo.png"
                  alt="HTML"
                  width={200}
                  height={400}
                  className="w-[13vw] h-auto"
                />
                <h2 className="mt-[20px]">HTML</h2>
              </div>

              {/* CSS */}
              <div className="group shrink-0 w-fit h-auto bg-[rgba(255,255,255,0.2)] mt-[2%] text-center text-3xl text-white p-[24px] border border-white rounded-[30px]">
                <Image
                  src="/css-logo.png"
                  alt="CSS"
                  width={200}
                  height={400}
                  className="w-[13vw] h-auto"
                />
                <h2 className="mt-[20px]">CSS</h2>
              </div>

              {/* JavaScript */}
              <div className="group shrink-0 w-fit h-auto bg-[rgba(255,255,255,0.2)] mt-[2%] text-center text-3xl text-white p-[24px] border border-white rounded-[30px]">
                <Image
                  src="/javascript-logo.png"
                  alt="JavaScript"
                  width={200}
                  height={400}
                  className="w-[13vw] h-auto"
                />
                <h2 className="mt-[20px]">JavaScript</h2>
              </div>

              {/* Python */}
              <div className="group shrink-0 w-fit h-auto bg-[rgba(255,255,255,0.2)] mt-[2%] text-center text-3xl text-white p-[24px] border border-white rounded-[30px]">
                <Image
                  src="/python-logo.png"
                  alt="Python"
                  width={200}
                  height={400}
                  className="w-[13vw] h-auto"
                />
                <h2 className="mt-[20px]">Python</h2>
              </div>

              {/* React */}
              <div className="group shrink-0 w-fit h-auto bg-[rgba(255,255,255,0.2)] mt-[2%] text-center text-3xl text-white p-[24px] border border-white rounded-[30px]">
                <Image
                  src="/react-logo.png"
                  alt="React"
                  width={200}
                  height={400}
                  className="w-[13vw] h-auto"
                />
                <h2 className="mt-[20px]">React</h2>
              </div>
            </div>

            {/* GROUP 2 — DUPLICATE */}
            <div className="tech-stack-group" aria-hidden="true">
              {/* Kotlin */}
              <div className="group shrink-0 w-fit h-auto bg-[rgba(255,255,255,0.2)] mt-[2%] text-center text-3xl text-white p-[24px] border border-white rounded-[30px]">
                <Image
                  src="/kotlin-logoreal.png"
                  alt="Kotlin"
                  width={200}
                  height={400}
                  className="w-[13vw] h-auto"
                />
                <h2 className="mt-[20px]">Kotlin</h2>
              </div>

              {/* HTML */}
              <div className="group shrink-0 w-fit h-auto bg-[rgba(255,255,255,0.2)] mt-[2%] text-center text-3xl text-white p-[24px] border border-white rounded-[30px]">
                <Image
                  src="/html-logo.png"
                  alt="HTML"
                  width={200}
                  height={400}
                  className="w-[13vw] h-auto"
                />
                <h2 className="mt-[20px]">HTML</h2>
              </div>

              {/* CSS */}
              <div className="group shrink-0 w-fit h-auto bg-[rgba(255,255,255,0.2)] mt-[2%] text-center text-3xl text-white p-[24px] border border-white rounded-[30px]">
                <Image
                  src="/css-logo.png"
                  alt="CSS"
                  width={200}
                  height={400}
                  className="w-[13vw] h-auto"
                />
                <h2 className="mt-[20px]">CSS</h2>
              </div>

              {/* JavaScript */}
              <div className="group shrink-0 w-fit h-auto bg-[rgba(255,255,255,0.2)] mt-[2%] text-center text-3xl text-white p-[24px] border border-white rounded-[30px]">
                <Image
                  src="/javascript-logo.png"
                  alt="JavaScript"
                  width={200}
                  height={400}
                  className="w-[13vw] h-auto"
                />
                <h2 className="mt-[20px]">JavaScript</h2>
              </div>

              {/* Python */}
              <div className="group shrink-0 w-fit h-auto bg-[rgba(255,255,255,0.2)] mt-[2%] text-center text-3xl text-white p-[24px] border border-white rounded-[30px]">
                <Image
                  src="/python-logo.png"
                  alt="Python"
                  width={200}
                  height={400}
                  className="w-[13vw] h-auto"
                />
                <h2 className="mt-[20px]">Python</h2>
              </div>

              {/* React */}
              <div className="group shrink-0 w-fit h-auto bg-[rgba(255,255,255,0.2)] mt-[2%] text-center text-3xl text-white p-[24px] border border-white rounded-[30px]">
                <Image
                  src="/react-logo.png"
                  alt="React"
                  width={200}
                  height={400}
                  className="w-[13vw] h-auto"
                />
                <h2 className="mt-[20px]">React</h2>
              </div>
            </div>
          </div>

          <div className="tech-stack-row-two">
            {/* GROUP 1 */}
            <div className="tech-stack-group">
              {/* Kotlin */}
              <div className="group shrink-0 w-fit h-auto bg-[rgba(255,255,255,0.2)] mt-[2%] text-center text-3xl text-white p-[24px] border border-white rounded-[30px]">
                <Image
                  src="/kotlin-logoreal.png"
                  alt="Kotlin"
                  width={200}
                  height={400}
                  className="w-[13vw] h-auto"
                />
                <h2 className="mt-[20px]">Kotlin</h2>
              </div>

              {/* HTML */}
              <div className="group shrink-0 w-fit h-auto bg-[rgba(255,255,255,0.2)] mt-[2%] text-center text-3xl text-white p-[24px] border border-white rounded-[30px]">
                <Image
                  src="/html-logo.png"
                  alt="HTML"
                  width={200}
                  height={400}
                  className="w-[13vw] h-auto"
                />
                <h2 className="mt-[20px]">HTML</h2>
              </div>

              {/* CSS */}
              <div className="group shrink-0 w-fit h-auto bg-[rgba(255,255,255,0.2)] mt-[2%] text-center text-3xl text-white p-[24px] border border-white rounded-[30px]">
                <Image
                  src="/css-logo.png"
                  alt="CSS"
                  width={200}
                  height={400}
                  className="w-[13vw] h-auto"
                />
                <h2 className="mt-[20px]">CSS</h2>
              </div>

              {/* JavaScript */}
              <div className="group shrink-0 w-fit h-auto bg-[rgba(255,255,255,0.2)] mt-[2%] text-center text-3xl text-white p-[24px] border border-white rounded-[30px]">
                <Image
                  src="/javascript-logo.png"
                  alt="JavaScript"
                  width={200}
                  height={400}
                  className="w-[13vw] h-auto"
                />
                <h2 className="mt-[20px]">JavaScript</h2>
              </div>

              {/* Python */}
              <div className="group shrink-0 w-fit h-auto bg-[rgba(255,255,255,0.2)] mt-[2%] text-center text-3xl text-white p-[24px] border border-white rounded-[30px]">
                <Image
                  src="/python-logo.png"
                  alt="Python"
                  width={200}
                  height={400}
                  className="w-[13vw] h-auto"
                />
                <h2 className="mt-[20px]">Python</h2>
              </div>

              {/* React */}
              <div className="group shrink-0 w-fit h-auto bg-[rgba(255,255,255,0.2)] mt-[2%] text-center text-3xl text-white p-[24px] border border-white rounded-[30px]">
                <Image
                  src="/react-logo.png"
                  alt="React"
                  width={200}
                  height={400}
                  className="w-[13vw] h-auto"
                />
                <h2 className="mt-[20px]">React</h2>
              </div>
            </div>

            {/* GROUP 2 — DUPLICATE */}
            <div className="tech-stack-group" aria-hidden="true">
              {/* Kotlin */}
              <div className="group shrink-0 w-fit h-auto bg-[rgba(255,255,255,0.2)] mt-[2%] text-center text-3xl text-white p-[24px] border border-white rounded-[30px]">
                <Image
                  src="/kotlin-logoreal.png"
                  alt="Kotlin"
                  width={200}
                  height={400}
                  className="w-[13vw] h-auto"
                />
                <h2 className="mt-[20px]">Kotlin</h2>
              </div>

              {/* HTML */}
              <div className="group shrink-0 w-fit h-auto bg-[rgba(255,255,255,0.2)] mt-[2%] text-center text-3xl text-white p-[24px] border border-white rounded-[30px]">
                <Image
                  src="/html-logo.png"
                  alt="HTML"
                  width={200}
                  height={400}
                  className="w-[13vw] h-auto"
                />
                <h2 className="mt-[20px]">HTML</h2>
              </div>

              {/* CSS */}
              <div className="group shrink-0 w-fit h-auto bg-[rgba(255,255,255,0.2)] mt-[2%] text-center text-3xl text-white p-[24px] border border-white rounded-[30px]">
                <Image
                  src="/css-logo.png"
                  alt="CSS"
                  width={200}
                  height={400}
                  className="w-[13vw] h-auto"
                />
                <h2 className="mt-[20px]">CSS</h2>
              </div>

              {/* JavaScript */}
              <div className="group shrink-0 w-fit h-auto bg-[rgba(255,255,255,0.2)] mt-[2%] text-center text-3xl text-white p-[24px] border border-white rounded-[30px]">
                <Image
                  src="/javascript-logo.png"
                  alt="JavaScript"
                  width={200}
                  height={400}
                  className="w-[13vw] h-auto"
                />
                <h2 className="mt-[20px]">JavaScript</h2>
              </div>

              {/* Python */}
              <div className="group shrink-0 w-fit h-auto bg-[rgba(255,255,255,0.2)] mt-[2%] text-center text-3xl text-white p-[24px] border border-white rounded-[30px]">
                <Image
                  src="/python-logo.png"
                  alt="Python"
                  width={200}
                  height={400}
                  className="w-[13vw] h-auto"
                />
                <h2 className="mt-[20px]">Python</h2>
              </div>

              {/* React */}
              <div className="group shrink-0 w-fit h-auto bg-[rgba(255,255,255,0.2)] mt-[2%] text-center text-3xl text-white p-[24px] border border-white rounded-[30px]">
                <Image
                  src="/react-logo.png"
                  alt="React"
                  width={200}
                  height={400}
                  className="w-[13vw] h-auto"
                />
                <h2 className="mt-[20px]">React</h2>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Main;
