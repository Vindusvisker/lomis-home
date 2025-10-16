"use client";
import { CpuArchitecture } from "./cpu-architecture";
import Marquee from "@/components/ui/marquee";
import { ProgressiveBlur } from "@/components/ui/progressive-blur";
import { cn } from "@/utilities/ui";
import { Play } from "lucide-react";
import { motion } from "framer-motion";
import Testimonials1 from "../Testimonials1";
import Link from "next/link";

interface StreamLineHeroProps {
  localTheme: "light" | "dark";
}

export default function StreamLineHero({ localTheme }: StreamLineHeroProps) {

  const reviews = [
    {
      name: "Trale",
      color: "bg-blue-600",
      src: "projects/logos/logo-1.jpg",
    },
    {
      name: "Jill",
      color: "bg-orange-600",
      src: "projects/logos/logo-2.jpg",
    },
    {
      name: "John",
      color: "bg-green-600",
      src: "projects/logos/logo-3.jpg",
    },
    {
      name: "Jane",
      color: "bg-red-600",
      src: "projects/logos/logo-4.jpg",
    },
    {
      name: "Jenny",
      color: "bg-yellow-600",
      src: "projects/logos/logo-5.jpg",
    },
    {
      name: "James",
      color: "bg-purple-600",
      src: "projects/logos/logo-6.jpg",
    },
  ];
  return (
    <section
      className={cn(
        "min-h-screen pb-20",
        localTheme === "dark" ? "dark bg-background" : "light bg-background",
      )}
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-10 2xl:px-10">
        <div className="md:flex lg:py-40 md:py-24 py-16 h-full justify-start items-center relative overflow-hidden">
          <div className="flex items-center justify-start relative z-10">
            <motion.div
              className="xl:max-w-xl md:max-w-lg w-full"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              <motion.h2
                className="lg:text-6xl xl:text-7xl sm:text-5xl text-3xl font-normal text-foreground sm:mb-6 mb-2 leading-tight"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                Profesjonell{" "}
                <span className="font-semibold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                 Nettside
                </span>{" "}
                For Små Bedrifter
              </motion.h2>
              <motion.p
                className="text-muted-foreground text-lg sm:text-xl sm:mb-12 mb-8 leading-relaxed xl:w-[80%] lg:w-[70%] md:w-[60%] w-[90%]"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
              >
                Bygg nettsiden din raskt og enkelt
                Ferdig nettside på én uke, uten oppstartskostnad.
                Hosting, drift og support inkludert.
              </motion.p>
              {/* <Buttons /> */}
              <motion.div
                className="flex gap-3 mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.9 }}
              >
                <Link href="/contact" className="text-base font-medium h-12 px-6 rounded-xl bg-primary text-primary-foreground flex items-center gap-2 hover:opacity-90 transition-all shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 group">
                 Ta en prat med oss
                </Link>
                <Link href="/projects" className="text-base font-medium h-12 px-6 text-foreground flex items-center gap-2 rounded-xl border-2 border-border hover:border-primary hover:bg-primary/5 transition-all group">
                  <Play className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  Se våre prosjekter
                </Link>
              </motion.div>
              <motion.div
                className="flex items-center gap-8 text-sm text-muted-foreground"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 1.1 }}
              >
              </motion.div>
            </motion.div>
          </div>
          <div className="md:absolute md:top-0 md:mt-0 mt-2 2xl:-right-52 xl:-right-72 sm:-right-80 overflow-hidden -skew-x-12 md:h-[44rem] md:[mask-image:radial-gradient(ellipse_80%_50%_at_100%_50%,#000_70%,transparent_110%)] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_110%)] z-0">
            <CpuArchitecture
              text="Nett-Stillaset"
              className="[mask-image:radial-gradient(ellipse_55%_50%_at_50%_50%,#000_70%,transparent_95%)]"
            />
            <div className="absolute bottom-0 left-0 right-0 -z-10 top-0 dark:bg-[repeating-linear-gradient(135deg,#131313_0px_1px,transparent_1px_16px)] bg-[repeating-linear-gradient(135deg,#d6d6d6_0px_1px,transparent_1px_16px)] [mask-image:radial-gradient(ellipse_35%_50%_at_50%_50%,#000_70%,transparent_95%)]"></div>
          </div>
        </div>
        <div className="py-5 relative px-4">
          <p className="text-center text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">
            Vi bygger nettsider med banebrytende teknologi
          </p>
          <Marquee className="[--duration:20s]">
            {reviews.map((review) => (
              <div className="flex px-4 items-center" key={review.name}>
                <img
                  src={review.src}
                  alt="booking"
                  width="80"
                  height="80"
                  className="md:w-24 w-16 object-contain"
                />
              </div>
            ))}
          </Marquee>
          <ProgressiveBlur
            className="pointer-events-none absolute top-0 left-0 h-full w-[200px]"
            direction="left"
            blurIntensity={1}
          />
          <ProgressiveBlur
            className="pointer-events-none absolute top-0 right-0 h-full w-[200px]"
            direction="right"
            blurIntensity={1}
          />
        </div>
      </div>

      <Testimonials1 />
    </section>
  );
}
