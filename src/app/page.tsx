"use client"

import { Gavel, FileText, CheckSquare, BarChart3 } from "lucide-react"
import { motion } from "framer-motion"
import { FloatingCard } from "@/components/floating-card"
import { ThemeToggle } from "@/components/theme-toggle"
import { BackgroundBlobs } from "@/components/background-blobs"
import { cn } from "@/lib/utils"

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const childVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" as const },
    },
  }

  return (
    <main className="h-screen max-h-screen bg-[#f6f8ff] dark:bg-[#0b1220] flex flex-col items-center justify-center transition-colors duration-500 overflow-hidden relative">
      <ThemeToggle />
      <BackgroundBlobs />

      {/* HERO CONTENT SECTION - Constrained to Viewport */}
      <div className="relative w-full max-w-[1600px] flex flex-col md:grid md:grid-cols-2 gap-8 lg:gap-12 px-6 h-full z-10 mx-auto items-center">

        {/* LEFT COMPONENT: TEXT BLOCK */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-8 lg:gap-10"
        >
          <motion.div variants={childVariants} className="space-y-4">
            <h1 className="text-[clamp(34px,5.2vw,86px)] tracking-tight leading-[1.05] font-normal text-slate-900 dark:text-white">
              <span className="block text-[#8e9aaf] dark:text-slate-500">
                A single platform to
              </span>

              <span className="block font-extrabold text-[#1f2937] dark:text-white whitespace-nowrap">
                manage every part of
              </span>

              <span className="block">
                <span className="text-[#8e9aaf] dark:text-slate-500 font-medium">your </span>
                <span className="text-[#6366f1] dark:text-indigo-400 font-extrabold">legal work</span>
              </span>
            </h1>

            <motion.p variants={childVariants} className="mt-4 text-[clamp(16px,1.45vw,22px)] text-[#4f46e5]/90 dark:text-indigo-400 font-medium leading-[1.65] max-w-[500px] lg:max-w-none">
              Track matters, coordinate schedules, manage <br className="hidden lg:block" />
              clients, centralize documents, and handle <br className="hidden lg:block" />
              communication - all in one system.
            </motion.p>
          </motion.div>
        </motion.div>

        {/* RIGHT COMPONENT: FLOATING VISUALIZATION (Desktop) */}
        <div className="relative hidden md:block h-[85%] w-full">
          {/* FLOATING ELEMENTS - Re-anchored HIGHER for viewport-fit */}

          {/* BILLING - High Right */}
          <div className="absolute left-[80%] top-[22%] z-20 translate-x-[-50%] translate-y-[-50%] scale-[0.85] lg:scale-[1]">
            <FloatingCard
              icon={BarChart3}
              label="Billing"
              color="blue"
              rotation={12}
              delay={0.3}
              size="billing"
            />
          </div>

          {/* MATTERS - Center Left of right column */}
          <div className="absolute left-[30%] top-[48%] z-20 translate-x-[-50%] translate-y-[-50%] scale-[0.85] lg:scale-[1]">
            <FloatingCard
              icon={Gavel}
              label="Matters"
              color="orange"
              rotation={-14}
              delay={0.5}
              size="matters"
            />
          </div>

          {/* CHAT BUBBLE - Pivot Center-Right */}
          <div className="absolute left-[70%] top-[58%] z-30 translate-x-[-50%] translate-y-[-50%] scale-[0.85] lg:scale-[1]">
            <FloatingCard
              variant="portal"
              portalData={{
                name: "John Doe",
                role: "Portal",
                message: "Hey! Could you please review a document for me?",
                time: "MAT-2233 - 2 h ago",
                avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
              }}
              color="muted"
              rotation={0}
              delay={0.7}
              className="w-[300px] lg:w-[420px]"
            />
          </div>

          {/* TASKS - Bottom Left-Center (SHIFTED UP) */}
          <div className="absolute left-[45%] top-[78%] z-10 translate-x-[-50%] translate-y-[-50%] scale-[0.82] lg:scale-[0.92]">
            <FloatingCard
              icon={CheckSquare}
              label="Tasks"
              color="dark"
              rotation={-5}
              delay={0.9}
              size="tasks"
            />
          </div>

          {/* DOCUMENTS - Bottom Right (SHIFTED UP) */}
          <div className="absolute left-[85%] top-[76%] z-10 translate-x-[-50%] translate-y-[-50%] scale-[0.85] lg:scale-[1]">
            <FloatingCard
              icon={FileText}
              label="Documents"
              color="dark"
              rotation={8}
              delay={1.1}
              size="documents"
            />
          </div>
        </div>

        {/* MOBILE VISUALIZATION (Simplified Stack) */}
        <div className="flex md:hidden flex-col gap-6 mt-8 pb-8 overflow-x-hidden">
          <FloatingCard
            variant="portal"
            portalData={{
              name: "John Doe",
              role: "Portal",
              message: "Hey! Could you please review a document for me?",
              time: "MAT-2233 - 2 h ago",
              avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
            }}
            color="muted"
            rotation={0}
            className="w-full"
          />
        </div>
      </div>

      {/* Decorative Backdrop Section (Constrained to Viewport) */}
      <div className="absolute top-[8%] left-[2%] w-[96%] h-[84vh] bg-white dark:bg-[#0f172a]/80 rounded-[64px] shadow-[0_50px_120px_rgba(15,23,42,0.05)] -z-10 border border-slate-50 dark:border-slate-800" />
    </main>
  )
}