"use client";
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
} from "@/components/ui/accordion";

import { TimelineContent } from "@/components/ui/timeline-animation";
import VerticalCutReveal from "@/components/ui/vertical-cut-reveal";
import { Plus } from "lucide-react";
import { useRef } from "react";
import { CpuArchitecture } from "../Hero/cpu-architecture";

type FAQItem = {
  question: string;
  answer: string;
};

const faqData: FAQItem[] = [
  {
    question: "Hvorfor er abonnement en bedre løsning enn å betale et byrå én gang?",
    answer:
      "Tradisjonelle byråer tar ofte 15-30 000 kr upfront for en nettside. Hos oss betaler du bare en lav månedspris, og alt er inkludert: oppsett, hosting, drift og support. Du slipper å bekymre deg for tekniske feil eller dyre oppdateringer, vi tar oss av alt fortløpende.",
  },
  {
    question: "Kan jeg ikke bare lage en nettside selv?",
    answer:
      "Jo, det kan du. Men de fleste småbedrifter har ikke tid eller lyst til å bruke titalls timer på å lære design, SEO, sikkerhet og drift. Med Lomis får du en ferdig løsning på én uke, bygget med moderne teknologi og optimalisert fra start.",
  },
  {
    question: "Kan jeg tilpasse siden selv etter at den er satt opp?",
    answer:
      "Ja! Du får et brukervennlig CMS (Payload) med guider og enkle moduler. Der kan du legge til bloggposter, oppdatere tekst og bilder selv helt uten tekniske kunnskaper. Trenger du større endringer, kan du kontakte oss for support eller nye features.",
  },
  {
    question: "Hvilken plattform bygger dere nettsidene i?",
    answer:
      "Vi bruker moderne webteknologi (Next.js + Payload CMS) i stedet for WordPress og Elementor. Det betyr lynrask ytelse, bedre sikkerhet og fleksibilitet for fremtiden. Du får et system som er bygget for 2025, ikke 2010.",
  },
  {
    question: "Hva skjer hvis jeg trenger mer enn det som er inkludert?",
    answer:
      "Én time support hver måned er inkludert. Hvis du trenger større endringer eller nye features, avtaler vi pris på forhånd (750–1500 kr/time avhengig av omfang). Du kan også få én gratis feature ved oppstart – som for eksempel en ekstra infoside, booking eller nyhetsbrev.",
  },
  {
    question: "Er det bindingstid på abonnementet?",
    answer:
      "Nei, kun én måneds oppsigelse. Du betaler så lenge du ønsker å bruke løsningen. Hvis du ønsker å avslutte, kan du få med deg innhold og domene.",
  },
  {
    question: "Hvordan fungerer domenet?",
    answer:
      "Enten kan vi registrere domene for deg og håndtere alt det tekniske, eller så kan du beholde det selv og vi setter opp siden på ditt eksisterende domene. Du velger hva som passer best",
  },
  {
    question: "Hvor lang tid tar det å få nettsiden ferdig?",
    answer:
      "Vanlig leveringstid er én uke. Vi setter opp en ferdig nettside basert på din bedrift, som vi kan tilpasse videre med farger, bilder og tekst.",
  },
  {
    question: "Kan jeg prøve før jeg forplikter meg?",
    answer:
      "Ja! Du får prøve nettsiden gratis i 2 uker. Vi lager et utkast (f.eks. frisør-preset med bilder og booking), og du tester den i sanntid. Liker du den, fortsetter vi. Hvis ikke, tar vi den ned—helt uten kostnad eller forpliktelser.",
  },
  {
    question: "Hva koster det egentlig?",
    answer:
      "De første 3 månedene betaler du kun 150 kr/mnd. Etter det koster abonnementet 999 kr/mnd, og da er alt inkludert: hosting, drift, sikkerhet og support. Du kan også velge å betale kvartalsvis eller årlig. Og ja—du får prøve gratis i 2 uker før du bestemmer deg!",
  },
  {
    question: "Hva skiller dere fra byråer som Nettsmed?",
    answer:
      "Vi bygger ikke på WordPress eller Elementor. Vi har utviklet vårt eget moderne system som gir raskere sider, enklere drift og høyere sikkerhet. Hos oss snakker du direkte med utvikleren, ikke et mellomledd. Du får personlig service og et system som vokser med deg.",
  },
  {
    question: "Hva skjer hvis jeg slutter å betale?",
    answer:
      "Slutter du å betale, avsluttes abonnementet og nettsiden tas ned. Domenet ditt får du beholde, og alt innholdet kan eksporteres slik at du eier tekst og bilder. Selve systemet (kode og plattform) er en del av tjenesten vår og følger ikke med videre.",
  }
];

export default function Faqs1() {
  const faqsRef = useRef<HTMLDivElement>(null);
  const revealVariants = {
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        delay: i * 0.05,
        duration: 0.2,
      },
    }),
    hidden: {
      filter: "blur(10px)",
      y: 0,
      opacity: 0,
    },
  };

  return (
    <div
      className="py-20 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto relative"
      ref={faqsRef}
    >
      {/* CPU Background Graphic */}
      <div className="absolute inset-0 hidden lg:flex items-center justify-center pointer-events-none overflow-hidden opacity-20 -translate-x-[30%] -translate-y-[-20%]">
        <CpuArchitecture
          text="Lomis"
          className="scale-150 [mask-image:radial-gradient(ellipse_55%_50%_at_50%_50%,#000_70%,transparent_95%)]"
        />
      </div>

      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start relative z-10">
        {/* Left side - Graphic/Stats */}
        <div>
          <article className="space-y-4 mb-8">
            <TimelineContent
              as="span"
              animationNum={0}
              timelineRef={faqsRef}
              customVariants={revealVariants}
              className="text-sm font-normal text-muted-foreground"
            >
              SPØRSMÅL & SVAR
            </TimelineContent>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light">
              <VerticalCutReveal
                splitBy="words"
                staggerDuration={0.08}
                staggerFrom="first"
                reverse={true}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 35,
                  delay: 0.2,
                }}
              >
                Alt du trenger å vite
              </VerticalCutReveal>
            </h2>

            <TimelineContent
              as="p"
              animationNum={1}
              timelineRef={faqsRef}
              customVariants={revealVariants}
              className="text-lg text-muted-foreground leading-relaxed"
            >
              Vi har samlet de vanligste spørsmålene her. Finner du ikke svar? Ta gjerne kontakt.
            </TimelineContent>
          </article>    
        </div>

        {/* Right side - FAQ Accordion */}
        <TimelineContent
          as="div"
          animationNum={5}
          timelineRef={faqsRef}
          customVariants={revealVariants}
        >
          <Accordion defaultValue="item-0">
          {faqData.map((item, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="mb-0 rounded-xl bg-muted border border-border w-full data-[active]:pb-3 mt-3"
            >
              <TimelineContent
                as="div"
                animationNum={2 + index}
                timelineRef={faqsRef}
                customVariants={revealVariants}
              >
                <AccordionHeader
                  customIcon
                  className="hover:no-underline p-0 pl-4 py-1 relative data-[active]:bg-transparent hover:bg-transparent text-foreground hover:text-foreground data-[active]:text-foreground sm:text-base text-sm"
                >
                  <span className="font-medium">{item.question}</span>
                  <span className="relative group-data-[active]:rotate-90 border border-border bg-card text-foreground p-2 -translate-x-1 rounded-xl">
                    <Plus className="group-data-[active]:rotate-90 transition-all duration-300" />
                  </span>
                </AccordionHeader>
              </TimelineContent>
              <TimelineContent
                as="div"
                animationNum={2 + index}
                timelineRef={faqsRef}
                customVariants={revealVariants}
              >
                <AccordionPanel
                  className="space-y-4 w-full mx-auto bg-muted"
                  articleClassName="pt-3 px-2 bg-muted"
                >
                  <p className="text-sm sm:text-base">{item.answer}</p>
                </AccordionPanel>
              </TimelineContent>
            </AccordionItem>
          ))}
        </Accordion>
      </TimelineContent>
      </div>
    </div>
  );
} 