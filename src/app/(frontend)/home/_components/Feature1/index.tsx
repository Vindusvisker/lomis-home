"use client";
import { OrbitingCircles } from "./orbit-circle";
import { Ripple } from "@/components/ui/ripple";
import { TimelineContent } from "@/components/ui/timeline-animation";
import { Play } from "lucide-react";
import { motion } from "framer-motion";
import { useRef } from "react";

const Feature1 = () => {
  const featuresRef = useRef<HTMLDivElement>(null);

  const revealVariants = {
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        delay: i * 0.2,
        duration: 0.3,
      },
    }),
    hidden: {
      filter: "blur(10px)",
      y: -20,
      opacity: 0,
    },
  };

  return (
    <section className="max-w-7xl mx-auto p-4 pb-36" ref={featuresRef}>
      <article className="max-w-5xl mx-auto pt-4 pb-10 text-center space-y-2 px-8">
        <TimelineContent
          as="h1"
          animationNum={1}
          timelineRef={featuresRef}
          customVariants={revealVariants}
          className="md:text-5xl sm:text-4xl text-3xl font-medium"
        >
          Smartere funksjoner,{" "}
          <span className="font-semibold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
            bygget for deg
          </span>
        </TimelineContent>
        <TimelineContent
          as="p"
          animationNum={2}
          timelineRef={featuresRef}
          customVariants={revealVariants}
          className="text-muted-foreground text-lg sm:text-xl leading-relaxed sm:w-[70%] w-full mx-auto"
        >
          Oppdag verktøyene som gjør det enkelt å eie en nettside, ferdig oppsatt, fleksibel å bruke og alltid oppdatert.

        </TimelineContent>
      </article>
      <div className="sm:grid sm:grid-cols-12 gap-4 sm:space-y-0 space-y-4">
        {/* Connecting the Dots */}
        <TimelineContent
          as="div"
          animationNum={0}
          timelineRef={featuresRef}
          customVariants={revealVariants}
          className="sm:col-span-6 flex flex-col items-center justify-center overflow-hidden relative w-full border border-border bg-gradient-to-b from-muted rounded-2xl h-[450px]"
        >
          <motion.div
            className="h-20 w-20 font-semibold bg-neutral-100 rounded-full shadow-[inset_3px_4px_5px_0px_rgba(183,183,183,0.5),inset_-2px_-2px_5px_0px_rgba(255,255,255,0.5)] grid place-items-center"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{
              delay: 1.5,
              duration: 0.8,
              type: "spring",
              stiffness: 200,
            }}
          >
            <motion.img
              src="/favicon.svg"
              alt="Logo"
              className="w-15 h-15 translate-y-[3px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.0, duration: 0.5 }}
            />
          </motion.div>

          <OrbitingCircles iconSize={80}>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 2.5, duration: 0.5 }}
              className="shrink-0 w-10 h-10 rounded-lg bg-rose-600 shadow-lg shadow-rose-500"
            />
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 2.5, duration: 0.5 }}
              className="shrink-0 w-10 h-10 rounded-lg bg-neutral-900 shadow-lg shadow-neutral-900"
            />
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 2.5, duration: 0.5 }}
              className="shrink-0 w-10 h-10 rounded-lg bg-cyan-500 shadow-lg shadow-cyan-400"
            />
          </OrbitingCircles>

          <OrbitingCircles iconSize={80} radius={100} reverse speed={2}>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 2.5, duration: 0.5 }}
              className="shrink-0 w-10 h-10 rounded-lg bg-lime-600 shadow-lg shadow-lime-500"
            />
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 2.5, duration: 0.5 }}
              className="shrink-0 w-10 h-10 rounded-lg bg-indigo-600 shadow-lg shadow-indigo-500"
            />
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 2.5, duration: 0.5 }}
              className="shrink-0 w-10 h-10 rounded-lg bg-orange-500 shadow-lg shadow-orange-400"
            />
          </OrbitingCircles>

          <OrbitingCircles iconSize={80} radius={220} reverse speed={1}>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 2.5, duration: 0.5 }}
              className="shrink-0 w-10 h-10 rounded-lg bg-teal-600 shadow-lg shadow-teal-500"
            />
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 2.5, duration: 0.5 }}
              className="shrink-0 w-10 h-10 rounded-lg bg-yellow-500 shadow-lg shadow-yellow-400"
            />
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 2.5, duration: 0.5 }}
              className="shrink-0 w-10 h-10 rounded-lg bg-blue-600 shadow-lg shadow-blue-500"
            />
          </OrbitingCircles>

          <article className="absolute right-0 bottom-0 left-0 w-full bg-gradient-to-t from-card via-card to-transparent p-6 pt-[100px]">
            <h3 className="px-1 pt-1 text-foreground text-2xl font-medium">
            Vi kobler sammen alt du trenger
            </h3>
            <p className="mt-1 px-1 pb-1 font-normal text-muted-foreground text-sm w-full">
            Vi setter opp kontaktskjema, booking, kart og nyhetsbrev, slik at nettsiden din blir et effektivt verktøy i hverdagen.
            </p>
          </article>
        </TimelineContent>

        {/* AI-Powered Insights */}
        <TimelineContent
          as="div"
          animationNum={1}
          timelineRef={featuresRef}
          customVariants={revealVariants}
          className="sm:col-span-6 border border-border rounded-2xl p-4 group flex flex-col justify-between gap-5 bg-gradient-to-t from-muted overflow-hidden relative"
        >
          <article>
            <motion.h1
              className="lg:text-4xl text-3xl font-semibold"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.8, duration: 0.5 }}
            >
              Bli funnet på Google
            </motion.h1>
            <motion.p
              className="lg:text-sm text-xs text-muted-foreground"
              initial={{ y: -10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 2.0, duration: 0.5 }}
            >
              Med strukturert innhold og innebygd SEO får du en nettside som Google liker, og som hjelper deg å vinne flere besøk.
            </motion.p>
          </article>

          <motion.div
            className="rounded-md w-full h-80 mx-auto overflow-hidden"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 2.2, duration: 0.6 }}
          >
            <motion.div
              className="flex justify-between p-4"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 2.4, duration: 0.5 }}
            >
              <h1 className="text-2xl capitalize font-medium"> </h1>
              <div className="text-end">
                <motion.span
                  className="text-xl font-semibold flex gap-2 items-center"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 2.6, duration: 0.4, type: "spring" }}
                >
                  22%{" "}
                  <motion.div
                    initial={{ rotate: 0, scale: 0 }}
                    animate={{ rotate: -90, scale: 1 }}
                    transition={{ delay: 2.8, duration: 0.5 }}
                  >
                    <Play
                      className="fill-green-500 stroke-green-500"
                      size={20}
                    />
                  </motion.div>
                </motion.span>
                <span className="text-xl block">Flere besøk</span>
              </div>
            </motion.div>

            <div className="relative w-[32rem] h-[32rem] mx-auto grid place-content-center">
              <motion.div
                className="absolute top-0 left-0 w-full h-full rounded-full [background:conic-gradient(#675df0_0_50%,#fff_0_85%,#000_0_5%)]"
                initial={{ rotate: -90, scale: 0 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ delay: 3.0, duration: 1.2, ease: "easeOut" }}
              />
              <motion.div
                className="absolute top-0 w-full h-full rounded-full [background:radial-gradient(#0f172a_0_1px,#0000_1px)_50%_50%/6px_6px]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 3.5, duration: 0.5 }}
              />
              <motion.div
                className="h-72 w-72 rounded-full bg-muted relative z-10 flex justify-center items-center"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 3.2, duration: 0.6, type: "spring" }}
              >
                <motion.span
                  className="text-7xl font-semibold"
                  initial={{ y: 0 }}
                  animate={{ y: -50 }}
                  transition={{ delay: 3.2, duration: 0.6, type: "spring" }}
                >
                  SEO
                </motion.span>
              </motion.div>
            </div>
          </motion.div>
        </TimelineContent>

        {/* Visual Ranking */}
        <TimelineContent
          as="div"
          animationNum={2}
          timelineRef={featuresRef}
          customVariants={revealVariants}
          className="sm:col-span-7 relative border border-border rounded-2xl overflow-hidden"
        >
          <div className="relative h-full w-full p-4 bg-gradient-to-b from-muted">
          <div className="relative space-y-4 pt-40">
            {[
              {
                width: "60%",
                color: "#02cd49",
                borderColor: "border-green-500",
                percentage: "40%",
                platform: "Google",
              },
              {
                width: "80%",
                color: "#094aec",
                borderColor: "border-blue-500",
                percentage: "20%",
                platform: "Anbefalinger",
              },
              {
                width: "70%",
                color: "#343434",
                borderColor: "border-neutral-900",
                percentage: "30%",
                platform: "Sosiale Medier",
              },
              {
                width: "90%",
                color: "#ff0000",
                borderColor: "border-red-500",
                percentage: "10%",
                platform: "Annet",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                className="flex gap-4"
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 2.8 + i * 0.2, duration: 0.5 }}
              >
                <motion.div
                  className={`border-r-8 ${item.borderColor} h-16`}
                  style={{
                    width: item.width,
                    background: `repeating-linear-gradient(-45deg, transparent 0 8.5px, ${item.color} 9px 10px) 0 0/calc(100% - 6px) 100% no-repeat`,
                  }}
                  initial={{ scaleX: 0, originX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    delay: 3.2 + i * 0.3,
                    duration: 0.8,
                    ease: [0.4, 0, 0.2, 1],
                  }}
                />
                <motion.p
                  className="text-xl flex flex-col justify-end text-end pl-10"
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 3.4 + i * 0.2, duration: 0.4 }}
                >
                  <span>{item.percentage}</span>
                  <span>{item.platform}</span>
                </motion.p>
              </motion.div>
            ))}
          </div>
          <article className="absolute right-0 top-0 left-0 w-full bg-gradient-to-b from-card via-card to-transparent p-6 pb-[100px] pointer-events-none">
            <h3 className="px-1 pt-1 text-foreground text-2xl font-medium pointer-events-auto">
             Stå sterkere på nett
            </h3>
            <p className="mt-1 px-1 pb-1 font-normal text-muted-foreground text-sm w-full pointer-events-auto">
            En moderne nettside gjør deg mer synlig uansett hvor kundene dine leter! enten det er Google, Facebook eller andre kanaler.
            Vi hjelper deg å gi et profesjonelt førsteinntrykk som leder flere til bedriften din.
            </p>
          </article>
          </div>
        </TimelineContent>

        {/* Synchronized Chat */}
        <TimelineContent
          as="div"
          animationNum={3}
          timelineRef={featuresRef}
          customVariants={revealVariants}
          className="sm:col-span-5 relative rounded-2xl overflow-hidden border border-border"
        >
          <div className="relative h-[500px] w-full grid place-content-center">
            <motion.div
              className="relative z-10 rounded-full bg-card shadow-xl ring-border"
              initial={{ scale: 0, rotate: -180 }}
              animate={{
                scale: [0, 1.2, 1],
                rotate: [-180, 10, 0],
              }}
              transition={{
                delay: 2.6,
                duration: 1.0,
                times: [0, 0.6, 1],
                ease: "easeOut",
              }}
            >
              <motion.img
                src="/favicon.svg"
                alt="Logo"
                className="w-24 h-24 translate-y-[3px]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 3.0, duration: 0.5 }}
              />
            </motion.div>

            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 3.8, duration: 0.6 }}
            >
              <Ripple />
            </motion.div>
          </div>
          <article className="absolute right-0 top-0 left-0 w-full bg-gradient-to-b from-card via-card to-transparent p-6 pb-[100px] pointer-events-none">
            <h3 className="px-1 pt-1 text-foreground text-2xl font-medium pointer-events-auto">
             Alltid tilgjengelig support
            </h3>
            <p className="mt-1 px-1 pb-1 font-normal text-muted-foreground text-sm w-full pointer-events-auto">
            Drift, hosting og sikkerhet er inkludert i prisen.
            Du får <strong className="text-foreground">1 time gratis support hver måned</strong>, og rask hjelp hvis noe oppstår, så slipper du å bekymre deg for teknikken.
            </p>
          </article>
          <div className="absolute bottom-6 left-6 z-10">
            <a
              href="/contact"
              className="inline-flex text-base font-medium h-12 px-6 rounded-xl bg-primary text-primary-foreground items-center gap-2 hover:opacity-90 transition-all shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40"
            >
              Ta en prat med oss
            </a>
          </div>
        </TimelineContent>
      </div>
    </section>
  );
};

export default Feature1;
