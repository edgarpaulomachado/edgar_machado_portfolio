import Image from "next/image";
import { Images } from "@/assets/images";
import { Button } from "./ui/button";
import { MoveUpRight } from "lucide-react";
import Link from "next/link";

export default function About() {
    return (
        <section id="about" className="relative flex flex-col gap-4 px-8 mt-30">
            <div className="flex justify-between items-center">
                <h3 className="text-base font-code font-bold">../About Me</h3>
                <p className="text-sm font-sans w-80">I am a passionate <span className="italic text-muted-foreground">front-end</span> developer with a strong focus on creating user-friendly and accessible web applications.</p>
            </div>

            <div className="flex justify-between mt-10">
                <div className="flex flex-col gap-8 px-6 mt-10">
                    <div className="w-100 h-25 rounded-2xl bg-foreground px-4">
                        <h3 className="text-base font-sans text-background mt-3">Front-End</h3>
                        <p className="text-sm font-sans mt-3 text-muted-foreground">TypeScript / ReactJs / NextJs / React Native / AlpineJs / Angular / Redux / JavaScript</p>
                    </div>

                    <div className="flex justify-between items-center w-120">
                        <div className="w-70 h-25 rounded-2xl bg-transparent px-4 border-muted-foreground/20 border">
                            <h3 className="text-base font-sans text-foreground mt-3">Styles</h3>
                            <p className="text-sm font-sans mt-3 text-muted-foreground">SCSS / SASS / Material UI / CSS / Tailwind CSS / Bootstrap</p>
                        </div>

                        <div className="flex items-center">
                            <div className="relative z-0 w-10 h-10 rounded-full flex items-center justify-center">
                                <Image
                                    src={Images.Github}
                                    alt="GitHub"
                                    width={100}
                                    height={100}
                                />
                            </div>

                            <Link href="https://github.com/edgarpaulomachado/" target="_blank" rel="noopener noreferrer">
                                <Button className="relative z-10 -ml-3 w-15 h-15 rounded-full bg-foreground text-background cursor-pointer">
                                    <MoveUpRight size={18} />
                                </Button>
                            </Link>
                        </div>
                    </div>

                    <div className="w-80 h-25 rounded-2xl bg-transparent px-4 border-muted-foreground/20 border">
                        <h3 className="text-base font-sans text-foreground mt-3">Back-End</h3>
                        <p className="text-sm font-sans mt-3 text-muted-foreground">MySQL / MongoDB / Node.js / PostgreeSQL / Redis</p>
                    </div>
                </div>

                <div className="absolute -top-7 -right-20 w-140 h-140 rounded-full border border-primary/20 flex flex-col items-center justify-center pt-5 font-sans text-sm font-semibold">
                    <Image src={Images.Myself} alt={"Myself"} className="rounded-lg w-80 h-100 mt-25" />
                </div>
            </div>
        </section>
    ) 
}