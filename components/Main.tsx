"use client";

import CircularCarousel from "@/components/CircularCarousel";
import AeroShards from "@/components/AeroShards";
import FlipCard from "@/components/FlipCard";
import GhostFibers from "./GhostFibers";
import FluxLines from "./FluxLines";
import PatternWaves from "@/components/PatternWaves";
import ScrollStack, { ScrollStackItem } from "@/components/ScrollStack";
import TechText from "@/components/TechText";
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
import { ArrowUpRight, Check, Copy, Mail, Menu, X } from "lucide-react";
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

const NAV_LINKS = [
  { id: "academic", label: "Academic" },
  { id: "projects", label: "Projects" },
  { id: "hackathons", label: "Hackathons" },
  { id: "contact", label: "Contact" },
] as const;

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

  const [dragging, setDragging] = useState(false);
  const [copiedContact, setCopiedContact] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [isSmallScreen, setIsSmallScreen] = useState(false);

  // Track small screens (< 640px) for components sized via JS props
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const update = () => setIsSmallScreen(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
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
  const expertiseRef = useRef<HTMLDivElement | null>(null);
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
        setMobileNavOpen(false);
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

  // Unified auto-pull & lock for full-screen pages (Expertise, AnimatedTestimonials, CircularCarousel, Contact Me) at 55% visibility
  useEffect(() => {
    const sections = [
      expertiseRef.current,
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
    setMobileNavOpen(false);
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
          className={`fixed top-3 md:top-[30px] inset-x-0 z-[999] flex items-center justify-between px-4 py-3 text-lg md:px-7 md:py-6 md:text-2xl ${jersey10.className} bg-[rgba(255,255,255,0.5)] rounded-[24px] md:rounded-[40px] mx-3 md:mx-[50px] transition-transform duration-300 ease-in-out ${
            showNavbar ? "translate-y-0" : "-translate-y-[200%]"
          }`}
        >
          <div className="cursor-target logo flex justify-center items-center overflow-visible">
            <Image
              src="/fedo_herologo.png"
              alt="Logo"
              width={420}
              height={420}
              className="mr-2 w-12 md:w-20 h-auto shrink-0"
            />

            <p className="text-yellow-700 font-bold text-lg md:text-2xl mix-blend-mode: difference">
              Fedo<span className="text-yellow-500">Fauzan</span>
            </p>
          </div>

          {/* DESKTOP LINKS (lg+) */}
          <ul className="hidden lg:flex space-x-4 gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={(e) => handleNavScroll(e, link.id)}
                  className="cursor-target text-yellow-500 hover:text-yellow-300"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* MOBILE / TABLET MENU TOGGLE (< lg) */}
          <button
            type="button"
            aria-label={mobileNavOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileNavOpen}
            aria-controls="mobile-nav-menu"
            onClick={() => setMobileNavOpen((open) => !open)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-yellow-400 transition-colors hover:text-yellow-200 lg:hidden"
          >
            {mobileNavOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>

          {/* MOBILE / TABLET DROPDOWN (< lg) */}
          {mobileNavOpen && (
            <ul
              id="mobile-nav-menu"
              className="absolute inset-x-0 top-full mt-2 flex flex-col gap-1 rounded-[24px] border border-white/15 bg-[#0d0818]/90 p-3 backdrop-blur-xl lg:hidden"
            >
              {NAV_LINKS.map((link) => (
                <li key={`m-${link.id}`}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => handleNavScroll(e, link.id)}
                    className="block rounded-2xl px-4 py-3 text-xl text-yellow-400 transition-colors hover:bg-white/[0.06] hover:text-yellow-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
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
                        className={`${kronaOne.className} whitespace-nowrap text-3xl font-bold uppercase tracking-wider text-black sm:text-5xl md:text-7xl`}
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
                        className={`${kronaOne.className} whitespace-nowrap text-3xl font-bold uppercase tracking-wider text-black sm:text-5xl md:text-7xl`}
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
                        className={`${kronaOne.className} whitespace-nowrap text-3xl font-bold uppercase tracking-wider text-white [-webkit-text-stroke:1px_#000000] sm:text-5xl sm:[-webkit-text-stroke:1.5px_#000000] md:text-7xl`}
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
                        className={`${kronaOne.className} whitespace-nowrap text-3xl font-bold uppercase tracking-wider text-white [-webkit-text-stroke:1px_#000000] sm:text-5xl sm:[-webkit-text-stroke:1.5px_#000000] md:text-7xl`}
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
              className="hero-frame relative z-10 flex min-h-[100vh] w-full items-end justify-center overflow-hidden px-4 md:px-30"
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
                className="absolute z-10 bg-transparent p-[20px] text-5xl font-bold text-white justify-center sm:text-7xl md:text-8xl lg:justify-start lg:text-9xl mt-[20%] md:mt-[10%] lg:mt-[5%] rounded-[30px]"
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

      {/* EXPERTISE SECTION */}
      <div
        ref={expertiseRef}
        id="expertise"
        className="relative flex h-[100dvh] min-h-[100dvh] max-h-[100dvh] w-full flex-col items-center justify-center gap-5 mt-[15%] overflow-hidden bg-rgba[255,255,255,0] px-6 py-8 md:flex-row md:gap-12 md:py-16"
      >
        {/* FLUXLINES BACKGROUND */}
        <div className="pointer-events-none absolute inset-0 z-0 h-full w-full">
          <FluxLines
            colors={["#ffffff", "#160b26", "#a855f7"]}
            speed={0.5}
            scale={1.6}
            turbulence={1}
            fluidity={0.1}
            glow={2}
            flowDirection="down"
            mouseInteraction={true}
            clickSwirl={true}
            transparent={true}
            className="h-full w-full"
          />
        </div>

        <div className="relative z-10 flex flex-row items-center justify-center gap-8">
          <FlipCard
            front={
              <div className="flex h-full w-full flex-col justify-between p-7">
                <span
                  className={`${jersey10.className} text-2xl tracking-widest text-[#e3f465]`}
                >
                  01 / EXPERTISE
                </span>
                <Image
                  src="/webdev-logo.png"
                  alt="Web development logo"
                  width={isSmallScreen ? 210 : 320}
                  height={isSmallScreen ? 260 : 420}
                  className="rounded-lg object-cover"
                />
                <div>
                  <h3
                    className={`${kronaOne.className} text-2xl leading-snug text-white`}
                  >
                    Full-Stack Web
                  </h3>
                  <p className="mt-2 text-sm text-white/65">
                    Click or drag to flip
                  </p>
                </div>
              </div>
            }
            back={
              <div className="flex h-full w-full flex-col justify-start p-7">
                <span
                  className={`${jersey10.className} text-2xl tracking-widest text-[#e3f465]`}
                >
                  STACK &amp; FOCUS
                </span>
                <p
                  className={`${kronaOne.className} text-sm leading-relaxed text-white/85`}
                >
                  Building interactive, responsive, and production-ready web
                  applications with Next.js, React, TypeScript, Tailwind CSS,
                  and modern motion design independently from UI/UX, Front-end,
                  Back-end, to DataBase integration. All-in-one package.
                </p>
              </div>
            }
            axis="y"
            flipOnClick={true}
            draggable={true}
            tilt={true}
            tiltMax={12}
            glare={true}
            glareOpacity={0.22}
            hoverScale={1.03}
            width={isSmallScreen ? 210 : 320}
            height={isSmallScreen ? 260 : 420}
            radius={26}
            background="#160b26"
            color="#f5f5f5"
            shadow={true}
            ariaLabel="Full-Stack Web expertise card"
            className="cursor-target"
          />
        </div>
        <div className="relative z-10 flex flex-row items-center justify-center gap-8">
          <FlipCard
            front={
              <div className="flex h-full w-full flex-col justify-between p-7">
                <span
                  className={`${jersey10.className} text-2xl tracking-widest text-[#e3f465]`}
                >
                  02 / EXPERTISE
                </span>
                <Image
                  src="/mobile-dev-logo.png"
                  alt="Mobile development logo"
                  width={isSmallScreen ? 210 : 320}
                  height={isSmallScreen ? 260 : 420}
                  className="rounded-lg object-cover"
                />
                <div>
                  <h3
                    className={`${kronaOne.className} text-2xl leading-snug text-white`}
                  >
                    Full-Stack Mobile
                  </h3>
                  <p className="mt-2 text-sm text-white/65">
                    Click or drag to flip
                  </p>
                </div>
              </div>
            }
            back={
              <div className="flex h-full w-full flex-col justify-start p-7">
                <span
                  className={`${jersey10.className} text-2xl tracking-widest text-[#e3f465]`}
                >
                  STACK &amp; FOCUS
                </span>
                <p
                  className={`${kronaOne.className} text-sm leading-relaxed text-white/85`}
                >
                  Developing intuitive, modern, and production-ready Android
                  applications using Kotlin and XML, covering the entire mobile
                  development lifecycle independently, from UI/UX design and
                  front-end development to back-end services, API integration,
                  and database management.
                </p>
              </div>
            }
            axis="y"
            flipOnClick={true}
            draggable={true}
            tilt={true}
            tiltMax={12}
            glare={true}
            glareOpacity={0.22}
            hoverScale={1.03}
            width={isSmallScreen ? 210 : 320}
            height={isSmallScreen ? 260 : 420}
            radius={26}
            background="#160b26"
            color="#f5f5f5"
            shadow={true}
            ariaLabel="Mobile and AI expertise card"
            className="cursor-target"
          />
        </div>

        <div className="relative z-10 flex flex-row items-center justify-center gap-8">
          <FlipCard
            front={
              <div className="flex h-full w-full flex-col justify-between p-7">
                <span
                  className={`${jersey10.className} text-2xl tracking-widest text-[#e3f465]`}
                >
                  03 / EXPERTISE
                </span>
                <Image
                  src="/data-eng-logo.png"
                  alt="Data Engineering logo"
                  width={isSmallScreen ? 210 : 320}
                  height={isSmallScreen ? 260 : 420}
                  className="rounded-lg object-cover"
                />
                <div>
                  <h3
                    className={`${kronaOne.className} text-2xl leading-snug text-white`}
                  >
                    Data Engineering
                  </h3>
                  <p className="mt-2 text-sm text-white/65">
                    Click or drag to flip
                  </p>
                </div>
              </div>
            }
            back={
              <div className="flex h-full w-full flex-col justify-start p-7">
                <span
                  className={`${jersey10.className} text-2xl tracking-widest text-[#e3f465]`}
                >
                  STACK &amp; FOCUS
                </span>
                <p
                  className={`${kronaOne.className} text-sm leading-relaxed text-white/85`}
                >
                  Building and managing data pipelines and ETL workflows using
                  Python, SQL, and cloud-based data platforms, focusing on data
                  extraction, transformation, integration, and processing to
                  ensure data quality, consistency, and accessibility for
                  efficient analysis and data-driven applications.
                </p>
              </div>
            }
            axis="y"
            flipOnClick={true}
            draggable={true}
            tilt={true}
            tiltMax={12}
            glare={true}
            glareOpacity={0.22}
            hoverScale={1.03}
            width={isSmallScreen ? 210 : 320}
            height={isSmallScreen ? 260 : 420}
            radius={26}
            background="#160b26"
            color="#f5f5f5"
            shadow={true}
            ariaLabel="Mobile and AI expertise card"
            className="cursor-target"
          />
        </div>

        <div className="relative z-10 flex flex-row items-center justify-center gap-8">
          <FlipCard
            front={
              <div className="flex h-full w-full flex-col justify-between p-7">
                <span
                  className={`${jersey10.className} text-2xl tracking-widest text-[#e3f465]`}
                >
                  04 / EXPERTISE
                </span>
                <Image
                  src="/ai-eng-logo.png"
                  alt="AI Engineering logo"
                  width={isSmallScreen ? 210 : 320}
                  height={isSmallScreen ? 260 : 420}
                  className="rounded-lg object-cover"
                />
                <div>
                  <h3
                    className={`${kronaOne.className} text-2xl leading-snug text-white`}
                  >
                    AI Engineering
                  </h3>
                  <p className="mt-2 text-sm text-white/65">
                    Click or drag to flip
                  </p>
                </div>
              </div>
            }
            back={
              <div className="flex h-full w-full flex-col justify-start p-7">
                <span
                  className={`${jersey10.className} text-2xl tracking-widest text-[#e3f465]`}
                >
                  STACK &amp; FOCUS
                </span>
                <p
                  className={`${kronaOne.className} text-sm leading-relaxed text-white/85`}
                >
                  Building, training, and integrating AI models into practical
                  applications using Python, TensorFlow, and cloud-based machine
                  learning platforms, with a focus on developing, testing, and
                  deploying machine learning solutions to address real-world
                  problems.
                </p>
              </div>
            }
            axis="y"
            flipOnClick={true}
            draggable={true}
            tilt={true}
            tiltMax={12}
            glare={true}
            glareOpacity={0.22}
            hoverScale={1.03}
            width={isSmallScreen ? 210 : 320}
            height={isSmallScreen ? 260 : 420}
            radius={26}
            background="#160b26"
            color="#f5f5f5"
            shadow={true}
            ariaLabel="Mobile and AI expertise card"
            className="cursor-target"
          />
        </div>
      </div>
      {/* ACADEMIC HISTORY — SCROLL STACK */}
      <section
        id="academic"
        className={`relative w-full overflow-x-clip bg-[#0b0614] py-20 sm:py-28 md:py-36 ${outfit.className}`}
      >
        {/* Subtle architectural dot matrix */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:28px_28px] opacity-60"
        />

        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 md:px-10">
          <div className="mb-12 text-center md:mb-16">
            <span
              className={`${jersey10.className} text-2xl tracking-widest text-[#e3f465]`}
            >
              EDUCATION &amp; JOURNEY
            </span>
            <h2
              className={`${kronaOne.className} mt-2 text-3xl leading-tight text-white md:text-5xl`}
            >
              Academic History
            </h2>
          </div>

          <ScrollStack
            useWindowScroll={true}
            smoothScroll={false}
            itemDistance={100}
            itemStackDistance={28}
            stackPosition="18%"
            itemScale={0.04}
            baseScale={0.85}
            dimAmount={0.22}
            holdDistance={160}
          >
            {EXPERIENCE_ITEMS.map((item, index) => (
              <ScrollStackItem
                key={`academic-stack-${index}`}
                itemClassName="cursor-target relative overflow-hidden !h-auto min-h-[16rem] sm:min-h-[19rem] !rounded-[28px] border border-[#e3f465]/35 !bg-gradient-to-br from-[#26143d] via-[#160b26] to-[#0e0718] !p-7 sm:!p-10 md:!p-12 !text-white"
              >
                <span
                  aria-hidden="true"
                  className={`${jersey10.className} pointer-events-none absolute right-6 top-4 select-none text-7xl leading-none text-[#e3f465]/20 sm:text-8xl`}
                >
                  0{index + 1}
                </span>

                <div className="relative z-10 flex h-full flex-col justify-between gap-6 pr-12">
                  <span
                    className={`${jersey10.className} w-fit text-2xl tracking-widest text-[#e3f465]`}
                  >
                    0{index + 1} / 0{EXPERIENCE_ITEMS.length}
                  </span>

                  <div className="flex flex-col gap-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#e3f465] sm:text-sm md:text-base">
                      {item.institution}
                    </p>
                    <h3
                      className={`${kronaOne.className} text-lg leading-snug text-white sm:text-2xl md:text-3xl`}
                    >
                      {item.description}
                    </h3>
                  </div>
                </div>
              </ScrollStackItem>
            ))}
          </ScrollStack>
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
            cardWidth={isSmallScreen ? 150 : 220}
            aspectRatio={1}
            speed={14}
            captions={true}
            gap={isSmallScreen ? 16 : 25}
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
          className={`contact-me relative flex h-[100dvh] min-h-[100dvh] max-h-[100dvh] w-full items-center justify-center overflow-hidden bg-rgba[255,255,255,0] px-4 py-6 sm:px-6 md:px-12 md:py-12 ${outfit.className}`}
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
            className={`contact-panel relative z-10 max-h-full w-full max-w-3xl overflow-y-auto rounded-[24px] border border-white/15 bg-[#000000]/65 p-5 transition-all duration-700 ease-out sm:rounded-[32px] sm:p-8 md:p-12 ${
              isContactVisible
                ? "translate-x-0 scale-100 opacity-100"
                : "translate-x-22 scale-85 opacity-0"
            }`}
          >
            <div className="flex flex-col gap-3">
              <span
                className={`${jersey10.className} text-2xl tracking-widest text-yellow-400`}
              >
                LET&apos;S CONNECT
              </span>
              <h2
                className={`${kronaOne.className} text-2xl leading-tight text-white sm:text-3xl md:text-5xl`}
              >
                Contact Me
              </h2>
              <p className="max-w-xl text-sm text-white/70 md:text-base">
                Open for collaborations, hackathon teams, and software
                engineering opportunities.
              </p>
            </div>

            {/* COPY INFO BAR */}
            <div className="mt-5 sm:mt-8">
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
            <div className="mt-5 sm:mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
                Go To
              </p>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3.5">
                {CONTACT_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cursor-target group flex items-center justify-between rounded-2xl border border-white/15 bg-white/[0.04] p-3 transition-all duration-200 hover:border-yellow-400/70 hover:bg-white/[0.09] sm:p-4"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] text-white transition-colors group-hover:border-yellow-400/50 group-hover:text-yellow-400 sm:h-11 sm:w-11">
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
          <div className="mx-auto mt-[7%] h-[110px] w-[80%] sm:h-[150px] sm:w-[55%] md:h-[190px] md:w-[40%] lg:h-[220px] lg:w-[30%]">
            <TechText
              text="Stack"
              fontFamily={kronaOne.style.fontFamily}
              fontSize={isSmallScreen ? 72 : 130}
              color="#cbfa5e"
              accentColor="#000000"
              align="center"
            />
          </div>

          <div className="tech-stack-row-one">
            {/* GROUP 1 */}
            <div className="tech-stack-group">
              {/* Kotlin */}
              <div className="group shrink-0 w-fit h-auto bg-[rgba(255,255,255,0.2)] mt-[2%] text-center text-lg text-white p-3 border border-gray rounded-[20px] md:text-3xl md:p-[24px] md:rounded-[30px]">
                <Image
                  src="/kotlin-logoreal.png"
                  alt="Kotlin"
                  width={200}
                  height={400}
                  className="w-[22vw] h-auto md:w-[13vw]"
                />
              </div>

              {/* HTML */}
              <div className="group shrink-0 w-fit h-auto bg-[rgba(255,255,255,0.2)] mt-[2%] text-center text-lg text-white p-3 border border-white rounded-[20px] md:text-3xl md:p-[24px] md:rounded-[30px]">
                <Image
                  src="/html-logo.png"
                  alt="HTML"
                  width={200}
                  height={400}
                  className="w-[22vw] h-auto md:w-[13vw]"
                />
              </div>

              {/* CSS */}
              <div className="group shrink-0 w-fit h-auto bg-[rgba(255,255,255,0.2)] mt-[2%] text-center text-lg text-white p-3 border border-white rounded-[20px] md:text-3xl md:p-[24px] md:rounded-[30px]">
                <Image
                  src="/css-logo.png"
                  alt="CSS"
                  width={200}
                  height={400}
                  className="w-[22vw] h-auto md:w-[13vw]"
                />
              </div>

              {/* JavaScript */}
              <div className="group shrink-0 w-fit h-auto bg-[rgba(255,255,255,0.2)] mt-[2%] text-center text-lg text-white p-3 border border-white rounded-[20px] md:text-3xl md:p-[24px] md:rounded-[30px]">
                <Image
                  src="/javascript-logo.png"
                  alt="JavaScript"
                  width={200}
                  height={400}
                  className="w-[22vw] h-auto md:w-[13vw]"
                />
              </div>

              {/* Python */}
              <div className="group shrink-0 w-fit h-auto bg-[rgba(255,255,255,0.2)] mt-[2%] text-center text-lg text-white p-3 border border-white rounded-[20px] md:text-3xl md:p-[24px] md:rounded-[30px]">
                <Image
                  src="/python-logo.png"
                  alt="Python"
                  width={200}
                  height={400}
                  className="w-[22vw] h-auto md:w-[13vw]"
                />
              </div>

              {/* React */}
              <div className="group shrink-0 w-fit h-auto bg-[rgba(255,255,255,0.2)] mt-[2%] text-center text-lg text-white p-3 border border-white rounded-[20px] md:text-3xl md:p-[24px] md:rounded-[30px]">
                <Image
                  src="/react-logo.png"
                  alt="React"
                  width={200}
                  height={400}
                  className="w-[22vw] h-auto md:w-[13vw]"
                />
              </div>
            </div>

            {/* GROUP 2 — DUPLICATE */}
            <div className="tech-stack-group" aria-hidden="true">
              {/* Kotlin */}
              <div className="group shrink-0 w-fit h-auto bg-[rgba(255,255,255,0.2)] mt-[2%] text-center text-lg text-white p-3 border border-white rounded-[20px] md:text-3xl md:p-[24px] md:rounded-[30px]">
                <Image
                  src="/kotlin-logoreal.png"
                  alt="Kotlin"
                  width={200}
                  height={400}
                  className="w-[22vw] h-auto md:w-[13vw]"
                />
              </div>

              {/* HTML */}
              <div className="group shrink-0 w-fit h-auto bg-[rgba(255,255,255,0.2)] mt-[2%] text-center text-lg text-white p-3 border border-white rounded-[20px] md:text-3xl md:p-[24px] md:rounded-[30px]">
                <Image
                  src="/html-logo.png"
                  alt="HTML"
                  width={200}
                  height={400}
                  className="w-[22vw] h-auto md:w-[13vw]"
                />
              </div>

              {/* CSS */}
              <div className="group shrink-0 w-fit h-auto bg-[rgba(255,255,255,0.2)] mt-[2%] text-center text-lg text-white p-3 border border-white rounded-[20px] md:text-3xl md:p-[24px] md:rounded-[30px]">
                <Image
                  src="/css-logo.png"
                  alt="CSS"
                  width={200}
                  height={400}
                  className="w-[22vw] h-auto md:w-[13vw]"
                />
              </div>

              {/* JavaScript */}
              <div className="group shrink-0 w-fit h-auto bg-[rgba(255,255,255,0.2)] mt-[2%] text-center text-lg text-white p-3 border border-white rounded-[20px] md:text-3xl md:p-[24px] md:rounded-[30px]">
                <Image
                  src="/javascript-logo.png"
                  alt="JavaScript"
                  width={200}
                  height={400}
                  className="w-[22vw] h-auto md:w-[13vw]"
                />
              </div>

              {/* Python */}
              <div className="group shrink-0 w-fit h-auto bg-[rgba(255,255,255,0.2)] mt-[2%] text-center text-lg text-white p-3 border border-white rounded-[20px] md:text-3xl md:p-[24px] md:rounded-[30px]">
                <Image
                  src="/python-logo.png"
                  alt="Python"
                  width={200}
                  height={400}
                  className="w-[22vw] h-auto md:w-[13vw]"
                />
              </div>

              {/* React */}
              <div className="group shrink-0 w-fit h-auto bg-[rgba(255,255,255,0.2)] mt-[2%] text-center text-lg text-white p-3 border border-white rounded-[20px] md:text-3xl md:p-[24px] md:rounded-[30px]">
                <Image
                  src="/react-logo.png"
                  alt="React"
                  width={200}
                  height={400}
                  className="w-[22vw] h-auto md:w-[13vw]"
                />
              </div>
            </div>
          </div>

          <div className="tech-stack-row-two">
            {/* GROUP 1 */}
            <div className="tech-stack-group">
              {/* Kotlin */}
              <div className="group shrink-0 w-fit h-auto bg-[rgba(255,255,255,0.2)] mt-[2%] text-center text-lg text-white p-3 border border-white rounded-[20px] md:text-3xl md:p-[24px] md:rounded-[30px]">
                <Image
                  src="/kotlin-logoreal.png"
                  alt="Kotlin"
                  width={200}
                  height={400}
                  className="w-[22vw] h-auto md:w-[13vw]"
                />
              </div>

              {/* HTML */}
              <div className="group shrink-0 w-fit h-auto bg-[rgba(255,255,255,0.2)] mt-[2%] text-center text-lg text-white p-3 border border-white rounded-[20px] md:text-3xl md:p-[24px] md:rounded-[30px]">
                <Image
                  src="/html-logo.png"
                  alt="HTML"
                  width={200}
                  height={400}
                  className="w-[22vw] h-auto md:w-[13vw]"
                />
              </div>

              {/* CSS */}
              <div className="group shrink-0 w-fit h-auto bg-[rgba(255,255,255,0.2)] mt-[2%] text-center text-lg text-white p-3 border border-white rounded-[20px] md:text-3xl md:p-[24px] md:rounded-[30px]">
                <Image
                  src="/css-logo.png"
                  alt="CSS"
                  width={200}
                  height={400}
                  className="w-[22vw] h-auto md:w-[13vw]"
                />
              </div>

              {/* JavaScript */}
              <div className="group shrink-0 w-fit h-auto bg-[rgba(255,255,255,0.2)] mt-[2%] text-center text-lg text-white p-3 border border-white rounded-[20px] md:text-3xl md:p-[24px] md:rounded-[30px]">
                <Image
                  src="/javascript-logo.png"
                  alt="JavaScript"
                  width={200}
                  height={400}
                  className="w-[22vw] h-auto md:w-[13vw]"
                />
              </div>

              {/* Python */}
              <div className="group shrink-0 w-fit h-auto bg-[rgba(255,255,255,0.2)] mt-[2%] text-center text-lg text-white p-3 border border-white rounded-[20px] md:text-3xl md:p-[24px] md:rounded-[30px]">
                <Image
                  src="/python-logo.png"
                  alt="Python"
                  width={200}
                  height={400}
                  className="w-[22vw] h-auto md:w-[13vw]"
                />
              </div>

              {/* React */}
              <div className="group shrink-0 w-fit h-auto bg-[rgba(255,255,255,0.2)] mt-[2%] text-center text-lg text-white p-3 border border-white rounded-[20px] md:text-3xl md:p-[24px] md:rounded-[30px]">
                <Image
                  src="/react-logo.png"
                  alt="React"
                  width={200}
                  height={400}
                  className="w-[22vw] h-auto md:w-[13vw]"
                />
              </div>
            </div>

            {/* GROUP 2 — DUPLICATE */}
            <div className="tech-stack-group" aria-hidden="true">
              {/* Kotlin */}
              <div className="group shrink-0 w-fit h-auto bg-[rgba(255,255,255,0.2)] mt-[2%] text-center text-lg text-white p-3 border border-white rounded-[20px] md:text-3xl md:p-[24px] md:rounded-[30px]">
                <Image
                  src="/kotlin-logoreal.png"
                  alt="Kotlin"
                  width={200}
                  height={400}
                  className="w-[22vw] h-auto md:w-[13vw]"
                />
              </div>

              {/* HTML */}
              <div className="group shrink-0 w-fit h-auto bg-[rgba(255,255,255,0.2)] mt-[2%] text-center text-lg text-white p-3 border border-white rounded-[20px] md:text-3xl md:p-[24px] md:rounded-[30px]">
                <Image
                  src="/html-logo.png"
                  alt="HTML"
                  width={200}
                  height={400}
                  className="w-[22vw] h-auto md:w-[13vw]"
                />
              </div>

              {/* CSS */}
              <div className="group shrink-0 w-fit h-auto bg-[rgba(255,255,255,0.2)] mt-[2%] text-center text-lg text-white p-3 border border-white rounded-[20px] md:text-3xl md:p-[24px] md:rounded-[30px]">
                <Image
                  src="/css-logo.png"
                  alt="CSS"
                  width={200}
                  height={400}
                  className="w-[22vw] h-auto md:w-[13vw]"
                />
              </div>

              {/* JavaScript */}
              <div className="group shrink-0 w-fit h-auto bg-[rgba(255,255,255,0.2)] mt-[2%] text-center text-lg text-white p-3 border border-white rounded-[20px] md:text-3xl md:p-[24px] md:rounded-[30px]">
                <Image
                  src="/javascript-logo.png"
                  alt="JavaScript"
                  width={200}
                  height={400}
                  className="w-[22vw] h-auto md:w-[13vw]"
                />
              </div>

              {/* Python */}
              <div className="group shrink-0 w-fit h-auto bg-[rgba(255,255,255,0.2)] mt-[2%] text-center text-lg text-white p-3 border border-white rounded-[20px] md:text-3xl md:p-[24px] md:rounded-[30px]">
                <Image
                  src="/python-logo.png"
                  alt="Python"
                  width={200}
                  height={400}
                  className="w-[22vw] h-auto md:w-[13vw]"
                />
              </div>

              {/* React */}
              <div className="group shrink-0 w-fit h-auto bg-[rgba(255,255,255,0.2)] mt-[2%] text-center text-lg text-white p-3 border border-white rounded-[20px] md:text-3xl md:p-[24px] md:rounded-[30px]">
                <Image
                  src="/react-logo.png"
                  alt="React"
                  width={200}
                  height={400}
                  className="w-[22vw] h-auto md:w-[13vw]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Main;
