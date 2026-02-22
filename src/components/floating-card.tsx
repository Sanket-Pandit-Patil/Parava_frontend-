"use client"

import React from "react"
import { motion } from "framer-motion"
import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import Image from "next/image"

interface FloatingCardProps {
    icon?: LucideIcon
    label?: string
    color: "blue" | "orange" | "dark" | "purple" | "muted"
    rotation?: number
    className?: string
    delay?: number
    variant?: "default" | "portal"
    size?: "billing" | "matters" | "tasks" | "documents" | "sm"
    portalData?: {
        name: string
        role: string
        message: string
        time: string
        avatar: string
    }
}

const colorMap = {
    blue: "bg-[#2b59ff] text-white",
    orange: "bg-[#f47c21] text-white",
    dark: "bg-[#2e2344] dark:bg-[#1a1428] border border-white/5 dark:border-white/10 text-[#f47c21]",
    purple: "bg-[#2e2344] dark:bg-[#1a1428] text-[#f47c21]",
    muted: "bg-[#b6c2f3] dark:bg-indigo-900/60 text-[#1e293b] dark:text-slate-200",
} as const

const sizeMap = {
    billing: "h-[80px] lg:h-[88px] w-[340px] lg:w-[400px] px-8 lg:px-10",
    matters: "h-[80px] lg:h-[88px] w-[300px] lg:w-[360px] px-8 lg:px-10",
    tasks: "h-[74px] lg:h-[82px] w-[280px] lg:w-[340px] px-7 lg:px-9",
    documents: "h-[80px] lg:h-[88px] w-[340px] lg:w-[400px] px-8 lg:px-10",
    sm: "h-[72px] w-[260px] px-8",
} as const

export const FloatingCard: React.FC<FloatingCardProps> = ({
    icon: Icon,
    label,
    color,
    rotation = 0,
    className,
    delay = 0,
    variant = "default",
    size = "sm",
    portalData,
}) => {
    const floatTransition = {
        duration: 6.5,
        repeat: Infinity,
        repeatType: "reverse" as const,
        ease: "easeInOut" as const,
        delay: 0.2,
    }

    if (variant === "portal" && portalData) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.94, rotate: rotation }}
                animate={{ opacity: 1, scale: 1, y: [0, -5, 0], rotate: rotation }}
                transition={{
                    opacity: { duration: 0.65, delay },
                    scale: { duration: 0.65, delay },
                    rotate: { duration: 0.65, delay },
                    y: floatTransition,
                }}
                whileHover={{ scale: 1.02, rotate: rotation + 1, zIndex: 50 }}
                className={cn(
                    "relative flex items-center gap-4 rounded-[38px] px-6 py-4",
                    "shadow-[0_28px_65px_rgba(15,23,42,0.15)] dark:shadow-[0_28px_65px_rgba(0,0,0,0.45)]",
                    colorMap[color],
                    className
                )}
            >
                <div className="w-[5px] h-12 bg-[#f47c21] rounded-full shrink-0" />

                <div className="relative w-11 h-11 rounded-full overflow-hidden bg-white/40 ring-2 ring-white/50 shrink-0">
                    <Image src={portalData.avatar} alt={portalData.name} fill className="object-cover" unoptimized />
                </div>

                <div className="min-w-0 flex flex-col gap-0.5">
                    <div className="font-extrabold text-[14px] lg:text-[15px] tracking-tight">
                        {portalData.name} - {portalData.role}
                    </div>
                    <div className="text-[11px] lg:text-[12px] leading-tight text-[#475569] dark:text-slate-400 italic">
                        "{portalData.message}"
                    </div>
                    <div className="text-[11px] font-extrabold text-[#4f46e5] dark:text-indigo-400 underline underline-offset-[5px] decoration-2">
                        {portalData.time}
                    </div>
                </div>
            </motion.div>
        )
    }

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.92, rotate: rotation }}
            animate={{ opacity: 1, scale: 1, y: [0, -6, 0], rotate: rotation }}
            transition={{
                opacity: { duration: 0.75, delay },
                scale: { duration: 0.75, delay },
                rotate: { duration: 0.75, delay },
                y: floatTransition,
            }}
            whileHover={{ scale: 1.04, rotate: rotation + 1, zIndex: 50 }}
            className={cn(
                "rounded-full flex items-center gap-5 cursor-pointer select-none transition-all",
                "shadow-[0_32px_70px_rgba(15,23,42,0.18)] dark:shadow-[0_32px_70px_rgba(0,0,0,0.5)]",
                sizeMap[size],
                colorMap[color],
                className
            )}
        >
            {Icon && (
                <Icon
                    className={cn(
                        "w-8 h-8 lg:w-9 lg:h-9 stroke-[2.5]",
                        color === "dark" || color === "purple" ? "stroke-[#f47c21]" : "stroke-white"
                    )}
                />
            )}

            {label && <span className="text-[22px] lg:text-[28px] font-extrabold tracking-tight shrink-0">{label}</span>}
        </motion.div>
    )
}