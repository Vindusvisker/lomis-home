"use client";
import { useRef } from "react";
import { TimelineContent } from "@/components/ui/timeline-animation";
import { CheckCircle2 } from "lucide-react";
import { Skiper17 } from "./gallery-how";

const HowItWorks = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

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

  const steps = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=800&h=1200&fit=crop",
      step: "1",
      title: "Vi lager et utkast for deg",
      description:
        "Du får se en ferdig mockup (frisør-preset med bilder/booking). Ingen forpliktelser.",
      decoration: "decoration1",
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?w=800&h=1200&fit=crop",
      step: "2",
      title: "Tilpass med innhold",
      description:
        "Du sender bilder, priser og booking-lenke (Timma/Ledigtime e.l.). Jeg fikser resten.",
      decoration: "decoration2",
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=1200&fit=crop",
      step: "3",
      title: "Live på én uke",
      description:
        "Mobilvennlig, rask og klar for Google/Maps—hosting, drift og sikkerhet er inkludert.",
      decoration: "decoration3",
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=1200&fit=crop",
      step: "4",
      title: "Prøv gratis i 2 uker",
      description:
        "Test siden i sanntid. Liker du den, fortsetter vi. Hvis ikke, tar jeg den ned—enkelt.",
      decoration: "decoration4",
    },
  ];

  return (
    <section className="relative" ref={sectionRef}>
      {/* Header */}
      <article className="max-w-4xl mx-auto text-center space-y-4 px-8 py-24">
        <TimelineContent
          as="h2"
          animationNum={0}
          timelineRef={sectionRef}
          customVariants={revealVariants}
          className="md:text-5xl sm:text-4xl text-3xl font-medium"
        >
          Slik fungerer det
        </TimelineContent>
        <TimelineContent
          as="p"
          animationNum={1}
          timelineRef={sectionRef}
          customVariants={revealVariants}
          className="text-muted-foreground text-lg sm:text-xl leading-relaxed"
        >
          Fra ide til ferdig nettside på bare fire enkle steg
        </TimelineContent>
      </article>

      {/* Sticky Card Gallery - GSAP will create its own scroll space */}
      <Skiper17 cards={steps} />

      {/* CTA Buttons */}
      <TimelineContent
        as="div"
        animationNum={6}
        timelineRef={sectionRef}
        customVariants={revealVariants}
        className="flex flex-col sm:flex-row gap-4 justify-center items-center"
      >
        <a
          href="/contact"
          className="inline-flex text-base font-medium h-12 px-8 rounded-xl bg-primary text-primary-foreground items-center gap-2 hover:opacity-90 transition-all shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40"
        >
          <CheckCircle2 className="w-5 h-5" />
          Book 15 min demo
        </a>
        <a
          href="#example"
          className="inline-flex text-base font-medium h-12 px-8 rounded-xl border-2 border-border bg-card text-foreground items-center gap-2 hover:bg-muted transition-all"
        >
          Se et eksempel (frisør)
        </a>
      </TimelineContent>

      {/* Optional: Niche-specific microcopy */}
      <TimelineContent
        as="div"
        animationNum={7}
        timelineRef={sectionRef}
        customVariants={revealVariants}
        className="mt-12 max-w-2xl mx-auto"
      >
        <div className="border border-border rounded-2xl p-6 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20">
          <h4 className="text-lg font-semibold mb-3 text-foreground">
            Bygd for frisører
          </h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
              <span>Galleri med arbeid, priser og ett klikk til booking (Timma/Ledigtime)</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
              <span>Få flere bookinger fra Google—ikke bare fra Instagram</span>
            </li>
          </ul>
        </div>
      </TimelineContent>
    </section>
  );
};

export default HowItWorks;
