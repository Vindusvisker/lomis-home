"use client";
import { TimelineContent } from "@/components/ui/timeline-animation";
import VerticalCutReveal from "../../../../../components/ui/vertical-cut-reveal";
import WordAnimator from "@/components/ui/word-animator";
import { ArrowRight } from "lucide-react";
import { FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";
import { useRef } from "react";
import Link from "next/link";

export default function About() {
  const heroRef = useRef<HTMLDivElement>(null);
  const revealVariants = {
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        delay: i * 0.1,
        duration: 0.2,
      },
    }),
    hidden: {
      filter: "blur(10px)",
      y: -20,
      opacity: 0,
    },
  };
  const scaleVariants = {
    visible: (i: number) => ({
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        delay: i * 0.1,
        duration: 0.2,
      },
    }),
    hidden: {
      filter: "blur(10px)",
      opacity: 0,
    },
  };
  return (
    <section id="about" className="py-8 px-4" ref={heroRef}>
      <div className="max-w-6xl mx-auto">
        <div className="relative">
          {/* Header with social icons */}
          <div className="flex justify-between items-center mb-8 w-[85%] absolute lg:top-4 md:top-0 sm:-top-2 -top-3 z-10">
            <div className="flex items-center gap-2  text-xl">
              <span className="text-red-500 animate-spin">✱</span>
              <TimelineContent
                as="span"
                animationNum={0}
                timelineRef={heroRef}
                customVariants={revealVariants}
                className="text-sm font-medium text-gray-600"
              >
                BAK NETT-STILLASET
              </TimelineContent>
            </div>
            <div className="flex gap-4">
              <TimelineContent
                as="a"
                animationNum={0}
                timelineRef={heroRef}
                customVariants={revealVariants}
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="md:w-10 md:h-10 w-8 h-8 border border-orange-200 bg-orange-50 hover:bg-orange-100 dark:bg-orange-950 dark:hover:bg-orange-900 rounded-lg flex items-center justify-center cursor-pointer transition-colors"
              >
                <FaFacebook className="md:w-5 md:h-5 w-4 h-4 text-orange-600 dark:text-orange-400" />
              </TimelineContent>
              <TimelineContent
                as="a"
                animationNum={1}
                timelineRef={heroRef}
                customVariants={revealVariants}
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="md:w-10 md:h-10 w-8 h-8 border border-orange-200 bg-orange-50 hover:bg-orange-100 dark:bg-orange-950 dark:hover:bg-orange-900 rounded-lg flex items-center justify-center cursor-pointer transition-colors"
              >
                <FaInstagram className="md:w-5 md:h-5 w-4 h-4 text-orange-600 dark:text-orange-400" />
              </TimelineContent>
              <TimelineContent
                as="a"
                animationNum={2}
                timelineRef={heroRef}
                customVariants={revealVariants}
                href="https://www.linkedin.com/in/marcus-ruud-25936a260/"
                target="_blank"
                rel="noopener noreferrer"
                className="md:w-10 md:h-10 w-8 h-8 border border-orange-200 bg-orange-50 hover:bg-orange-100 dark:bg-orange-950 dark:hover:bg-orange-900 rounded-lg flex items-center justify-center cursor-pointer transition-colors"
              >
                <FaLinkedin className="md:w-5 md:h-5 w-4 h-4 text-orange-600 dark:text-orange-400" />
              </TimelineContent>
              <TimelineContent
                as="a"
                animationNum={3}
                timelineRef={heroRef}
                customVariants={revealVariants}
                href="https://www.youtube.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="md:w-10 md:h-10 w-8 h-8 border border-orange-200 bg-orange-50 hover:bg-orange-100 dark:bg-orange-950 dark:hover:bg-orange-900 rounded-lg flex items-center justify-center cursor-pointer transition-colors"
              >
                <FaYoutube className="md:w-5 md:h-5 w-4 h-4 text-orange-600 dark:text-orange-400" />
              </TimelineContent>
            </div>
          </div>

          <TimelineContent
            as="figure"
            animationNum={4}
            timelineRef={heroRef}
            customVariants={scaleVariants}
            className="relative group"
          >
            <svg
              className="w-full"
              width={"100%"}
              height={"100%"}
              viewBox="0 0 100 40"
            >
              <defs>
                <clipPath
                  id="clip-inverted"
                  clipPathUnits={"objectBoundingBox"}
                >
                  <path
                    d="M0.0998072 1H0.422076H0.749756C0.767072 1 0.774207 0.961783 0.77561 0.942675V0.807325C0.777053 0.743631 0.791844 0.731953 0.799059 0.734076H0.969813C0.996268 0.730255 1.00088 0.693206 0.999875 0.675159V0.0700637C0.999875 0.0254777 0.985045 0.00477707 0.977629 0H0.902473C0.854975 0 0.890448 0.138535 0.850165 0.138535H0.0204424C0.00408849 0.142357 0 0.180467 0 0.199045V0.410828C0 0.449045 0.0136283 0.46603 0.0204424 0.469745H0.0523086C0.0696245 0.471019 0.0735527 0.497877 0.0733523 0.511146V0.915605C0.0723903 0.983121 0.090588 1 0.0998072 1Z"
                    fill="#D9D9D9"
                  />
                </clipPath>
              </defs>
              <image
                clipPath="url(#clip-inverted)"
                preserveAspectRatio="xMidYMid slice"
                width={"100%"}
                height={"100%"}
                xlinkHref="https://images.unsplash.com/photo-1718601980986-0ce75101d52d?w=1200&auto=format&fit=crop"
              ></image>
            </svg>
          </TimelineContent>

          {/* Stats */}
          <div className="flex flex-wrap lg:justify-start justify-between items-center py-3 text-sm">
            <TimelineContent
              as="div"
              animationNum={5}
              timelineRef={heroRef}
              customVariants={revealVariants}
              className="flex gap-4"
            >
              <div className="flex items-center gap-2 mb-2 sm:text-base text-xs">
                <span className="text-red-500 font-bold">10+</span>
                <span className="text-gray-600">prosjekter levert</span>
                <span className="text-gray-300">|</span>
              </div>
              <div className="flex items-center gap-2 mb-2 sm:text-base text-xs">
                <span className="text-red-500 font-bold">3 års</span>
                <span className="text-gray-600">erfaring</span>
              </div>
            </TimelineContent>
            <div className="lg:absolute right-0 bottom-16 flex lg:flex-col flex-row-reverse lg:gap-0 gap-4">
              <TimelineContent
                as="div"
                animationNum={6}
                timelineRef={heroRef}
                customVariants={revealVariants}
                className="flex lg:text-4xl sm:text-3xl text-2xl items-center gap-2 mb-2"
              >
                <span className="text-red-500 font-semibold">Marcus Ruud</span>
              </TimelineContent>
              <TimelineContent
                as="div"
                animationNum={13}
                timelineRef={heroRef}
                customVariants={revealVariants}
                className="text-gray-600 text-sm mb-8"
              >
                Fullstack Utvikler | Gründer
              </TimelineContent>
            </div>
          </div>
        </div>
        {/* Main Content */}
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            {/* <TimelineContent as="h1" animationNum={8} timelineRef={heroRef} customVariants={revealVariants} className="text-4xl md:text-5xl !leading-[110%] font-semibold text-gray-900 mb-8">
              Crafting Words That Make a Difference.
            </TimelineContent> */}
            <h1 className="sm:text-4xl md:text-5xl text-2xl !leading-[110%] font-semibold text-gray-900 mb-8">
              <VerticalCutReveal
                splitBy="words"
                staggerDuration={0.1}
                staggerFrom="first"
                reverse={true}
                transition={{
                  type: "spring",
                  stiffness: 250,
                  damping: 30,
                  delay: 3,
                }}
              >
                Jeg bygger nettsider som gjør hverdagen enklere.
              </VerticalCutReveal>
            </h1>

            <TimelineContent
              as="div"
              animationNum={9}
              timelineRef={heroRef}
              customVariants={revealVariants}
              className="grid md:grid-cols-2 gap-8 text-gray-600"
            >
              <TimelineContent
                as="div"
                animationNum={10}
                timelineRef={heroRef}
                customVariants={revealVariants}
                className="sm:text-lg text-base"
              >
                <p className="leading-relaxed text-gray-700">
                Min reise startet med å utvikle <span className="font-semibold text-gray-900">digitale løsninger</span> for oppstartsbedrifter,
                og i dag hjelper jeg <span className="font-semibold text-gray-900">små bedrifter</span> med å få <span className="font-bold bg-gradient-to-r from-red-500 to-orange-600 bg-clip-text text-transparent">profesjonelle nettsider</span>, samt større bedrifter med å utvikle <span className="font-semibold text-gray-900">enterprise software</span>!
                Med <span className="font-bold text-red-500">Nett-Stillaset</span> har jeg laget en <span className="font-semibold text-gray-900">komplett plattform</span> som tar hånd om både <span className="font-semibold text-gray-900">oppsett</span>, <span className="font-semibold text-gray-900">drift</span> og <span className="font-semibold text-gray-900">support</span>.
                </p>
              </TimelineContent>
              <TimelineContent
                as="div"
                animationNum={11}
                timelineRef={heroRef}
                customVariants={revealVariants}
                className="sm:text-lg text-base"
              >
                <p className="leading-relaxed text-gray-700">
                Hver bedrift har <span className="font-semibold text-gray-900">unike behov</span>, og min styrke er å kombinere <span className="font-semibold text-gray-900">teknisk kompetanse</span> med <span className="font-semibold text-gray-900">forståelse for brukeren</span>.
                Jeg bygger løsninger som ikke bare <span className="font-semibold text-gray-900">ser bra ut</span>, men som <span className="font-bold bg-gradient-to-r from-red-500 to-orange-600 bg-clip-text text-transparent">fungerer stabilt</span> og <span className="font-bold text-gray-900">skalerer</span> med bedriften din.
                Når du samarbeider med meg, snakker du <span className="font-bold bg-gradient-to-r from-red-500 to-orange-600 bg-clip-text text-transparent">direkte med utvikleren</span>, <span className="font-semibold text-gray-900">ingen mellomledd</span>, ingen unødvendig ventetid.
                </p>
              </TimelineContent>
            </TimelineContent>
          </div>

          <div className="md:col-span-1">
            <div className="text-right">
              <TimelineContent
                as="div"
                animationNum={14}
                timelineRef={heroRef}
                customVariants={revealVariants}
                className="mb-6"
              >
                <h2 className="text-gray-900 font-semibold mb-4 text-2xl sm:text-3xl md:text-4xl leading-tight">
                  Klar for å få skreddersydd en
                  <br />
                  <span className="inline-flex items-center gap-2">
                    <WordAnimator
                      words={[
                        "nettside",
                        "bloggside",
                        "landingsside",
                        "bedriftsside",
                        "dugnadsside",
                        "portefølje",
                        "foreningsside",
                        "restaurantmeny",
                        "håndverkerside",
                        "booking-side",
                        "nettavis"
                      ]}
                      duration={1.5}
                      className="dark:bg-neutral-800 bg-gray-200"
                    />
                  </span>
                  <br />
                  uten hodebry?
                </h2>
              </TimelineContent>

              <TimelineContent
                as="div"
                animationNum={15}
                timelineRef={heroRef}
                customVariants={revealVariants}
              >
                <Link
                  href="/contact"
                  className="text-base font-medium h-12 px-6 rounded-xl text-white flex items-center gap-2 bg-gradient-to-r from-red-500 to-orange-600 hover:from-red-600 hover:to-orange-700 transition-all shadow-lg shadow-orange-500/30 hover:shadow-xl hover:shadow-orange-500/40 group w-fit ml-auto"
                >
                  La oss ta en prat <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </TimelineContent>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export { About };
