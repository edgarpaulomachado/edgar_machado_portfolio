
"use client";

import { motion } from "framer-motion";

const experiences = [
    {
        period: "2022 — 2024",
        duration: "1 year 9 months",
        company: "CAF, NTC",
        role: "Front-End Developer",
        stack: "Next.js & TypeScript",
    },
    {
        period: "2024 — 2024",
        duration: "9 months",
        company: "2B Digital",
        role: "Front-End Developer",
        stack: "React & JavaScript",
    },
    {
        period: "2022 — Present",
        duration: "Present",
        company: "Lumina Dev",
        role: "UI/UX Designer / Front-End Developer",
        stack: "Figma & Design Systems",
    },
    {
        period: "2025 — 2026",
        duration: "8 months",
        company: "Josaphat Virtual Assets",
        role: "Front-End Developer / UI Designer",
        stack: "Figma, Next.js & TypeScript",
    },
];

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.12,
        },
    },
};

const rowVariants = {
    hidden: {
        opacity: 0,
        y: 20,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1] as const,
        },
    },
};

export default function Experience() {
    return (
        <section id="experience" className="mt-32 w-full">
            <h1 className="font-code text-6xl text-foreground text-end font-bold mr-6">Work</h1>

            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="w-full border-t border-foreground/15 mt-10"
            >
                {experiences.map((experience, index) => (
                    <motion.div
                        key={`${experience.company}-${index}`}
                        variants={rowVariants}
                        className="experience-row group grid grid-cols-1 gap-4 border-b border-foreground/15 px-8 py-5 transition-colors duration-300 md:grid-cols-[135px_1fr_1.2fr]"
                    >
                        <div className="flex flex-col justify-center">
                            <span className="text-sm font-medium text-foreground">
                                {experience.period}
                            </span>

                            <span className="mt-0.5 text-[11px] text-muted-foreground">
                                {experience.duration}
                            </span>
                        </div>

                        <div className="flex items-center">
                            <h3 className="text-sm font-medium text-foreground">
                                {experience.company}
                            </h3>
                        </div>

                        <div className="flex flex-col justify-center gap-1 md:flex-row md:items-center md:justify-between">
                            <span className="font-code text-sm text-foreground">
                                {experience.role}
                            </span>

                            <span className="font-code text-xs text-muted-foreground">
                                {experience.stack}
                            </span>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
}


