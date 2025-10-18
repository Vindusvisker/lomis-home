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
      image: "/howitworks/img1.jpg",
      step: "1",
      title: "Vi lager et utkast for deg",
      description:
        "Første steg er at vi setter opp et forslag til nettsiden din. Du får se design og struktur tilpasset din type bedrift, helt uforpliktende.",
      decoration: "decoration1",
    },
    {
      id: 2,
      image: "/howitworks/img2.jpg",
      step: "2",
      title: "Tilpass med innhold",
      description:
        "Når du liker utkastet, sender du oss tekst og bilder. Vi legger det inn, gjør siden personlig og sikrer at alt ser profesjonelt ut.",
      decoration: "decoration2",
    },
    {
      id: 3,
      image: "/howitworks/img3.jpg",
      step: "3",
      title: "Live på én uke",
      description:
        "Nettsiden publiseres innen en uke. Den er ferdig satt opp, driftet og klar til bruk – uten at du trenger å gjøre noe mer.",
      decoration: "decoration3",
    },
  ];

  return (
    <section className="relative pb-20" ref={sectionRef}>
      {/* Header */}
      <article className="max-w-4xl mx-auto text-center space-y-4 px-8 py-24">
        <TimelineContent
          as="h2"
          animationNum={0}
          timelineRef={sectionRef}
          customVariants={revealVariants}
          className="md:text-5xl sm:text-4xl text-3xl font-medium"
        >
          Veien til ny nettside
        </TimelineContent>
        <TimelineContent
          as="p"
          animationNum={1}
          timelineRef={sectionRef}
          customVariants={revealVariants}
          className="text-muted-foreground text-lg sm:text-xl leading-relaxed"
        >
          Fra ide til ferdig nettside på tre enkle steg
        </TimelineContent>
      </article>

      {/* Sticky Card Gallery - GSAP will create its own scroll space */}
      <Skiper17 cards={steps} />

      {/* CTA Section with Free Trial */}
      <div className="max-w-3xl mx-auto text-center space-y-6 px-8 py-12">
        <TimelineContent
          as="p"
          animationNum={5}
          timelineRef={sectionRef}
          customVariants={revealVariants}
          className="text-muted-foreground text-lg"
        >
          Få nettsiden publisert og bruk den som om den var deres egen. Etter to uker bestemmer dere om dere vil fortsette. Ingen binding, ingen risiko.
        </TimelineContent>

        <TimelineContent
          as="div"
          animationNum={6}
          timelineRef={sectionRef}
          customVariants={revealVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href="/contact"
            className="inline-flex text-lg font-semibold h-14 px-10 rounded-xl bg-primary text-primary-foreground items-center gap-3 hover:opacity-90 transition-all shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40"
          >
            <CheckCircle2 className="w-6 h-6" />
            Få ditt første utkast
          </a>
        </TimelineContent>
      </div>
    </section>
  );
};

export default HowItWorks;
