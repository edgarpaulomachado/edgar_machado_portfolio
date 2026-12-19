"use client";

import { Button } from "@/components/ui/button";
import { MoveRight } from "lucide-react";
import Image from "next/image";
import { Images } from "@/assets/images";
import Link from "next/link";
import { motion } from "framer-motion";

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.2,
        },
    },
};

const textVariants = {
    hidden: {
        y: "110%",
        opacity: 0,
        filter: "blur(12px)",
    },
    visible: {
        y: "0%",
        opacity: 1,
        filter: "blur(0px)",
        transition: {
            duration: 1,
            ease: [0.22, 1, 0.36, 1] as const,
        },
    },
};

const fadeVariants = {
    hidden: {
        opacity: 0,
        y: 20,
        filter: "blur(8px)",
    },
    visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: {
            duration: 0.8,
            ease: "easeOut" as const,
        },
    },
};

const socialLinks = [
    {
        name: "Github",
        href: "https://github.com/edgarpaulomachado",
        icon: Images.Github,
    },
    {
        name: "LinkedIn",
        href: "https://www.linkedin.com/in/edgar-machado-2b0a4b1b3/",
        icon: Images.Linkedin,
    },
    {
        name: "Instagram",
        href: "https://www.instagram.com/3dgar90/",
        icon: Images.Instagram,
    },
];

export default function Main() {
    return (
        <main className="flex flex-col px-8 mt-20 overflow-hidden">

            <motion.div
                initial="hidden"
                animate="visible"
                variants={containerVariants}
                className="flex justify-between items-center"
            >
                <div className="overflow-hidden">
                    <motion.h1
                        variants={textVariants}
                        className="text-9xl font-code text-foreground font-bold tracking-tight"
                    >
                        Front-End
                    </motion.h1>
                </div>

                <motion.div
                    variants={fadeVariants}
                    className="flex gap-2"
                >
                    <div className="w-80 h-12 rounded-full bg-foreground text-center flex items-center justify-center cursor-none">
                        <p className="italic font-code text-sm text-background">
                            Projects
                        </p>
                    </div>

                    <Button className="w-12 h-12 rounded-full bg-foreground flex items-center justify-center cursor-pointer group">
                        <MoveRight className="transition-transform duration-300 group-hover:translate-x-1" />
                    </Button>
                </motion.div>
            </motion.div>

            <div className="flex justify-between items-center mt-5">

                <motion.p
                    variants={fadeVariants}
                    initial="hidden"
                    animate="visible"
                    transition={{ delay: 0.7 }}
                    className="w-80 text-lg text-primary"
                >
                    My goal is to{" "}
                    <span className="italic text-muted-foreground">
                        write maintainable, clean
                    </span>{" "}
                    and{" "}
                    <span className="italic text-muted-foreground">
                        understandable code
                    </span>{" "}
                    to make the development process enjoyable.
                </motion.p>

                <div className="overflow-hidden">
                    <motion.h1
                        initial="hidden"
                        animate="visible"
                        variants={{
                            ...textVariants,
                            visible: {
                                ...textVariants.visible,
                                transition: {
                                    ...textVariants.visible.transition,
                                    delay: 0.35,
                                },
                            },
                        }}
                        className="text-9xl font-code text-foreground font-bold tracking-tight"
                    >
                        Developer
                    </motion.h1>
                </div>
            </div>

            <motion.div
                initial="hidden"
                animate="visible"
                variants={containerVariants}
                className="flex gap-5 justify-center items-center mt-20"
            >
                {socialLinks.map((social) => (
                    <motion.div
                        key={social.name}
                        variants={fadeVariants}
                        whileHover={{
                            y: -5,
                            scale: 1.04,
                        }}
                        whileTap={{ scale: 0.96 }}
                    >
                        <Link
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Button
                                variant="ghost"
                                className="w-30 h-12 rounded-full flex items-center justify-center border border-foreground/20"
                            >
                                <Image
                                    src={social.icon}
                                    alt={social.name}
                                    width={16}
                                    height={16}
                                />

                                <p className="ml-2 italic font-sans text-sm text-center">
                                    {social.name}
                                </p>
                            </Button>
                        </Link>
                    </motion.div>
                ))}
            </motion.div>

        </main>
    );
}
