"use client";
import { CpuArchitecture } from "./cpu-architecture";
import { cn } from "@/utilities/ui";
import { motion } from "framer-motion";
import Link from "next/link";

interface StreamLineHeroProps {
  localTheme: "light" | "dark";
}

export default function StreamLineHero({ localTheme }: StreamLineHeroProps) {
  return (
    <section
      className={cn(
        "mx-auto pb-40 pt-20",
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
                className="lg:text-6xl xl:text-7xl sm:text-5xl text-3xl font-semi-bold text-foreground sm:mb-6 mb-2 leading-tight"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                Vi får bedriften din{" "}
                <span className="font-semibold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                på nett
                </span>{" "}
                
              </motion.h2>
              <motion.p
                className="text-muted-foreground text-lg sm:text-xl sm:mb-12 mb-8 leading-relaxed xl:w-[80%] lg:w-[70%] md:w-[60%] w-[90%]"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
              >
                Vi i Lomis kan
                ferdigstille nettsiden din på én uke, uten oppstartskostnad.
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
          <div className="hidden md:block md:absolute md:top-0 md:mt-0 mt-2 2xl:-right-52 xl:-right-72 sm:-right-80 overflow-hidden -skew-x-12 md:h-[44rem] md:[mask-image:radial-gradient(ellipse_80%_50%_at_100%_50%,#000_70%,transparent_110%)] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_110%)] z-0">
            <CpuArchitecture
              text="Lomis"
              className="[mask-image:radial-gradient(ellipse_55%_50%_at_50%_50%,#000_70%,transparent_95%)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
