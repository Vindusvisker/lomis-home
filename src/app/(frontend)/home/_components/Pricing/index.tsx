"use client";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { TimelineContent } from "@/components/ui/timeline-animation";
import VerticalCutReveal from "@/components/ui/vertical-cut-reveal";
import { cn } from "@/utilities/ui"
import NumberFlow from "@number-flow/react";
import { CheckCheck, Plus } from "lucide-react";
import { motion } from "framer-motion";
import { useRef, useState } from "react";
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
} from "@/components/ui/accordion";
import Link from "next/link";

const plans = [
  {
    name: "Standard",
    description:
      "Perfekt for små og mellomstore bedrifter som trenger en moderne, driftssikker nettside – uten hodebry.",
    price: 899,
    yearlyPrice: 9172, // 899 * 12 * 0.85 = 9,171.6
    isFromPrice: true,
    priceNote: "Pris avhenger av behov og omfang",
    specialOffer: "Start for kun 150 kr/mnd de første 3 månedene",
    buttonText: "Prøv for 150kr/mnd",
    buttonVariant: "default" as const,
    popular: true,
    includes: [
      "Inkludert i prisen:",
      "Ferdig nettside satt opp på 1 uke",
      "Hosting, sikkerhet og drift",
      "1 time support hver måned",
      "Én gratis feature ved oppstart (infoside, booking, nyhetsbrev eller lignende)",
      "Tilgang til CMS – oppdater tekst og bilder selv",
      "Ingen binding – kun 1 mnd oppsigelse",
    ],
    comparison: "Vanlig byråpris: 20–30 000 kr upfront. Hos oss: fra 899 kr/mnd, alt inkludert.",
  },
  {
    name: "Enterprise",
    description:
      "For større bedrifter eller organisasjoner med mer komplekse behov.",
    price: 3999,
    yearlyPrice: 40790, // 3999 * 12 * 0.85 = 40,789.8
    isFromPrice: true,
    priceNote: "Pris avhenger av behov og omfang",
    buttonText: "Få et tilbud",
    buttonVariant: "outline" as const,
    includes: [
      "Alt i Standard Plan, pluss:",
      "Ubegrenset antall sider og innhold",
      "Skreddersydde integrasjoner (CRM, betaling, bookingsystemer osv.)",
      "Prioritert support (samme dag-respons)",
      "Dedikert kontaktperson og kvartalsvise gjennomganger",
      "Flere brukere i CMS med rolle- og rettighetsstyring",
      "Avansert design og visuell profil tilpasset bedriften",
      "Tilgang til rapporter og trafikkstatistikk",
      "Mulighet for flere språk / flerspråklig nettside",
      "Tilgang til ekstra features på forespørsel (f.eks. nettbutikk, medlemsportal)",
    ],
  },
];

const faqData = [
  {
    question: "Hvorfor er abonnement en bedre løsning enn å betale et byrå én gang?",
    answer:
      "Tradisjonelle byråer tar ofte 15-30 000 kr upfront for en nettside. Hos oss betaler du bare en lav månedspris, og alt er inkludert: oppsett, hosting, drift og support. Du slipper å bekymre deg for tekniske feil eller dyre oppdateringer, vi tar oss av alt fortløpende.",
  },
  {
    question: "Kan jeg ikke bare lage en nettside selv?",
    answer:
      "Jo, det kan du. Men de fleste småbedrifter har ikke tid eller lyst til å bruke titalls timer på å lære design, SEO, sikkerhet og drift. Med Nett-Stillaset får du en ferdig løsning på én uke, bygget med moderne teknologi og optimalisert fra start.",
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
    question: "Hva koster det egentlig?",
    answer:
      "De første 3 månedene betaler du kun 150 kr/mnd. Etter det koster abonnementet 999 kr/mnd, og da er alt inkludert: hosting, drift, sikkerhet og support. Du kan også velge å betale kvartalsvis eller årlig.",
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

const PricingSwitch = ({
  onSwitch,
  className,
}: {
  onSwitch: (value: string) => void;
  className?: string;
}) => {
  const [selected, setSelected] = useState("0");

  const handleSwitch = (value: string) => {
    setSelected(value);
    onSwitch(value);
  };

  return (
    <div className={cn("flex justify-center", className)}>
      <div className="relative z-10 mx-auto flex w-fit rounded-xl bg-neutral-50 border border-gray-200 p-1">
        <button
          onClick={() => handleSwitch("0")}
          className={cn(
            "relative z-10 w-fit  h-12 rounded-xl sm:px-6 px-3 sm:py-2 py-1 font-medium transition-colors sm:text-base text-sm",
            selected === "0"
              ? "text-white"
              : "text-muted-foreground hover:text-black",
          )}
        >
          {selected === "0" && (
            <motion.span
              layoutId={"switch"}
              className="absolute top-0 left-0  h-12 w-full rounded-xl border-4 shadow-sm shadow-orange-600 border-orange-600 bg-gradient-to-t from-orange-500 via-orange-400 to-orange-600"
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            />
          )}
          <span className="relative">Månedlig</span>
        </button>

        <button
          onClick={() => handleSwitch("1")}
          className={cn(
            "relative z-10 w-fit h-12 flex-shrink-0 rounded-xl sm:px-6 px-3 sm:py-2 py-1 font-medium transition-colors sm:text-base text-sm",
            selected === "1"
              ? "text-white"
              : "text-muted-foreground hover:text-black",
          )}
        >
          {selected === "1" && (
            <motion.span
              layoutId={"switch"}
              className="absolute top-0 left-0  h-12 w-full rounded-xl border-4 shadow-sm shadow-orange-600 border-orange-600 bg-gradient-to-t from-orange-500 via-orange-400 to-orange-600"
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            />
          )}
          <span className="relative flex items-center gap-2">
            Årlig
            <span className="rounded-full bg-orange-50 px-2 py-0.5 text-xs font-medium text-black">
              Spar 15%
            </span>
          </span>
        </button>
      </div>
    </div>
  );
};

export default function PricingSection5() {
  const [isYearly, setIsYearly] = useState(false);
  const pricingRef = useRef<HTMLDivElement>(null);

  const revealVariants = {
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        delay: i * 0.4,
        duration: 0.5,
      },
    }),
    hidden: {
      filter: "blur(10px)",
      y: -20,
      opacity: 0,
    },
  };

  const togglePricingPeriod = (value: string) =>
    setIsYearly(Number.parseInt(value) === 1);

  return (
    <div
      className="px-4 pt-20 min-h-screen max-w-7xl mx-auto relative"
      ref={pricingRef}
    >
      <article className="text-left mb-6 space-y-4 max-w-3xl">
        <h2 className="md:text-6xl text-4xl font-semibold text-gray-900 mb-4 leading-tight md:leading-tight">
          <VerticalCutReveal
            splitBy="words"
            staggerDuration={0.15}
            staggerFrom="first"
            reverse={true}
            containerClassName="justify-start"
            transition={{
              type: "spring",
              stiffness: 250,
              damping: 40,
              delay: 0,
            }}
          >
            Enkelt og forutsigbart – alt inkludert
          </VerticalCutReveal>
        </h2>

        <TimelineContent
          as="p"
          animationNum={0}
          timelineRef={pricingRef}
          customVariants={revealVariants}
          className="md:text-lg text-base text-gray-600"
        >
          Hos oss får du én løsning som dekker alt: oppsett, hosting, sikkerhet, drift og support. Ingen skjulte kostnader – kun en fast pris du kan stole på.
        </TimelineContent>

        <TimelineContent
          as="div"
          animationNum={1}
          timelineRef={pricingRef}
          customVariants={revealVariants}
        >
          <PricingSwitch onSwitch={togglePricingPeriod} className="w-fit" />
        </TimelineContent>
      </article>

      <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-6 py-6 max-w-7xl">
        {plans.map((plan, index) => (
          <TimelineContent
            key={plan.name}
            as="div"
            animationNum={2 + index}
            timelineRef={pricingRef}
            customVariants={revealVariants}
          >
            <Card
              className={`relative border border-neutral-200 rounded-2xl ${
                plan.popular
                  ? "ring-2 ring-orange-500 bg-orange-50"
                  : "bg-white "
              }`}
            >
              <CardHeader className="text-left ">
                <div className="flex justify-between items-start">
                  <h3 className="xl:text-3xl md:text-2xl text-3xl font-semibold text-gray-900 mb-2">
                    {plan.popular}{plan.name} Plan
                  </h3>
                  {plan.popular && (
                    <div className="">
                      <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                        Mest populær
                      </span>
                    </div>
                  )}
                </div>
                <div className="flex items-baseline mb-2">
                  {plan.isFromPrice && (
                    <span className="text-2xl font-medium text-gray-600 mr-2">
                      Fra
                    </span>
                  )}
                  <span className="text-4xl font-semibold text-gray-900">
                    <NumberFlow
                      value={isYearly ? plan.yearlyPrice : plan.price}
                      className="text-4xl font-semibold"
                    />
                  </span>
                  <span className="text-gray-600 ml-2">
                    kr / {isYearly ? "år" : "mnd"}
                  </span>
                </div>
                {plan.priceNote && (
                  <p className="text-sm text-gray-600 italic mb-3">
                    {plan.priceNote}
                  </p>
                )}
                {plan.specialOffer && !isYearly && (
                  <p className="text-sm text-orange-600 font-medium mb-3">
                    {plan.specialOffer}
                  </p>
                )}
                <p className="text-base text-gray-700 mb-4">
                  {plan.description}
                </p>
              </CardHeader>

              <CardContent className="pt-0">
                <Link
                  href="/contact"
                  className={`w-full mb-6 p-4 text-xl rounded-2xl transition-all duration-300 flex items-center justify-center ${
                    plan.popular
                      ? "bg-gradient-to-t from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 shadow-lg shadow-orange-500 hover:shadow-xl hover:shadow-orange-600 border border-orange-400 text-white"
                      : plan.buttonVariant === "outline"
                        ? "bg-gradient-to-t from-neutral-900 to-neutral-600 hover:from-neutral-800 hover:to-neutral-700 shadow-lg shadow-neutral-900 hover:shadow-xl hover:shadow-black border border-neutral-700 text-white"
                        : ""
                  }`}
                >
                  {plan.buttonText}
                </Link>

                <div className="space-y-3 pt-4 border-t border-neutral-200">
                  <h4 className="font-semibold text-base text-gray-900 mb-3">
                    {plan.includes[0]}
                  </h4>
                  <ul className="space-y-3">
                    {plan.includes.slice(1).map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start">
                        <span className="h-5 w-5 bg-white border-2 border-orange-500 rounded-full grid place-content-center mt-0.5 mr-3 flex-shrink-0">
                          <CheckCheck className="h-3 w-3 text-orange-500" />
                        </span>
                        <span className="text-sm text-gray-700 leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {plan.comparison && (
                  <div className="mt-6 p-4 bg-orange-50 border border-orange-200 rounded-lg">
                    <p className="text-sm text-gray-700 italic">
                      {plan.comparison}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TimelineContent>
        ))}

        {/* FAQ Section - Third column on large screens */}
        <TimelineContent
          as="div"
          animationNum={4}
          timelineRef={pricingRef}
          customVariants={revealVariants}
          className="lg:col-span-1 md:col-span-2 flex flex-col"
        >
          {/* Title section - moves off screen on large displays */}
          <article className="text-center space-y-3 mb-12 lg:-mt-48">
            <TimelineContent
              as="span"
              animationNum={5}
              timelineRef={pricingRef}
              customVariants={revealVariants}
              className="text-sm font-semibold"
            >
              SPØRSMÅL?
            </TimelineContent>

            <h2 className="sm:text-5xl text-4xl font-medium">
              <VerticalCutReveal
                splitBy="words"
                staggerDuration={0.08}
                staggerFrom="first"
                reverse={true}
                containerClassName="justify-center"
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 35,
                  delay: 0.2,
                }}
              >
                Ofte stilte spørsmål
              </VerticalCutReveal>
            </h2>
          </article>

          <div className="flex-1">

        <TimelineContent
          as="div"
          animationNum={6}
          timelineRef={pricingRef}
          customVariants={revealVariants}
        >
          <Accordion defaultValue="item-2">
            {faqData.map((item, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="mb-0 rounded-xl bg-neutral-100 border border-neutral-200 w-full data-[active]:pb-3 mt-3"
              >
                <TimelineContent
                  as="div"
                  animationNum={7 + index}
                  timelineRef={pricingRef}
                  customVariants={revealVariants}
                >
                  <AccordionHeader
                    customIcon
                    className="hover:no-underline p-0 pl-4 py-1 relative data-[active]:bg-transparent hover:bg-transparent text-neutral-950 hover:text-neutral-950  data-[active]:text-neutral-950 sm:text-base text-sm"
                  >
                    <span className="font-medium">{item.question}</span>
                    <span className="relative group-data-[active]:rotate-90 border border-neutral-200 bg-white text-neutral-950 p-2 -translate-x-1 rounded-xl">
                      <Plus className="group-data-[active]:rotate-90 transition-all duration-300" />
                    </span>
                  </AccordionHeader>
                </TimelineContent>
                <TimelineContent
                  as="div"
                  animationNum={7 + index}
                  timelineRef={pricingRef}
                  customVariants={revealVariants}
                >
                  <AccordionPanel
                    className="space-y-4 w-full mx-auto  bg-neutral-100"
                    articleClassName="pt-3 px-2 bg-neutral-100"
                  >
                    <p className="text-sm sm:text-base">{item.answer}</p>
                  </AccordionPanel>
                </TimelineContent>
              </AccordionItem>
            ))}
          </Accordion>
        </TimelineContent>
          </div>
        </TimelineContent>
      </div>
    </div>
  );
}
