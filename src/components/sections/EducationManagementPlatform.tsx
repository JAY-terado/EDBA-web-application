import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  Smartphone,
  Layers,
  ArrowRight,
  BookOpen,
  CalendarCheck,
  Bot,
  Bell,
  LayoutDashboard,
  Calendar,
} from "lucide-react";

interface SlideItem {
  id: number;
  title: string;
  category: string;
  tag: string;
  image: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
}

const SLIDES_DATA: SlideItem[] = [
  {
    id: 0,
    title: "Student & Parent Hub",
    category: "Overview",
    tag: "Quick Actions",
    image: "/Edba_Screens_WebP/Edba_Home.webp",
    icon: LayoutDashboard,
    description: "Daily timetable, notices, homework, leave requests and fee status in a unified dashboard.",
  },
  {
    id: 1,
    title: "Class Wall & Curriculum",
    category: "Academics",
    tag: "Subjects & Progress",
    image: "/Edba_Screens_WebP/Edba_Class_Wall.webp",
    icon: BookOpen,
    description: "Interactive chapter tracking, assigned educators, syllabus breakdown and study material.",
  },
  {
    id: 2,
    title: "Smart Attendance Tracking",
    category: "Attendance",
    tag: "Calendar View",
    image: "/Edba_Screens_WebP/Edba_Attendance.webp",
    icon: CalendarCheck,
    description: "Monthly calendar view with presence analytics, absent alerts, and instant leave requests.",
  },
  {
    id: 3,
    title: "EDBA AI Assistant",
    category: "AI Doubts",
    tag: "24/7 Tutor",
    image: "/Edba_Screens_WebP/Edba_Chatbot.webp",
    icon: Bot,
    description: "Instant doubt resolution, concept explanations, and personalized revision on demand.",
  },
  {
    id: 4,
    title: "Institutional Circulars & Notices",
    category: "Notices",
    tag: "Official Updates",
    image: "/Edba_Screens_WebP/Edba_Circulars.webp",
    icon: Bell,
    description: "Timely circulars, PTM alerts, fee payment tracking, and downloadable academic files.",
  },
  {
    id: 5,
    title: "Campus Events & Activities",
    category: "Events",
    tag: "School Life",
    image: "/Edba_Screens_WebP/Edba_Event_Details.webp",
    icon: Calendar,
    description: "Upcoming sports meets, annual exhibitions, venue details, and shared campus highlights.",
  },
];

export default function EducationManagementPlatform() {
  const [pos, setPos] = useState(0);

  // Drag tracking refs
  const isDraggingRef = useRef(false);
  const [isDragging, setIsDragging] = useState(false);
  const startXRef = useRef(0);
  const startPosRef = useRef(0);
  const lastXRef = useRef(0);
  const lastTimeRef = useRef(0);
  const velocityRef = useRef(0);
  const hasDraggedRef = useRef(false);

  // Autoplay control
  const [isHovered, setIsHovered] = useState(false);

  // Native integer pixel sizing (avoids parent CSS scale() & 3D texture flattening so Retina screens stay razor-sharp)
  const getStageMetrics = () => {
    if (typeof window === "undefined") {
      return { cardWidth: 244, cardHeight: 531, bottomOffset: 56, pedestalWidth: 920, pedestalHeight: 112, x1: 158, x2: 296, x3: 424 };
    }
    const w = window.innerWidth;
    const h = window.innerHeight;
    const isLandscape = w > h;

    if (w >= 900 && isLandscape && h <= 680) {
      return { cardWidth: 184, cardHeight: 400, bottomOffset: 42, pedestalWidth: 740, pedestalHeight: 92, x1: 124, x2: 232, x3: 332 };
    }
    if (w >= 900 && isLandscape && h <= 820) {
      return { cardWidth: 214, cardHeight: 466, bottomOffset: 48, pedestalWidth: 840, pedestalHeight: 102, x1: 142, x2: 266, x3: 380 };
    }
    if (w >= 1024) {
      return { cardWidth: 244, cardHeight: 531, bottomOffset: 56, pedestalWidth: 920, pedestalHeight: 112, x1: 158, x2: 296, x3: 424 };
    }
    if (w >= 640) {
      return { cardWidth: 218, cardHeight: 474, bottomOffset: 50, pedestalWidth: 720, pedestalHeight: 100, x1: 138, x2: 256, x3: 364 };
    }
    return { cardWidth: 184, cardHeight: 400, bottomOffset: 42, pedestalWidth: 500, pedestalHeight: 84, x1: 114, x2: 210, x3: 294 };
  };

  const [stageMetrics, setStageMetrics] = useState(getStageMetrics);

  useEffect(() => {
    const handleResize = () => setStageMetrics(getStageMetrics());
    window.addEventListener("resize", handleResize, { passive: true });
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const CARD_WIDTH = stageMetrics.cardWidth;
  const CARD_HEIGHT = stageMetrics.cardHeight;
  const TOTAL_SLIDES = SLIDES_DATA.length;
  const DRAG_SENSITIVITY = 200; // pixels of drag per slide

  // High-visibility crisp hand cursors (grab & grabbing)
  const DRAG_GRAB_CURSOR = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'><defs><filter id='s' x='-30%25' y='-30%25' width='160%25' height='160%25'><feDropShadow dx='0' dy='1.5' stdDeviation='1.5' flood-color='%23000000' flood-opacity='0.45'/></filter></defs><g filter='url(%23s)'><path d='M12.5 14.5V5a1.75 1.75 0 0 1 3.5 0v6.5h.5V3.5a1.75 1.75 0 0 1 3.5 0v8h.5V4.75a1.75 1.75 0 0 1 3.5 0v7.25h.5v-4.5a1.75 1.75 0 0 1 3.5 0v9.5c0 6-4 10.5-9.5 10.5h-1c-4.5 0-7.5-2.5-9-5.5l-3.5-5.5a2 2 0 0 1 3-2.5l3 2.5V14.5a1.75 1.75 0 0 1 2-1.75 1.75 1.75 0 0 1 1.5 1.75z' fill='%23ffffff' stroke='%230f172a' stroke-width='1.8' stroke-linejoin='round' stroke-linecap='round'/><line x1='16.5' y1='11.5' x2='16.5' y2='15.5' stroke='%230f172a' stroke-width='1.5' stroke-linecap='round'/><line x1='20.5' y1='12.75' x2='20.5' y2='16' stroke='%230f172a' stroke-width='1.5' stroke-linecap='round'/><line x1='24.5' y1='14' x2='24.5' y2='16.5' stroke='%230f172a' stroke-width='1.5' stroke-linecap='round'/></g></svg>") 14 14, grab`;
  const DRAG_GRABBING_CURSOR = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'><defs><filter id='s2' x='-30%25' y='-30%25' width='160%25' height='160%25'><feDropShadow dx='0' dy='1.5' stdDeviation='1.5' flood-color='%23000000' flood-opacity='0.45'/></filter></defs><g filter='url(%23s2)'><path d='M11 15a2 2 0 0 1 3.5-1 2 2 0 0 1 3.5 0 2 2 0 0 1 3.5 0 2 2 0 0 1 3.5 1.5v3.5c0 5-3.5 8.5-8.5 8.5h-1c-4.5 0-7-2.5-8.5-5l-2.5-3.5a2 2 0 0 1 3-2.5l2 2V15a2 2 0 0 1 1.5-1.5z' fill='%23ffffff' stroke='%230f172a' stroke-width='1.8' stroke-linejoin='round' stroke-linecap='round'/><path d='M14.5 14v4M18 14v4M21.5 15v3.5' stroke='%230f172a' stroke-width='1.5' stroke-linecap='round'/></g></svg>") 14 14, grabbing`;

  // Active slide index (0 to 5) calculated modularly from current pos
  const activeSlideIndex = ((Math.round(pos) % TOTAL_SLIDES) + TOTAL_SLIDES) % TOTAL_SLIDES;
  const currentSlide = SLIDES_DATA[activeSlideIndex];

  // --------------------------------------------------------------------------
  // Autoplay (Fluid & Pause on Interaction)
  // --------------------------------------------------------------------------
  useEffect(() => {
    if (isHovered || isDragging) return;

    const timer = setInterval(() => {
      setPos((prev) => Math.round(prev) + 1);
    }, 4200);

    return () => clearInterval(timer);
  }, [isHovered, isDragging]);

  // --------------------------------------------------------------------------
  // Navigation Handlers
  // --------------------------------------------------------------------------
  const handleStep = (direction: number) => {
    setPos((prev) => Math.round(prev) + direction);
  };

  const goToSlide = (targetIdx: number) => {
    setPos((prev) => {
      const currentActive = ((Math.round(prev) % TOTAL_SLIDES) + TOTAL_SLIDES) % TOTAL_SLIDES;
      let diff = targetIdx - currentActive;
      if (diff > TOTAL_SLIDES / 2) diff -= TOTAL_SLIDES;
      if (diff < -TOTAL_SLIDES / 2) diff += TOTAL_SLIDES;
      return Math.round(prev) + diff;
    });
  };

  // --------------------------------------------------------------------------
  // Drag / Swipe Pointer Handlers (Smooth 1:1 hardware tracking)
  // --------------------------------------------------------------------------
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;

    isDraggingRef.current = true;
    setIsDragging(true);
    hasDraggedRef.current = false;
    startXRef.current = e.clientX;
    startPosRef.current = pos;
    lastXRef.current = e.clientX;
    lastTimeRef.current = performance.now();
    velocityRef.current = 0;

    try {
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    } catch { }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;

    const deltaX = e.clientX - startXRef.current;
    if (Math.abs(deltaX) > 5) {
      hasDraggedRef.current = true;
    }

    const now = performance.now();
    const dt = now - lastTimeRef.current;
    if (dt > 0) {
      velocityRef.current = (e.clientX - lastXRef.current) / dt;
    }
    lastXRef.current = e.clientX;
    lastTimeRef.current = now;

    // Follow finger 1:1 in continuous motion
    const newPos = startPosRef.current - deltaX / DRAG_SENSITIVITY;
    setPos(newPos);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsDragging(false);

    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch { }

    const current = pos;
    const slideVelocity = -(velocityRef.current * 1000) / DRAG_SENSITIVITY;

    let target = Math.round(current);
    if (slideVelocity > 1.2) {
      target = Math.floor(current) + 1;
    } else if (slideVelocity < -1.2) {
      target = Math.ceil(current) - 1;
    }

    setPos(target);
  };

  const handleExploreMobile = () => {
    if (typeof window === "undefined") return;

    const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera || "";

    const isApple =
      /iPad|iPhone|iPod|Macintosh|Mac OS X/i.test(userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

    const iosUrl = "https://apps.apple.com/in/app/edba/id6747445951";
    const androidUrl = "https://play.google.com/store/apps/details?id=com.edba.app";

    if (isApple) {
      window.open(iosUrl, "_blank", "noopener,noreferrer");
    } else {
      window.open(androidUrl, "_blank", "noopener,noreferrer");
    }
  };

  // Generate 7 virtual slots around current position for infinite looping
  const centerK = Math.round(pos);
  const slots = [-3, -2, -1, 0, 1, 2, 3].map((offset) => centerK + offset);

  return (
    <section
      id="platform"
      className="scroll-mt-28 pt-10 pb-12 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24 smart-display-tight:py-10 nest-hub:py-8 bg-gradient-to-b from-[#f8fafc] via-white to-[#f8fafc] border-b border-slate-200/80 overflow-hidden relative select-none"
    >
      {/* Ambient background lighting */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] sm:w-[960px] h-[480px] sm:h-[620px] bg-[radial-gradient(ellipse_at_center,_rgba(56,189,248,0.20)_0%,_rgba(59,130,246,0.10)_40%,_transparent_72%)] blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* ========================================================= */}
        {/* SECTION HEADER                                            */}
        {/* ========================================================= */}
        <div className="text-center max-w-3xl lg:max-w-4xl mx-auto mb-4 sm:mb-8 nest-hub:mb-3">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {/* Unified Ecosystem Badge */}
            <div className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider text-blue-600 bg-blue-50/90 border border-blue-200/80 mb-2 sm:mb-2.5 shadow-2xs">
              <Layers className="w-3 h-3 text-blue-600" aria-hidden="true" />
              <span>Unified Ecosystem</span>
            </div>

            {/* Heading matching User Design */}
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl lg:text-[42px] leading-[1.15] text-slate-900 tracking-tight mb-2 sm:mb-3">
              Education Management{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500">
                Platform
              </span>
            </h2>

            {/* Subtitle cleanly balanced across exactly 2 lines */}
            <p className="text-slate-600 text-xs sm:text-sm lg:text-[15px] leading-relaxed max-w-4xl mx-auto font-normal px-2">
              EDBA brings attendance, academics, exams, fees, communication and administration together in one connected platform,<br className="hidden sm:inline" />
              {" "}so administrators, teachers, staff, students and parents get their work done with ease.
            </p>
          </motion.div>
        </div>

        {/* ========================================================= */}
        {/* 3D CIRCULAR CAROUSEL & STATIONARY IPHONE STAGE            */}
        {/* ========================================================= */}
        <div
          className="relative w-full max-w-[1280px] mx-auto h-[475px] sm:h-[560px] lg:h-[620px] stage-carousel-nest-hub flex items-center justify-center overflow-hidden cursor-hand-grab active:cursor-hand-grabbing select-none"
          style={{ touchAction: "pan-y", cursor: isDragging ? DRAG_GRABBING_CURSOR : DRAG_GRAB_CURSOR }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
          {/* Central Blue Aura Glow */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] sm:w-[680px] lg:w-[820px] h-[380px] sm:h-[520px] rounded-full pointer-events-none z-0"
            style={{
              background: "radial-gradient(circle, rgba(56,189,248,0.22) 0%, rgba(59,130,246,0.12) 40%, transparent 72%)",
            }}
          />


          {/* Unscaled Native-Resolution Container for 3D Stage, Stationary Frame & Cards */}
          <div className="relative w-full h-full flex items-end justify-center">

            {/* ========================================================= */}
            {/* 3D CYLINDRICAL STAGE / PEDESTAL (Lowest Layer: zIndex: 1)  */}
            {/* Pure mathematical 3D cylinder strictly under all images  */}
            {/* ========================================================= */}
            <div
              style={{
                zIndex: 1,
                width: `${stageMetrics.pedestalWidth}px`,
                height: `${stageMetrics.pedestalHeight}px`,
              }}
              className="absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none select-none flex items-end justify-center"
            >
              <svg
                viewBox="0 0 800 130"
                className="w-full h-full overflow-visible"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  {/* Diffuse ground shadow gradient */}
                  <radialGradient id="stageFloorGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#2563eb" stopOpacity="0.32" />
                    <stop offset="45%" stopColor="#1e40af" stopOpacity="0.14" />
                    <stop offset="100%" stopColor="#1e3a8a" stopOpacity="0" />
                  </radialGradient>

                  {/* Front cylinder wall horizontal shading */}
                  <linearGradient id="stageCylinderGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#c7dcf5" />
                    <stop offset="16%" stopColor="#e2eefb" />
                    <stop offset="50%" stopColor="#ffffff" />
                    <stop offset="84%" stopColor="#e2eefb" />
                    <stop offset="100%" stopColor="#c7dcf5" />
                  </linearGradient>

                  {/* Front cylinder wall vertical lighting */}
                  <linearGradient id="stageCylinderVert" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.3" />
                    <stop offset="25%" stopColor="#ffffff" stopOpacity="0.1" />
                    <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.45" />
                  </linearGradient>

                  {/* Top cap ellipse surface radial gradient */}
                  <radialGradient id="stageTopSurface" cx="50%" cy="35%" r="55%">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="55%" stopColor="#f3f8fe" />
                    <stop offset="88%" stopColor="#e1effd" />
                    <stop offset="100%" stopColor="#cfe3fb" />
                  </radialGradient>

                  {/* Contact Shadow & Glow Filters */}
                  <filter id="phoneShadowBlur" x="-30%" y="-50%" width="160%" height="200%">
                    <feGaussianBlur stdDeviation="5" />
                  </filter>
                  <filter id="phoneSharpBlur" x="-20%" y="-40%" width="140%" height="180%">
                    <feGaussianBlur stdDeviation="2.5" />
                  </filter>
                  <filter id="groundGlowBlur" x="-20%" y="-50%" width="140%" height="200%">
                    <feGaussianBlur stdDeviation="15" />
                  </filter>
                </defs>

                {/* Ground Ambient Floor Shadows */}
                <ellipse cx="400" cy="115" rx="380" ry="18" fill="url(#stageFloorGlow)" filter="url(#groundGlowBlur)" />
                <ellipse cx="400" cy="117" rx="320" ry="11" fill="#1e3a8a" fillOpacity="0.09" filter="url(#phoneShadowBlur)" />

                {/* Cylinder Front Wall (Vertical 3D Depth) */}
                <path
                  d="M 40 46 L 40 94 A 360 28 0 0 0 760 94 L 760 46 A 360 28 0 0 1 40 46 Z"
                  fill="url(#stageCylinderGrad)"
                />
                <path
                  d="M 40 46 L 40 94 A 360 28 0 0 0 760 94 L 760 46 A 360 28 0 0 1 40 46 Z"
                  fill="url(#stageCylinderVert)"
                />
                {/* Bottom Rim Contour */}
                <path
                  d="M 40 94 A 360 28 0 0 0 760 94"
                  stroke="#93c5fd"
                  strokeWidth="1.5"
                  strokeOpacity="0.6"
                />

                {/* Top Cap Ellipse Surface (Light & Porcelain Finish) */}
                <ellipse
                  cx="400"
                  cy="46"
                  rx="360"
                  ry="28"
                  fill="url(#stageTopSurface)"
                  stroke="rgba(255, 255, 255, 0.95)"
                  strokeWidth="2"
                />
                {/* Specular Inner Rim Glow */}
                <ellipse
                  cx="400"
                  cy="46"
                  rx="358"
                  ry="26.5"
                  fill="none"
                  stroke="rgba(191, 219, 254, 0.45)"
                  strokeWidth="1"
                />

                {/* Grounding Contact Shadow for the Center iPhone */}
                <ellipse
                  cx="400"
                  cy="66"
                  rx="135"
                  ry="7"
                  fill="#0f172a"
                  fillOpacity="0.22"
                  filter="url(#phoneShadowBlur)"
                />
                <ellipse
                  cx="400"
                  cy="65"
                  rx="100"
                  ry="3.5"
                  fill="#0f172a"
                  fillOpacity="0.32"
                  filter="url(#phoneSharpBlur)"
                />
              </svg>
            </div>

            {/* ========================================================= */}
            {/* STATIONARY CENTER IPHONE FRAME OVERLAY (Top Layer: z: 40) */}
            {/* Rests physically ON TOP of the stage surface              */}
            {/* ========================================================= */}
            <div
              style={{
                width: `${CARD_WIDTH + 14}px`,
                height: `${CARD_HEIGHT + 14}px`,
                bottom: `${stageMetrics.bottomOffset - 7}px`,
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 40,
              }}
              className="pointer-events-none absolute rounded-[34px] border-[7px] border-[#18191b] shadow-[0_28px_56px_-16px_rgba(15,23,42,0.40),0_12px_24px_-8px_rgba(37,99,235,0.25)] box-border bg-transparent"
            >
              {/* Metallic inner rim highlight */}
              <div className="absolute inset-0 rounded-[27px] border border-white/20 pointer-events-none" />

              {/* Hardware Side Buttons */}
              <div className="absolute -left-[9px] top-16 w-[3px] h-5 bg-[#2a2b2e] rounded-l-md" />
              <div className="absolute -left-[9px] top-26 w-[3px] h-8 bg-[#2a2b2e] rounded-l-md" />
              <div className="absolute -left-[9px] top-36 w-[3px] h-8 bg-[#2a2b2e] rounded-l-md" />
              <div className="absolute -right-[9px] top-26 w-[3px] h-12 bg-[#2a2b2e] rounded-r-md" />
            </div>

            {/* ========================================================= */}
            {/* CIRCULAR CARDS TRACK CONTAINER (Middle Layer: z: 20)      */}
            {/* Crisp planar 2D compositing preserves Retina HiDPI text   */}
            {/* ========================================================= */}
            <div
              className="relative w-full h-full flex items-end justify-center pointer-events-auto cursor-hand-grab active:cursor-hand-grabbing"
              style={{ zIndex: 20 }}
            >
              {slots.map((k) => {
                // Map virtual slot index to slide
                const slideIdx = ((k % TOTAL_SLIDES) + TOTAL_SLIDES) % TOTAL_SLIDES;
                const slide = SLIDES_DATA[slideIdx];

                // Continuous float distance from center
                const dist = k - pos;
                const absDist = Math.abs(dist);

                // Show cards up to 3 slots on each side
                if (absDist > 3.2) return null;

                const sign = dist < 0 ? -1 : 1;

                // Responsive curved X-offset
                let xPos = 0;
                if (absDist <= 1) {
                  xPos = sign * absDist * stageMetrics.x1;
                } else if (absDist <= 2) {
                  xPos = sign * (stageMetrics.x1 + (absDist - 1) * (stageMetrics.x2 - stageMetrics.x1));
                } else {
                  xPos = sign * (stageMetrics.x2 + (absDist - 2) * (stageMetrics.x3 - stageMetrics.x2));
                }

                // Gentle upward curve matching the circular orbit
                const yOffset = Math.round(-absDist * 6);

                // Smooth scale
                let scale = 1.0;
                if (absDist <= 1) {
                  scale = 1.0 - absDist * 0.07;
                } else if (absDist <= 2) {
                  scale = 0.93 - (absDist - 1) * 0.07;
                } else {
                  scale = Math.max(0.76, 0.86 - (absDist - 2) * 0.07);
                }

                // High-clarity opacity so side screens remain sharp and readable
                let opacity = 1.0;
                if (absDist <= 1) {
                  opacity = 1.0 - absDist * 0.02;
                } else if (absDist <= 2) {
                  opacity = 0.98 - (absDist - 1) * 0.05;
                } else {
                  opacity = Math.max(0, 0.93 - (absDist - 2) * 0.12);
                }

                const isCenter = absDist < 0.25;
                const isStationaryCenter = absDist < 0.01 && !isDragging;
                // Center card is Z-35; all cards are >= 10, strictly above stage (Z-1)
                const zIndex = isCenter ? 35 : Math.max(10, Math.round(28 - absDist * 6));

                // Pure 2D transform on stationary center card for maximum Retina HiDPI sharpness
                const cardTransform = isStationaryCenter
                  ? "translateX(-50%)"
                  : `translate(calc(-50% + ${Math.round(xPos)}px), ${yOffset}px) scale(${scale})`;

                return (
                  <div
                    key={k}
                    onClick={() => {
                      if (!hasDraggedRef.current && absDist > 0.25) {
                        setPos(k);
                      }
                    }}
                    style={{
                      width: `${CARD_WIDTH}px`,
                      height: `${CARD_HEIGHT}px`,
                      zIndex,
                      opacity,
                      bottom: `${stageMetrics.bottomOffset}px`,
                      left: "50%",
                      transform: cardTransform,
                      willChange: isDragging ? "transform, opacity" : "auto",
                      cursor: isDragging ? DRAG_GRABBING_CURSOR : DRAG_GRAB_CURSOR,
                      transition: isDragging
                        ? "none"
                        : "transform 600ms cubic-bezier(0.22, 1, 0.36, 1), opacity 600ms cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                    className={`absolute rounded-[27px] overflow-hidden transition-shadow duration-300 ${isCenter
                        ? "shadow-[0_20px_45px_-12px_rgba(15,23,42,0.25)] bg-[#18191b]"
                        : "shadow-[0_14px_32px_-8px_rgba(15,23,42,0.18)] border-[4px] border-white bg-white hover:opacity-100 cursor-hand-grab active:cursor-hand-grabbing"
                      }`}
                  >
                    {/* Phone Screen Image */}
                    <img
                      src={slide.image}
                      alt={slide.title}
                      width={941}
                      height={2048}
                      style={{ imageRendering: "auto" }}
                      className="w-full h-full object-cover select-none pointer-events-none rounded-[23px]"
                      loading="eager"
                      decoding="async"
                      draggable="false"
                    />
                  </div>
                );
              })}
            </div>

          </div>
        </div>

        {/* Mobile Swipe Cue */}
        <div className="flex md:hidden items-center justify-center gap-2 mt-4 text-xs font-semibold text-slate-500 select-none">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600" />
          </span>
          <span>Swipe or tap side phones to explore</span>
        </div>

        {/* ========================================================= */}
        {/* INTERACTIVE CONTROLS & PRIMARY CALL TO ACTION             */}
        {/* ========================================================= */}
        <div className="mt-5 sm:mt-8 nest-hub:mt-4 flex flex-col items-center text-center">
          {/* Interactive Screen Category Selector Pills - Stable fixed layout to prevent badge jumping */}
          <div className="grid grid-cols-3 sm:flex sm:flex-wrap items-center justify-center gap-1.5 sm:gap-2 w-full max-w-sm sm:max-w-xl mx-auto mb-4 px-2">
            {SLIDES_DATA.map((slide, idx) => {
              const isActive = activeSlideIndex === idx;
              const IconComp = slide.icon;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-semibold transition-colors duration-150 cursor-pointer select-none border ${
                    isActive
                      ? "bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/25"
                      : "bg-white text-slate-600 border-slate-200/90 hover:border-blue-300 hover:bg-blue-50/50"
                  }`}
                >
                  <IconComp className={`w-3.5 h-3.5 shrink-0 ${isActive ? "text-white" : "text-slate-400"}`} />
                  <span className="whitespace-nowrap">{slide.category}</span>
                </button>
              );
            })}
          </div>

          {/* Active Screen Details Description */}
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="flex flex-col items-center"
          >
            <p className="text-xs sm:text-sm text-slate-500 max-w-2xl lg:max-w-3xl mx-auto leading-relaxed mb-6 font-normal">
              {currentSlide.description}
            </p>
          </motion.div>

          {/* Primary Call to Action Button with Store Redirection */}
          <div>
            <button
              type="button"
              onClick={handleExploreMobile}
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl transition-all shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 cursor-pointer group active:scale-95"
            >
              <span>Explore Mobile App Experience</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
