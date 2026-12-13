"use client"

import { SiteFooter } from "@/components/landing/site-footer"
import Link from "next/link"
import { useState, useEffect, useCallback } from "react"
import type React from "react"
import { ExtensionPopupMockup } from "@/components/landing/extension-popup-mockup"
import { ExtensionInstallGuide } from "@/components/landing/extension-install-guide"
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useSpring,
  useScroll, 
  useMotionValueEvent
} from "framer-motion"
import { useLenis } from "lenis/react"
import {
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  ArrowRight,
  UserCircle2,
  ScanSearch,
  Sparkles,
  SendHorizontal,
  MousePointerClick,
  FileEdit,
  ClipboardCheck,
  Check,
  LayoutGrid,
  Rocket,
  Zap,
} from "lucide-react"
import { useRouter } from "next/navigation"
import { findTemplate } from "@/lib/resume-templates"
import { SAMPLE_RESUME_DATA } from "@/lib/sample-resume-data"
import ResumePreview from "@/components/resume/resume-preview"

// Requires: npm install framer-motion lenis lucide-react
//           npm install ogl   (for GradientWaves)
// No longer used by this file, safe to leave in place or delete:
//   @/components/ui/depth-carousel (replaced by the card slider below)

const NAV_LINKS = [
  { label: "Templates", href: "#templates" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Extension", href: "#extension" },
]

const TEMPLATES = [
  {
    id: 1,
    name: "Clean Professional",
    tagline: "Corporate Ready",
    description:
      "A polished traditional layout for finance, HR, administration, operations, and management roles.",
    image: "/resume-templates/template1.jpg",
    tags: ["ATS-Safe", "Corporate", "Traditional Layout"],
  },
  {
    id: 2,
    name: "Modern Minimal",
    tagline: "Tech Forward",
    description:
      "A clean, modern format designed to put technical skills, projects, and measurable results first.",
    image: "/resume-templates/template2.jpg",
    tags: ["Tech Roles", "Minimal", "Project-Focused"],
  },
  {
    id: 3,
    name: "Global Remote",
    tagline: "Work Without Borders",
    description:
      "Designed for Filipino professionals applying to international remote companies and distributed teams.",
    image: "/resume-templates/template3.jpg",
    tags: ["Remote Ready", "Global Jobs", "Timezone Ready"],
  },
  {
    id: 4,
    name: "Fresh Graduate",
    tagline: "First Step",
    description:
      "Education and projects take center stage for graduates and applicants with limited professional experience.",
    image: "/resume-templates/template4.jpg",
    tags: ["Entry-Level", "Fresh Graduate", "Projects First"],
  },
  {
    id: 5,
    name: "BPO / Customer Service",
    tagline: "Shift Ready",
    description:
      "Built around customer service metrics, communication skills, availability, and measurable performance.",
    image: "/resume-templates/template5.jpg",
    tags: ["BPO", "CSAT Metrics", "Night Shift"],
  },
  {
    id: 6,
    name: "Creative Sidebar",
    tagline: "Stand Out",
    description:
      "A distinctive two-column design for marketing, communications, content, and creative professionals.",
    image: "/resume-templates/template6.jpg",
    tags: ["Creative", "Marketing", "Two Column"],
  },
  {
    id: 7,
    name: "Executive",
    tagline: "Leadership Focused",
    description:
      "A premium executive format emphasizing leadership, business impact, budgets, teams, and strategic results.",
    image: "/resume-templates/template7.jpg",
    tags: ["Executive", "Leadership", "Management"],
  },
  {
    id: 8,
    name: "Academic / Research",
    tagline: "Evidence Driven",
    description:
      "A structured academic layout for researchers, analysts, university applicants, and technical professionals.",
    image: "/resume-templates/template8.jpg",
    tags: ["Academic", "Research", "Data & Analytics"],
  },
];

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
    scale: 0.9,
    rotateY: direction > 0 ? 15 : -15,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    rotateY: 0,
    transition: { type: "spring" as const, stiffness: 300, damping: 30 },
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -300 : 300,
    opacity: 0,
    scale: 0.9,
    rotateY: direction > 0 ? -15 : 15,
    transition: { type: "spring" as const, stiffness: 300, damping: 30 },
  }),
}

// ---------------------------------------------------------------------------
// Nav — fixed, transitions from transparent to a solid/blurred bar once the
// user scrolls, matching the reference's behavior. Rendered as a sibling of
// <section>, not nested inside it — nesting a `position: fixed` element
// inside an `overflow-hidden` ancestor causes it to get visually clipped in
// most browsers, so it lives outside that boundary here.
// ---------------------------------------------------------------------------
function HeroNav() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [navHidden, setNavHidden] = useState(false)
  const router = useRouter()
  const lenis = useLenis()
  const prefersReducedMotion = useReducedMotion()

  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, "change", (latest) => {
    setNavHidden(latest > 80)
  })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const scrollToSection = useCallback(
    (href: string) => {
      const el = document.querySelector(href)
      if (el && lenis) {
        lenis.scrollTo(el as HTMLElement, { offset: -90 })
      }
      setMobileOpen(false)
    },
    [lenis],
  )

  return (
    <motion.nav
      initial={{ y: 0 }}
      animate={{ y: navHidden ? "-100%" : "0%" }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { duration: 0.3, ease: [0.22, 1, 0.36, 1] }
      }
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-[#EFF2F9]/90 backdrop-blur-md border-b border-[#1B2A4A]/8" : "bg-transparent"
      }`}
    >
      <div className="max-w-[1180px] mx-auto px-6 sm:px-7 py-4 flex items-center justify-between">
        
        <Link
          href="/"
          aria-label="Kursoha home"
          className="inline-flex items-center"
          onClick={() => {
            window.scrollTo({ top: 0, behavior: "smooth" })
            setMobileOpen(false)
          }}
        >
          <img src="/logo.svg" alt="Kursoha" className="h-15 w-auto" />
        </Link>

        <div className="hidden md:flex items-center gap-9">
          {NAV_LINKS.map((item) => (
            <button
              key={item.label}
              onClick={() => scrollToSection(item.href)}
              className="relative text-sm font-medium text-[#425066] hover:text-[#0F1E38] transition-colors after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-[#1170CD] after:transition-transform after:duration-300 hover:after:scale-x-100"
            >
              {item.label}
            </button>
          ))}
        </div>

        <button
          onClick={() => router.push("/login")}
          className="hidden md:inline-flex items-center gap-1.5 bg-[#1170CD] hover:bg-[#0F5FB3] text-white pl-5 pr-4 py-2.5 rounded-full font-semibold text-sm shadow-sm shadow-[#1170CD]/25 transition-colors"
        >
          Get started
          <ArrowRight className="w-4 h-4" />
        </button>

        <motion.button
          className="md:hidden p-2 text-[#0F1E38]"
          onClick={() => setMobileOpen(!mobileOpen)}
          whileTap={{ scale: 0.9 }}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          <AnimatePresence mode="wait">
            {mobileOpen ? (
              <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                <X className="w-5 h-5" />
              </motion.div>
            ) : (
              <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                <Menu className="w-5 h-5" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
            className="md:hidden bg-[#EFF2F9]/95 backdrop-blur-md border-t border-[#1B2A4A]/8 overflow-hidden"
          >
            <div className="px-6 py-4 space-y-4">
              {NAV_LINKS.map((item, i) => (
                <motion.button
                  key={item.label}
                  onClick={() => scrollToSection(item.href)}
                  className="block w-full text-left text-[#0F1E38] text-base font-medium py-2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  {item.label}
                </motion.button>
              ))}
              <motion.button
                onClick={() => {setMobileOpen(false)
                  router.push("/login")
                }}
                className="w-full bg-[#1170CD] text-white px-6 py-3 rounded-lg font-semibold text-sm mt-2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                Get started
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

// ---------------------------------------------------------------------------
// Template showcase — one resume template at a time, large and readable,
// with a pointer-tracked 3D tilt, slide transitions, chevron + dot navigation.
// Replaces the previous DepthCarousel.
// ---------------------------------------------------------------------------
function TemplateShowcase() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [[, direction], setPage] = useState([0, 0])
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)

  const prefersReducedMotion = useReducedMotion()
  const current = TEMPLATES[currentIndex]

  const router = useRouter()

  const currentMeta = findTemplate(`template${current.id}`)
  const isCurrentAvailable = !!currentMeta?.available
  const CurrentComponent = currentMeta?.Component

  const handleUseTemplate = (templateNumericId: number) => {
    router.push(`/onboarding?template=template${templateNumericId}`)
}

  // ---------------------------------------------------------------------------
  // 3D card tilt
  // ---------------------------------------------------------------------------

  const rotateX = useSpring(0, {
    stiffness: 150,
    damping: 20,
  })

  const rotateY = useSpring(0, {
    stiffness: 150,
    damping: 20,
  })

  const handleMouseMove = (
    e: React.MouseEvent<HTMLDivElement>,
  ) => {
    if (prefersReducedMotion) return

    const rect = e.currentTarget.getBoundingClientRect()

    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2

    const x =
      (e.clientX - centerX) / (rect.width / 2)

    const y =
      (e.clientY - centerY) / (rect.height / 2)

    rotateY.set(x * 5)
    rotateX.set(-y * 5)
  }

  const handleMouseLeave = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  // ---------------------------------------------------------------------------
  // Carousel navigation
  // ---------------------------------------------------------------------------

  const paginate = (newDirection: number) => {
    const newIndex =
      (currentIndex +
        newDirection +
        TEMPLATES.length) %
      TEMPLATES.length

    setCurrentIndex(newIndex)
    setPage([newIndex, newDirection])
  }

  const goToTemplate = (index: number) => {
    if (index === currentIndex) return

    const newDirection =
      index > currentIndex ? 1 : -1

    setCurrentIndex(index)
    setPage([index, newDirection])
  }

  // ---------------------------------------------------------------------------
  // Preview controls
  // ---------------------------------------------------------------------------

  const openPreview = () => {
    setIsPreviewOpen(true)
  }

  const closePreview = () => {
    setIsPreviewOpen(false)
  }

  // ---------------------------------------------------------------------------
  // Close preview with Escape
  // ---------------------------------------------------------------------------

  useEffect(() => {
    if (!isPreviewOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closePreview()
      }
    }

    window.addEventListener("keydown", handleKeyDown)

    return () => {
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [isPreviewOpen])

  // ---------------------------------------------------------------------------
  // Prevent page scrolling while preview is open
  // ---------------------------------------------------------------------------

  useEffect(() => {
    if (!isPreviewOpen) return

    const previousOverflow = document.body.style.overflow

    document.body.style.overflow = "hidden"

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isPreviewOpen])

  return (
    <>
      {/* ===================================================================== */}
      {/* TEMPLATE SHOWCASE                                                     */}
      {/* ===================================================================== */}

      <div className="relative">
        <div className="flex items-center justify-center gap-4">

          {/* ----------------------------------------------------------------- */}
          {/* DESKTOP PREVIOUS BUTTON                                           */}
          {/* ----------------------------------------------------------------- */}

          <motion.button
            onClick={() => paginate(-1)}
            className="
              hidden md:flex
              w-11 h-11 shrink-0
              rounded-full
              border-2 border-[#0F1E38]/15
              items-center justify-center
              text-[#0F1E38]
              hover:bg-[#0F1E38]
              hover:text-white
              hover:border-[#0F1E38]
              transition-colors
            "
            whileHover={
              prefersReducedMotion
                ? undefined
                : {
                    scale: 1.1,
                    rotate: -5,
                  }
            }
            whileTap={
              prefersReducedMotion
                ? undefined
                : { scale: 0.9 }
            }
            transition={{
              type: "spring",
              stiffness: 400,
              damping: 17,
            }}
            aria-label="Previous template"
          >
            <ChevronLeft className="w-5 h-5" />
          </motion.button>

          {/* ----------------------------------------------------------------- */}
          {/* TEMPLATE CARD                                                     */}
          {/* ----------------------------------------------------------------- */}

          <AnimatePresence
            mode="wait"
            custom={direction}
          >
            <motion.div
              key={current.id}
              custom={direction}
              variants={
                prefersReducedMotion
                  ? undefined
                  : slideVariants
              }
              initial={
                prefersReducedMotion
                  ? undefined
                  : "enter"
              }
              animate={
                prefersReducedMotion
                  ? undefined
                  : "center"
              }
              exit={
                prefersReducedMotion
                  ? undefined
                  : "exit"
              }
              className="relative w-full max-w-3xl"
              style={{
                perspective: 1000,
              }}
            >
              <motion.div
                className="
                  bg-white
                  rounded-3xl
                  p-6 sm:p-8
                  border-2
                  border-[#1B2A4A]/8
                  shadow-xl
                "
                style={
                  prefersReducedMotion
                    ? undefined
                    : {
                        rotateX,
                        rotateY,
                        transformStyle: "preserve-3d",
                      }
                }
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
              >
                <div className="grid sm:grid-cols-2 gap-6 items-center">

                  {/* ========================================================= */}
                  {/* CLICKABLE RESUME PREVIEW                                  */}
                  {/* ========================================================= */}

                  <motion.button
                    type="button"
                    onClick={openPreview}
                    className="
                      relative
                      aspect-[3/4]
                      rounded-xl
                      overflow-hidden
                      bg-[#F3F6FB]
                      group
                      cursor-zoom-in
                      text-left
                      focus:outline-none
                      focus-visible:ring-4
                      focus-visible:ring-[#1170CD]/30
                    "
                    whileHover={
                      prefersReducedMotion
                        ? undefined
                        : {
                            scale: 1.03,
                          }
                    }
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 20,
                    }}
                    aria-label={`Preview ${current.name} resume template`}
                  >
                    <img
                      src={current.image}
                      alt={`${current.name} resume template`}
                      className="
                        absolute
                        inset-0
                        w-full
                        h-full
                        object-cover
                      "
                    />

                    {/* Hover overlay */}
                    <div
                      className="
                        absolute
                        inset-0
                        bg-[#0F1E38]/0
                        group-hover:bg-[#0F1E38]/35
                        transition-colors
                        duration-300
                        flex
                        items-center
                        justify-center
                      "
                    >
                      <div
                        className="
                          px-4 py-2
                          rounded-full
                          bg-white/95
                          backdrop-blur-sm
                          text-[#0F1E38]
                          text-sm
                          font-semibold
                          shadow-lg
                          opacity-0
                          group-hover:opacity-100
                          translate-y-2
                          group-hover:translate-y-0
                          transition-all
                          duration-300
                        "
                      >
                        Click to preview
                      </div>
                    </div>
                  </motion.button>

                  {/* ========================================================= */}
                  {/* TEMPLATE INFORMATION                                      */}
                  {/* ========================================================= */}

                  <div className="space-y-3">
                    <div>
                      <motion.span
                        className="
                          text-[#1170CD]
                          text-xs
                          font-semibold
                          tracking-[0.15em]
                          uppercase
                        "
                        initial={{
                          opacity: 0,
                          x: -20,
                        }}
                        animate={{
                          opacity: 1,
                          x: 0,
                        }}
                        transition={{
                          delay: 0.2,
                        }}
                      >
                        {current.tagline}
                      </motion.span>

                      <motion.h3
                        className="
                          text-2xl
                          sm:text-3xl
                          font-bold
                          text-[#0F1E38]
                          tracking-tight
                          mt-1
                        "
                        initial={{
                          opacity: 0,
                          y: 20,
                        }}
                        animate={{
                          opacity: 1,
                          y: 0,
                        }}
                        transition={{
                          delay: 0.3,
                          type: "spring",
                          stiffness: 100,
                        }}
                      >
                        {current.name}
                      </motion.h3>
                    </div>

                    <motion.p
                      className="
                        text-sm
                        text-[#425066]
                        leading-relaxed
                      "
                      initial={{
                        opacity: 0,
                      }}
                      animate={{
                        opacity: 1,
                      }}
                      transition={{
                        delay: 0.4,
                      }}
                    >
                      {current.description}
                    </motion.p>

                    <motion.div
                      className="
                        flex
                        flex-wrap
                        gap-2
                      "
                      initial={{
                        opacity: 0,
                      }}
                      animate={{
                        opacity: 1,
                      }}
                      transition={{
                        delay: 0.5,
                      }}
                    >
                      {current.tags.map((tag) => (
                        <span
                          key={tag}
                          className="
                            px-2.5 py-1
                            bg-[#1170CD]/8
                            rounded-full
                            text-xs
                            font-medium
                            text-[#1170CD]
                          "
                        >
                          {tag}
                        </span>
                      ))}
                    </motion.div>

                    <motion.button
                      onClick={() =>
                        isCurrentAvailable && handleUseTemplate(current.id)
                      }
                      disabled={!isCurrentAvailable}
                      className={`px-5 py-2.5 rounded-lg font-semibold text-sm w-full sm:w-auto relative overflow-hidden mt-2 ${
                        isCurrentAvailable
                          ? "bg-[#1170CD] text-white"
                          : "bg-[#1B2A4A]/10 text-[#6B7A90] cursor-not-allowed"
                      }`}
                      whileHover={
                        prefersReducedMotion || !isCurrentAvailable
                          ? undefined
                          : { scale: 1.02 }
                      }
                      whileTap={
                        prefersReducedMotion || !isCurrentAvailable
                          ? undefined
                          : { scale: 0.98 }
                      }
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 17,
                      }}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      {isCurrentAvailable && (
                        <motion.span
                          className="absolute inset-0 bg-white/20"
                          initial={{ x: "-100%" }}
                          whileHover={{ x: "100%" }}
                          transition={{ duration: 0.5 }}
                        />
                      )}

                      <span className="relative z-10">
                        {isCurrentAvailable
                          ? "Use this template"
                          : "Coming soon"}
                      </span>
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* ----------------------------------------------------------------- */}
          {/* DESKTOP NEXT BUTTON                                               */}
          {/* ----------------------------------------------------------------- */}

          <motion.button
            onClick={() => paginate(1)}
            className="
              hidden md:flex
              w-11 h-11 shrink-0
              rounded-full
              border-2 border-[#0F1E38]/15
              items-center justify-center
              text-[#0F1E38]
              hover:bg-[#0F1E38]
              hover:text-white
              hover:border-[#0F1E38]
              transition-colors
            "
            whileHover={
              prefersReducedMotion
                ? undefined
                : {
                    scale: 1.1,
                    rotate: 5,
                  }
            }
            whileTap={
              prefersReducedMotion
                ? undefined
                : { scale: 0.9 }
            }
            transition={{
              type: "spring",
              stiffness: 400,
              damping: 17,
            }}
            aria-label="Next template"
          >
            <ChevronRight className="w-5 h-5" />
          </motion.button>
        </div>

        {/* ================================================================= */}
        {/* MOBILE NAVIGATION                                                  */}
        {/* ================================================================= */}

        <div className="flex md:hidden justify-center gap-4 mt-5">
          <motion.button
            onClick={() => paginate(-1)}
            className="
              w-10 h-10
              rounded-full
              border-2 border-[#0F1E38]/15
              flex
              items-center
              justify-center
              text-[#0F1E38]
            "
            whileTap={{ scale: 0.9 }}
            aria-label="Previous template"
          >
            <ChevronLeft className="w-4 h-4" />
          </motion.button>

          <motion.button
            onClick={() => paginate(1)}
            className="
              w-10 h-10
              rounded-full
              border-2 border-[#0F1E38]/15
              flex
              items-center
              justify-center
              text-[#0F1E38]
            "
            whileTap={{ scale: 0.9 }}
            aria-label="Next template"
          >
            <ChevronRight className="w-4 h-4" />
          </motion.button>
        </div>

        {/* ================================================================= */}
        {/* DOT NAVIGATION                                                     */}
        {/* ================================================================= */}

        <div className="flex justify-center gap-2 mt-5">
          {TEMPLATES.map((tpl, index) => (
            <motion.button
              key={tpl.id}
              onClick={() => goToTemplate(index)}
              className="h-2 rounded-full"
              style={{
                backgroundColor:
                  index === currentIndex
                    ? "#1170CD"
                    : "#1B2A4A20",
              }}
              animate={{
                width:
                  index === currentIndex
                    ? 26
                    : 8,
              }}
              whileHover={{
                scale: 1.2,
              }}
              transition={{
                type: "spring",
                stiffness: 400,
                damping: 25,
              }}
              aria-label={`Go to ${tpl.name} template`}
              aria-current={
                index === currentIndex
                  ? "true"
                  : undefined
              }
            />
          ))}
        </div>
      </div>

        {/* ===================================================================== */}
        {/* FULL-SCREEN RESUME PREVIEW                                            */}
        {/* ===================================================================== */}

        <AnimatePresence>
          {isPreviewOpen && (
            <motion.div
              className="
                fixed
                inset-0
                z-[100]
                bg-[#07111f]/80
                backdrop-blur-sm
                flex
                items-center
                justify-center
                p-4
                sm:p-6
              "
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0 }
              }
              animate={{ opacity: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0 }
              }
              transition={{ duration: 0.25 }}
              onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                  closePreview()
                }
              }}
            >
              {/* ----------------------------------------------------------------- */}
              {/* CLOSE BUTTON                                                      */}
              {/* ----------------------------------------------------------------- */}

              <motion.button
                type="button"
                onClick={closePreview}
                className="
                  absolute
                  top-3
                  right-3
                  sm:top-4
                  sm:right-5
                  z-10
                  w-10
                  h-10
                  rounded-full
                  bg-white
                  text-[#0F1E38]
                  shadow-xl
                  flex
                  items-center
                  justify-center
                  border
                  border-[#0F1E38]/10
                "
                initial={
                  prefersReducedMotion
                    ? undefined
                    : {
                        opacity: 0,
                        scale: 0.8,
                      }
                }
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                whileHover={
                  prefersReducedMotion
                    ? undefined
                    : {
                        scale: 1.08,
                        rotate: 90,
                      }
                }
                whileTap={
                  prefersReducedMotion
                    ? undefined
                    : {
                        scale: 0.92,
                      }
                }
                aria-label="Close resume preview"
              >
                <X className="w-5 h-5" />
              </motion.button>

              {/* ----------------------------------------------------------------- */}
              {/* EXPANDED RESUME                                                   */}
              {/* ----------------------------------------------------------------- */}

              <motion.div
                className="relative w-full h-full flex flex-col items-center justify-center gap-4 pointer-events-none"
                initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.92, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.94, y: 10 }}
                transition={{ type: "spring", stiffness: 260, damping: 25 }}
              >
                {isCurrentAvailable && CurrentComponent ? (
                  <div
                    className="pointer-events-auto bg-white rounded-sm shadow-2xl overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                    style={{
                      // 0.67 instead of 0.7727 leaves room for templates that run
                      // up to ~15% taller than one Letter page (e.g. the banner template).
                      width: "min(92vw, calc((100vh - 6rem) * 0.67))",
                      maxHeight: "calc(100vh - 4rem)",
                    }}
                  >
                    <ResumePreview>
                      <CurrentComponent data={SAMPLE_RESUME_DATA} />
                    </ResumePreview>
                  </div>
                ) : (
                  <img
                    src={current.image}
                    alt={`${currentMeta?.name ?? "Resume"} template preview`}
                    className="block w-auto h-auto max-w-full max-h-full object-contain rounded-sm shadow-2xl select-none"
                    draggable={false}
                  />
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

    </>
  )
}

// ---------------------------------------------------------------------------
// How It Works + Extension — two-part section covering the site workflow
// and the Chrome extension specifically, giving the nav's #how-it-works and
// #extension links real scroll targets. Reuses the same fadeUp stagger
// pattern from the hero, plus two animation types not used elsewhere yet:
// a horizontal line-reveal under each eyebrow (scaleX), and an icon-pulse
// hover effect on each step/feature icon.
// ---------------------------------------------------------------------------
const steps = [
  { icon: UserCircle2, title: "Set up your profile", description: "Add your skills, work history, and target market once." },
  { icon: ScanSearch, title: "Extension scrapes the post", description: "It reads the job title, company, and description from the page." },
  { icon: Sparkles, title: "AI tailors your resume", description: "Bullet points and a cover message generated for that exact posting." },
  { icon: SendHorizontal, title: "Apply, then log it", description: "Apply on Indeed, then log it with one click so you can see what's working." },
]

const extensionFeatures = [
  { icon: MousePointerClick, title: "One-click scrape", description: "Click the extension on an Indeed PH job to pull the posting instantly. More job boards soon." },
  { icon: FileEdit, title: "Tailored on the spot", description: "Your resume is tailored around that specific job, then opens ready to review and download." },
  { icon: ClipboardCheck, title: "Log your application", description: "After you apply, log it with one click and see it in your dashboard history." },
]

function SectionEyebrow({ label }: { label: string }) {
  return (
    <div className="mb-3 flex items-center justify-center gap-3 text-[#1170CD]">
      <span className="h-px w-10 bg-[#1170CD]/40" />
      <span className="text-xs font-semibold uppercase tracking-[0.15em]">{label}</span>
      <span className="h-px w-10 bg-[#1170CD]/40" />
    </div>
  )
}

function HowItWorksSection() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <>
      <section id="how-it-works" className="relative bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-[1180px] px-6 sm:px-7">
          <div className="mb-14 text-center">
            <SectionEyebrow label="How It Works" />
            <h2 className="text-3xl font-bold tracking-tight text-[#0F1E38] sm:text-4xl">
              From job post to submitted application
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 24 }}
                whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative rounded-2xl border border-[#1B2A4A]/8 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="absolute right-5 top-4 text-xs font-semibold text-[#1B2A4A]/25">
                  0{i + 1}
                </span>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#1170CD]/10">
                  <step.icon className="h-6 w-6 text-[#1170CD]" />
                </div>
                <h3 className="mb-1.5 text-base font-semibold text-[#0F1E38]">{step.title}</h3>
                <p className="text-sm leading-relaxed text-[#425066]">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="extension" className="relative overflow-hidden bg-[#F5F8FD] py-20 sm:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(45% 45% at 95% 50%, rgba(17,112,205,0.14), transparent 70%)," +
              "radial-gradient(35% 35% at 0% 100%, rgba(99,102,241,0.10), transparent 70%)",
          }}
        />
        <div className="relative mx-auto grid max-w-[1180px] items-center gap-12 px-6 sm:px-7 lg:grid-cols-2">
          <div>
            <div className="mb-3 flex items-center gap-2.5 text-[#1170CD]">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-sm">
                 <img src="/chrome.svg" alt="" className="h-5 w-5" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.15em]">Chrome Extension</span>
            </div>
            <h2 className="mb-6 text-3xl font-bold tracking-tight text-[#0F1E38] sm:text-4xl">
              Your resume, tailored right where you&apos;re applying
            </h2>

            <div className="space-y-5">
              {extensionFeatures.map((feature, i) => (
                <motion.div
                  key={feature.title}
                  initial={prefersReducedMotion ? undefined : { opacity: 0, x: -20 }}
                  whileInView={prefersReducedMotion ? undefined : { opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                  className="flex gap-4"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1170CD]/10">
                    <feature.icon className="h-5 w-5 text-[#1170CD]" />
                  </div>
                  <div>
                    <h3 className="mb-1 text-base font-semibold text-[#0F1E38]">{feature.title}</h3>
                    <p className="text-sm leading-relaxed text-[#425066]">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="/kursoha-extension.zip"
                download
                className="inline-flex items-center gap-2 rounded-xl bg-[#1170CD] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#1170CD]/25 transition hover:bg-[#0F5FB3] active:scale-[0.98]"
              >
                Download extension
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/dashboard/extension"
                className="inline-flex items-center gap-2 rounded-xl border border-[#1B2A4A]/10 bg-white px-6 py-3 text-sm font-semibold text-[#0F1E38] shadow-sm transition hover:bg-[#F3F6FB] active:scale-[0.98]"
              >
                Connect the extension
              </Link>
            </div>
            <p className="mt-3 text-sm text-[#6B7A90]">
              Works on Indeed PH today. More job boards soon.
            </p>
          </div>
            <ExtensionPopupMockup />
        </div>
        <ExtensionInstallGuide />
      </section>
    </>
  )
}

function HeroResumeVisual() {
  const Template = findTemplate("template1")?.Component

  return (
    <div className="relative mx-auto w-full max-w-[420px]">
      <div className="relative rounded-3xl bg-white p-3 shadow-2xl shadow-[#1170CD]/15 border border-[#1B2A4A]/8">
        <div
          role="img"
          aria-label="Sample resume using the Clean Professional template"
          className="pointer-events-none relative h-[440px] select-none overflow-hidden rounded-2xl bg-white"
        >
          {Template && (
            <ResumePreview>
              <Template data={SAMPLE_RESUME_DATA} />
            </ResumePreview>
          )}
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white to-transparent" />
        </div>
      </div>

      <div className="absolute -bottom-4 -right-2 sm:-right-6 flex items-center gap-2.5 rounded-2xl border border-[#1B2A4A]/8 bg-white px-4 py-3 shadow-xl">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1170CD]/10">
          <Check className="h-5 w-5 text-[#1170CD]" />
        </span>
        <span className="text-sm font-semibold leading-tight text-[#0F1E38]">
          ATS
          <br />
          <span className="text-[#1170CD]">Friendly</span>
        </span>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Hero content — badge, two-line reveal headline, description, CTAs, and
// the metrics row. Reordered on mobile via DOM order + grid placement:
// mobile shows Text -> Visual -> Metrics; desktop shows a 2-column layout
// with Visual beside Text+Metrics stacked.
// ---------------------------------------------------------------------------
export default function HeroSection() {
  const prefersReducedMotion = useReducedMotion()
  const router = useRouter()

  const scrollToTemplates = () => {
    document.getElementById("templates")?.scrollIntoView({
      behavior: "smooth",
    })
  }

  return (
    <>
      <HeroNav />

      <section className="relative bg-[#EFF2F9] min-h-screen overflow-hidden">
        {/* Ambient animated background */}
        <div className="pointer-events-none absolute inset-0 z-0">
            {/* Soft static background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              "radial-gradient(55% 45% at 88% 8%, rgba(17,112,205,0.20), transparent 70%)," +
              "radial-gradient(45% 40% at 5% 95%, rgba(99,102,241,0.16), transparent 70%)," +
              "radial-gradient(40% 35% at 60% 60%, rgba(17,112,205,0.08), transparent 70%)",
          }}
        />
        </div>

        <div
          id="hero-content"
          className="relative z-10 max-w-[1180px] 2xl:max-w-[1320px] mx-auto px-6 sm:px-7 pt-28 sm:pt-32 lg:pt-28 pb-20 sm:pb-24 grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-16 items-center"
        >
          <div>
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#1170CD]/15 bg-white/80 px-3.5 py-1.5 text-xs font-medium text-[#1170CD] shadow-sm">
              <Zap className="h-3.5 w-3.5" />
              Resume Maker. Simplified.
            </span>

            <h1 className="mb-5 text-4xl sm:text-5xl lg:text-6xl 2xl:text-7xl font-bold leading-[1.05] tracking-tight text-[#0F1E38]">
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={prefersReducedMotion ? undefined : { y: "100%" }}
                  animate={prefersReducedMotion ? undefined : { y: 0 }}
                  transition={{ duration: 0.7, ease: [0.25, 0.4, 0.25, 1], delay: 0.1 }}
                >
                  Apply ka work?
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={prefersReducedMotion ? undefined : { y: "100%" }}
                  animate={prefersReducedMotion ? undefined : { y: 0 }}
                  transition={{ duration: 0.7, ease: [0.25, 0.4, 0.25, 1], delay: 0.2 }}
                >
                  <span className="text-[#1170CD]">Kursoha</span> bata-a
                </motion.span>
              </span>
            </h1>

            <p className="mb-8 max-w-[46ch] text-lg leading-relaxed text-[#425066]">
              Kursoha scans job descriptions, tailors your resume honestly, and tracks every
              application, <span className="font-semibold text-[#0F1E38]">local or global.</span>
            </p>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => router.push("/login")}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-b from-[#1A7BE0] to-[#0F5FB3] px-7 py-3.5 font-semibold text-white shadow-lg shadow-[#1170CD]/30 transition hover:brightness-110 active:scale-[0.98]"
              >
                <Rocket className="h-4 w-4" />
                Start now
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={scrollToTemplates}
                className="inline-flex items-center gap-2 rounded-xl border border-[#1B2A4A]/10 bg-white px-6 py-3.5 font-semibold text-[#0F1E38] shadow-sm transition hover:bg-[#F3F6FB] active:scale-[0.98]"
              >
                <LayoutGrid className="h-4 w-4 text-[#1170CD]" />
                Browse templates
              </button>
            </div>
          </div>

            <HeroResumeVisual />
          </div>
      </section>
        <section id="templates" className="relative overflow-hidden bg-[#F5F8FD] py-20 sm:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(45% 40% at 100% 30%, rgba(17,112,205,0.12), transparent 70%)," +
              "radial-gradient(40% 35% at 0% 80%, rgba(99,102,241,0.10), transparent 70%)",
          }}
        />
        <div className="relative mx-auto mb-12 max-w-[1180px] px-6 text-center sm:px-7">
          <div className="mb-3 flex items-center justify-center gap-3 text-[#1170CD]">
            <span className="h-px w-10 bg-[#1170CD]/40" />
            <span className="text-xs font-semibold uppercase tracking-[0.15em]">Our Templates</span>
            <span className="h-px w-10 bg-[#1170CD]/40" />
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-[#0F1E38] sm:text-4xl">
            Find the <span className="text-[#1170CD]">perfect</span> template
          </h2>
          <p className="mt-3 text-[#425066]">
            Modern, professional, and ATS-friendly layouts for every career.
          </p>
        </div>
        <div className="relative">
          <TemplateShowcase />
        </div>
      </section>
        <HowItWorksSection />
      <div className="bg-[#F5F8FD]">
        <SiteFooter />
      </div>
    </>
  ) 
}