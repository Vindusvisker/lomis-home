'use client'
import { TimelineContent } from '@/components/ui/timeline-animation'
import VerticalCutReveal from '../../../../../components/ui/vertical-cut-reveal'
import { FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from 'react-icons/fa'
import { useRef } from 'react'

export default function About() {
  const heroRef = useRef<HTMLDivElement>(null)
  const revealVariants = {
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      filter: 'blur(0px)',
      transition: {
        delay: i * 0.1,
        duration: 0.2,
      },
    }),
    hidden: {
      filter: 'blur(10px)',
      y: -20,
      opacity: 0,
    },
  }
  const scaleVariants = {
    visible: (i: number) => ({
      opacity: 1,
      filter: 'blur(0px)',
      transition: {
        delay: i * 0.1,
        duration: 0.2,
      },
    }),
    hidden: {
      filter: 'blur(10px)',
      opacity: 0,
    },
  }
  return (
    <section id="about" className="py-8 px-4" ref={heroRef}>
      <div className="max-w-6xl mx-auto">
        <div className="relative">
          {/* Header with stats and social icons */}
          <div className="flex lg:flex-row flex-col gap-4 lg:gap-0 lg:justify-between lg:items-center mb-8 lg:w-[85%] w-full lg:absolute relative lg:top-4 top-0 z-10">
            <TimelineContent
              as="div"
              animationNum={0}
              timelineRef={heroRef}
              customVariants={revealVariants}
              className="flex gap-4"
            >
              <div className="flex items-center gap-2 sm:text-base text-xs">
                <span className="text-primary font-normal">10+</span>
                <span className="text-muted-foreground">prosjekter levert</span>
                <span className="text-border">|</span>
              </div>
              <div className="flex items-center gap-2 sm:text-base text-xs">
                <span className="text-primary font-normal">3 års</span>
                <span className="text-muted-foreground">erfaring</span>
              </div>
            </TimelineContent>
            <div className="flex gap-4 lg:justify-end">
              <TimelineContent
                as="a"
                animationNum={1}
                timelineRef={heroRef}
                customVariants={revealVariants}
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="md:w-10 md:h-10 w-8 h-8 border border-border/50 bg-card hover:bg-card/80 rounded-lg flex items-center justify-center cursor-pointer transition-colors"
              >
                <FaFacebook className="md:w-5 md:h-5 w-4 h-4 text-card-foreground" />
              </TimelineContent>
              <TimelineContent
                as="a"
                animationNum={2}
                timelineRef={heroRef}
                customVariants={revealVariants}
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="md:w-10 md:h-10 w-8 h-8 border border-border/50 bg-card hover:bg-card/80 rounded-lg flex items-center justify-center cursor-pointer transition-colors"
              >
                <FaInstagram className="md:w-5 md:h-5 w-4 h-4 text-card-foreground" />
              </TimelineContent>
              <TimelineContent
                as="a"
                animationNum={3}
                timelineRef={heroRef}
                customVariants={revealVariants}
                href="https://www.linkedin.com/in/marcus-ruud-25936a260/"
                target="_blank"
                rel="noopener noreferrer"
                className="md:w-10 md:h-10 w-8 h-8 border border-border/50 bg-card hover:bg-card/80 rounded-lg flex items-center justify-center cursor-pointer transition-colors"
              >
                <FaLinkedin className="md:w-5 md:h-5 w-4 h-4 text-card-foreground" />
              </TimelineContent>
              <TimelineContent
                as="a"
                animationNum={4}
                timelineRef={heroRef}
                customVariants={revealVariants}
                href="https://www.youtube.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="md:w-10 md:h-10 w-8 h-8 border border-border/50 bg-card hover:bg-card/80 rounded-lg flex items-center justify-center cursor-pointer transition-colors"
              >
                <FaYoutube className="md:w-5 md:h-5 w-4 h-4 text-card-foreground" />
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
            {/* Desktop SVG with custom clip path */}
            <svg className="w-full hidden lg:block" width={'100%'} height={'100%'} viewBox="0 0 100 40">
              <defs>
                <clipPath id="clip-inverted" clipPathUnits={'objectBoundingBox'}>
                  <path
                    d="M0.0998072 1H0.422076H0.749756C0.767072 1 0.774207 0.961783 0.77561 0.942675V0.807325C0.777053 0.743631 0.791844 0.731953 0.799059 0.734076H0.969813C0.996268 0.730255 1.00088 0.693206 0.999875 0.675159V0.0700637C0.999875 0.0254777 0.985045 0.00477707 0.977629 0H0.902473C0.854975 0 0.890448 0.138535 0.850165 0.138535H0.0204424C0.00408849 0.142357 0 0.180467 0 0.199045V0.410828C0 0.449045 0.0136283 0.46603 0.0204424 0.469745H0.0523086C0.0696245 0.471019 0.0735527 0.497877 0.0733523 0.511146V0.915605C0.0723903 0.983121 0.090588 1 0.0998072 1Z"
                    fill="#D9D9D9"
                  />
                </clipPath>
              </defs>
              <image
                clipPath="url(#clip-inverted)"
                preserveAspectRatio="xMidYMid slice"
                width={'100%'}
                height={'100%'}
                xlinkHref="https://images.unsplash.com/photo-1718601980986-0ce75101d52d?w=1200&auto=format&fit=crop"
              ></image>
            </svg>
            {/* Mobile/Tablet rounded square image */}
            <div className="lg:hidden w-full aspect-square rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1718601980986-0ce75101d52d?w=1200&auto=format&fit=crop"
                alt="About"
                className="w-full h-full object-cover"
              />
            </div>
          </TimelineContent>

          {/* Name and title */}
          <div className="flex flex-wrap lg:justify-start justify-between items-center py-3 text-sm">
            <div className="lg:absolute relative right-0 lg:bottom-[1rem] bottom-0 flex lg:flex-col flex-col-reverse lg:gap-0 gap-3 w-full lg:w-auto justify-between lg:justify-end">
              <TimelineContent
                as="div"
                animationNum={6}
                timelineRef={heroRef}
                customVariants={revealVariants}
                className="flex lg:text-4xl sm:text-3xl text-2xl items-center gap-2 lg:mb-2 mb-0"
              >
                <span className="text-primary font-medium">Marcus Ruud</span>
              </TimelineContent>
              <TimelineContent
                as="div"
                animationNum={13}
                timelineRef={heroRef}
                customVariants={revealVariants}
                className="text-muted-foreground text-sm lg:mb-8 mb-0"
              >
                Fullstack Utvikler | Gründer
              </TimelineContent>
            </div>
          </div>
        </div>
        {/* Main Content */}
        <div className="grid md:grid-cols-1 gap-8">
          <div>
            {/* <TimelineContent as="h1" animationNum={8} timelineRef={heroRef} customVariants={revealVariants} className="text-4xl md:text-5xl !leading-[110%] font-semibold text-foreground mb-8">
              Crafting Words That Make a Difference.
            </TimelineContent> */}
            <h1 className="sm:text-4xl md:text-5xl text-2xl !leading-[110%] font-light text-foreground mb-8">
              <VerticalCutReveal
                splitBy="words"
                staggerDuration={0.1}
                staggerFrom="first"
                reverse={true}
                transition={{
                  type: 'spring',
                  stiffness: 250,
                  damping: 30,
                  delay: 3,
                }}
              >
                Jeg vet at det siste du vil bruke tid på er å fikse en nettside.
              </VerticalCutReveal>
            </h1>

            <TimelineContent
              as="div"
              animationNum={9}
              timelineRef={heroRef}
              customVariants={revealVariants}
              className="grid md:grid-cols-2 gap-8 text-muted-foreground"
            >
              <TimelineContent
                as="div"
                animationNum={10}
                timelineRef={heroRef}
                customVariants={revealVariants}
                className="sm:text-lg text-base"
              >
                <p className="leading-relaxed text-foreground/80 font-light">
                Hei, jeg heter Marcus og derfor startet jeg Lomis! For å gjøre det enkelt å få en moderne, profesjonell side som bare funker. Ingen hodebry, bare en løsning som er rask, trygg og klar på én uke.
                </p>
              </TimelineContent>
              <TimelineContent
                as="div"
                animationNum={11}
                timelineRef={heroRef}
                customVariants={revealVariants}
                className="sm:text-lg text-base"
              >
                <p className="leading-relaxed text-foreground/80 font-light">
                Jeg tar meg av hele pakken: oppsett, drift, sikkerhet og support. Du slipper tekniske detaljer – jeg bygger løsningen, du får mer tid til kundene dine.

                </p>
              </TimelineContent>
            </TimelineContent>
          </div>
        </div>
      </div>
    </section>
  )
}

export { About }
