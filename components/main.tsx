import { Button } from "@/components/ui/button";
import { MoveRight } from "lucide-react";
import Image from "next/image";
import { Images } from "@/assets/images";
import Link from "next/link";


export default function Main() {
    return (
        <main className="flex flex-col px-8 mt-20">
            <div className="flex justify-between items-center">
                <h1 className="text-9xl font-code text-foreground font-bold">Front-End</h1>
                
                <div className="flex gap-2">
                    <div className="w-80 h-12 rounded-full bg-foreground text-center flex items-center justify-center cursor-none">
                        <p className="italic font-code text-sm text-background">Projects</p>
                    </div>

                    <Button className="w-12 h-12 rounded-full bg-foreground flex items-center justify-center cursor-pointer">
                        <MoveRight />
                    </Button>
                </div>
            </div>

            <div className="flex justify-between items-center mt-5">
                <p className="w-80 text-lg text-primary">My goal is to <span className="italic text-muted-foreground">write maintainable, clean</span> and <span className="font-italic text-muted-foreground">understandable code</span> to process development was enjoyable.</p>
                <h1 className="text-9xl font-code text-foreground font-bold">Developer</h1>
            </div>

            <div className="flex gap-5 justify-center items-center mt-20">
                <Link href="https://github.com/edgarpaulomachado" target="_blank">
                    <Button variant="ghost" className="w-30 h-12 rounded-full flex items-center justify-center border-foreground/20">
                        <Image src={Images.Github} alt="GitHub" width={16} height={16}/>
                        <p className="ml-2 italic font-sans text-sm text-center">Github</p>
                    </Button>
                </Link>

                <Link href="https://www.linkedin.com/in/edgar-machado-2b0a4b1b3/" target="_blank">
                    <Button variant="ghost" className="w-30 h-12 rounded-full flex items-center justify-center border-foreground/20">
                        <Image src={Images.Linkedin} alt="LinkedIn" width={16} height={16}/>
                        <p className="ml-2 italic font-sans text-sm text-center">LinkedIn</p>
                    </Button>
                </Link>

                <Link href="https://www.instagram.com/3dgar90/" target="_blank">
                    <Button variant="ghost" className="w-30 h-12 rounded-full flex items-center justify-center border-foreground/20">
                        <Image src={Images.Instagram} alt="Instagram" width={16} height={16}/>
                        <p className="ml-2 italic font-sans text-sm text-center">Instagram</p>
                    </Button>
                </Link>
            </div>
        </main>
    )
}