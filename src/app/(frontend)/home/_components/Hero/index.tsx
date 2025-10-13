"use client";
import { CpuArchitecture } from "./cpu-architecture";
import Marquee from "@/components/ui/marquee";
import { ProgressiveBlur } from "@/components/ui/progressive-blur";
import { cn } from "@/utilities/ui";
import { Play, Star, Users } from "lucide-react";
import { motion } from "framer-motion";
import Testimonials1 from "../Testimonials1";

interface StreamLineHeroProps {
  localTheme: "light" | "dark";
}

export default function StreamLineHero({ localTheme }: StreamLineHeroProps) {

  const reviews = [
    {
      name: "Jack",
      color: "bg-blue-600",
      src: "/doordash.png",
    },
    {
      name: "Jill",
      color: "bg-orange-600",
      src: "/eventbrite.png",
    },
    {
      name: "John",
      color: "bg-green-600",
      src: "/smeg.png",
    },
    {
      name: "Jane",
      color: "bg-red-600",
      src: "/surveymonkey.png",
    },
    {
      name: "Jenny",
      color: "bg-yellow-600",
      src: "/netflix.png",
    },
    {
      name: "James",
      color: "bg-purple-600",
      src: "/zapier.png",
    },
  ];
  return (
    <section
      className={cn(
        "min-h-screen",
        localTheme === "dark" ? "dark bg-neutral-950" : "light bg-white",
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
                className="lg:text-6xl xl:text-7xl sm:text-5xl text-3xl font-normal dark:text-gray-100 text-gray-900 sm:mb-6 mb-2 leading-tight"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                Build{" "}
                <span className="font-semibold bg-gradient-to-r from-red-500 to-orange-600 bg-clip-text text-transparent">
                  Amazing
                </span>{" "}
                Products Faster
              </motion.h2>
              <motion.p
                className="text-gray-600 dark:text-gray-300 sm:mb-8 mb-4 leading-[100%] xl:w-full lg:w-[80%] md:w-[60%] w-[90%]"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
              >
                Streamline your development process with our powerful tools and
                intuitive interface. Get from idea to launch in record time with
                AI-powered assistance.
              </motion.p>
              {/* <Buttons /> */}
              <motion.div
                className="flex gap-2 mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.9 }}
              >
                <button className="text-lg h-12 px-4 rounded-lg text-white flex items-center gap-2 bg-blue-600 transition-all group">
                  Get Started
                </button>
                <button className="text-lg h-12 px-4 dark:text-white text-black flex items-center gap-0 rounded-lg group">
                  <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                  Watch Demo
                </button>
              </motion.div>
              <motion.div
                className="flex items-center gap-8 text-sm dark:text-gray-300 text-gray-600"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 1.1 }}
              >
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 text-yellow-500 fill-current"
                      />
                    ))}
                  </div>
                  <span>4.9/5 rating</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-blue-500" />
                  <span>50k+ users</span>
                </div>
              </motion.div>
            </motion.div>
          </div>
          <div className="md:absolute md:top-0 md:mt-0 mt-2 2xl:-right-52 xl:-right-72 sm:-right-80 overflow-hidden -skew-x-12 md:h-[44rem] md:[mask-image:radial-gradient(ellipse_80%_50%_at_100%_50%,#000_70%,transparent_110%)] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_110%)] z-0">
            <CpuArchitecture
              text="Nett-Stillas"
              className="[mask-image:radial-gradient(ellipse_55%_50%_at_50%_50%,#000_70%,transparent_95%)]"
            />
            <div className="absolute bottom-0 left-0 right-0 -z-10 top-0 dark:bg-[repeating-linear-gradient(135deg,#131313_0px_1px,transparent_1px_16px)] bg-[repeating-linear-gradient(135deg,#d6d6d6_0px_1px,transparent_1px_16px)] [mask-image:radial-gradient(ellipse_35%_50%_at_50%_50%,#000_70%,transparent_95%)]"></div>
          </div>
        </div>
        <div className="py-5 relative px-4">
          <Marquee className="[--duration:20s]">
            {reviews.map((review) => (
              <div className="flex px-8 items-center" key={review.name}>
                <img
                  src={review.src}
                  alt="booking"
                  width="400"
                  height="400"
                  className="md:w-36 w-20"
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
