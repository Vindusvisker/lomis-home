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
          <span className="font-semibold bg-gradient-to-r from-red-500 to-orange-600 bg-clip-text text-transparent">
            bygget for deg
          </span>
        </TimelineContent>
        <TimelineContent
          as="p"
          animationNum={2}
          timelineRef={featuresRef}
          customVariants={revealVariants}
          className="text-gray-600 text-lg sm:text-xl leading-relaxed sm:w-[70%] w-full mx-auto"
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
          className="sm:col-span-6 flex flex-col items-center justify-center overflow-hidden relative w-full border border-neutral-200 bg-gradient-to-b from-neutral-100 rounded-2xl h-[450px]"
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
            <motion.svg
              width="141"
              height="158"
              viewBox="0 0 141 158"
              className="w-10 h-10"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.0, duration: 0.5 }}
            >
              <motion.path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M0.00177539 40.2937V10.7691C0.00177539 7.83876 1.34975 5.27468 4.04569 3.0769C6.56192 1.02564 9.61732 0 13.2119 0H78.1843C82.4979 0 86.1823 1.24542 89.2377 3.73624C92.2932 6.22705 93.8209 9.15741 93.8209 12.5273V23.5162C93.8209 26.5931 94.7195 29.4502 96.5168 32.0876C98.3141 34.7249 100.83 36.7762 104.065 38.2414C107.121 39.8531 110.536 40.7322 114.31 40.8787H125.633C129.767 40.8787 133.361 42.0508 136.417 44.3951C139.472 46.886 141 49.8896 141 53.406V112.402C141 112.531 140.999 112.661 140.998 112.791V146.94C140.998 149.949 139.65 152.583 136.954 154.84C134.438 156.947 131.383 158 127.788 158H62.8157C58.5021 158 54.8177 156.721 51.7623 154.163C48.7068 151.605 47.1791 148.595 47.1791 145.134V133.848C47.1791 130.688 46.2805 127.754 44.4832 125.045C42.6859 122.337 40.1697 120.23 36.9345 118.725C33.8791 117.07 30.4642 116.167 26.6899 116.016H15.3669C11.2331 116.016 7.63853 114.813 4.58312 112.405C1.52771 109.847 0 106.762 0 103.151V40.6286C0 40.5168 0.000592719 40.4052 0.00177539 40.2937ZM93.5513 114.128V44.8347C93.5513 43.8091 93.1918 42.93 92.4729 42.1974C91.5742 41.4648 90.4959 41.0985 89.2377 41.0985H51.2248C49.9667 41.0985 48.8883 41.4648 47.9897 42.1974C47.8517 42.3099 47.7243 42.4258 47.6075 42.5452L47.4487 111.954C47.4487 113.007 47.8082 113.91 48.5271 114.662C49.4258 115.415 50.5041 115.791 51.7623 115.791H89.7752C91.0333 115.791 92.1116 115.415 93.0103 114.662C93.2136 114.492 93.3939 114.314 93.5513 114.128Z"
                fill="#d1d1d1"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 2.2, duration: 1.5 }}
              />
            </motion.svg>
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

          <article className="absolute right-0 bottom-0 left-0 w-full bg-gradient-to-t from-white via-white to-transparent p-6 pt-[100px]">
            <h3 className="px-1 pt-1 text-black text-2xl font-medium">
            Vi kobler sammen alt du trenger
            </h3>
            <p className="mt-1 px-1 pb-1 font-normal text-gray-600 text-sm w-full">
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
          className="sm:col-span-6 border border-neutral-200 rounded-2xl p-4 group flex flex-col justify-between gap-5"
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
              className="lg:text-sm text-xs text-gray-600"
              initial={{ y: -10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 2.0, duration: 0.5 }}
            >
              Med strukturert innhold og innebygd SEO får du en nettside som Google liker, og som hjelper deg å vinne flere besøk.
            </motion.p>
          </article>

          <motion.div
            className="bg-neutral-100 rounded-md w-full h-80 mx-auto overflow-hidden"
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
              <h1 className="text-2xl capitalize font-medium">SEO</h1>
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
                className="h-72 w-72 rounded-full bg-neutral-100 relative z-10 flex justify-center items-center"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 3.2, duration: 0.6, type: "spring" }}
              >
                <motion.span
                  className="text-8xl font-semibold -translate-y-10"
                  initial={{ y: 0 }}
                  animate={{ y: -40 }}
                  transition={{ delay: 3.2, duration: 0.6, type: "spring" }}
                >
                  10%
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
          className="sm:col-span-7 relative border border-neutral-200 p-4 rounded-2xl overflow-hidden"
        >
          <article className="w-full bg-gradient-to-t font-helvetica from-white via-white to-transparent">
            <h3 className="px-1 pt-1 text-black text-2xl font-medium">
             Stå sterkere på nett
            </h3>
            <p className="mt-1 px-1 pb-1 font-normal text-gray-600 text-sm w-full">
            En moderne nettside gjør deg mer synlig uansett hvor kundene dine leter! enten det er Google, Facebook eller andre kanaler. 
            Vi hjelper deg å gi et profesjonelt førsteinntrykk som leder flere til bedriften din.
            </p>
          </article>
          <div className="relative space-y-4 pt-6">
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
        </TimelineContent>

        {/* Synchronized Chat */}
        <TimelineContent
          as="div"
          animationNum={3}
          timelineRef={featuresRef}
          customVariants={revealVariants}
          className="sm:col-span-5 relative rounded-2xl overflow-hidden border border-neutral-200"
        >
          <div className="relative h-[450px] w-full grid place-content-center">
            <motion.svg
              width="141"
              height="158"
              viewBox="0 0 141 158"
              className="w-24 h-24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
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
              <motion.path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M0.00177539 40.2937V10.7691C0.00177539 7.83876 1.34975 5.27468 4.04569 3.0769C6.56192 1.02564 9.61732 0 13.2119 0H78.1843C82.4979 0 86.1823 1.24542 89.2377 3.73624C92.2932 6.22705 93.8209 9.15741 93.8209 12.5273V23.5162C93.8209 26.5931 94.7195 29.4502 96.5168 32.0876C98.3141 34.7249 100.83 36.7762 104.065 38.2414C107.121 39.8531 110.536 40.7322 114.31 40.8787H125.633C129.767 40.8787 133.361 42.0508 136.417 44.3951C139.472 46.886 141 49.8896 141 53.406V112.402C141 112.531 140.999 112.661 140.998 112.791V146.94C140.998 149.949 139.65 152.583 136.954 154.84C134.438 156.947 131.383 158 127.788 158H62.8157C58.5021 158 54.8177 156.721 51.7623 154.163C48.7068 151.605 47.1791 148.595 47.1791 145.134V133.848C47.1791 130.688 46.2805 127.754 44.4832 125.045C42.6859 122.337 40.1697 120.23 36.9345 118.725C33.8791 117.07 30.4642 116.167 26.6899 116.016H15.3669C11.2331 116.016 7.63853 114.813 4.58312 112.405C1.52771 109.847 0 106.762 0 103.151V40.6286C0 40.5168 0.000592719 40.4052 0.00177539 40.2937ZM93.5513 114.128V44.8347C93.5513 43.8091 93.1918 42.93 92.4729 42.1974C91.5742 41.4648 90.4959 41.0985 89.2377 41.0985H51.2248C49.9667 41.0985 48.8883 41.4648 47.9897 42.1974C47.8517 42.3099 47.7243 42.4258 47.6075 42.5452L47.4487 111.954C47.4487 113.007 47.8082 113.91 48.5271 114.662C49.4258 115.415 50.5041 115.791 51.7623 115.791H89.7752C91.0333 115.791 92.1116 115.415 93.0103 114.662C93.2136 114.492 93.3939 114.314 93.5513 114.128Z"
                fill="#3047fa"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ delay: 3.0, duration: 1.5 }}
              />
            </motion.svg>

            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 3.8, duration: 0.6 }}
            >
              <Ripple />
            </motion.div>
          </div>
          <article className="absolute right-0 top-0 left-0 w-full bg-gradient-to-b from-white via-white to-transparent p-6 pb-[100px] pointer-events-none">
            <h3 className="px-1 pt-1 text-black text-2xl font-medium pointer-events-auto">
             Alltid tilgjengelig support
            </h3>
            <p className="mt-1 px-1 pb-1 font-normal text-gray-600 text-sm w-full pointer-events-auto">
            🔒 Drift, hosting og sikkerhet er inkludert i prisen.
            Du får <strong className="text-gray-900">1 time gratis support hver måned</strong>, og rask hjelp hvis noe oppstår, så slipper du å bekymre deg for teknikken.
            </p>
          </article>
          <div className="absolute bottom-6 left-6 z-10">
            <a
              href="/contact"
              className="inline-flex text-base font-medium h-12 px-6 rounded-xl text-white items-center gap-2 bg-gradient-to-r from-red-500 to-orange-600 hover:from-red-600 hover:to-orange-700 transition-all shadow-lg shadow-orange-500/30 hover:shadow-xl hover:shadow-orange-500/40"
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
