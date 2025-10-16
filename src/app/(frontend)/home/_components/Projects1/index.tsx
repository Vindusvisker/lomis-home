"use client";

import Autoplay from "embla-carousel-autoplay";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import React, { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";

import { cn } from "@/utilities/ui";
import { TimelineContent } from "@/components/ui/timeline-animation";

import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

const Projects1 = () => {
  const projectsRef = useRef<HTMLDivElement>(null);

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
  const images = [
    {
      src: "/projects/project-1.jpg",
      alt: "Restaurant Website",
      title: "Restaurant",
      logo: "projects/logos/block-reader.png",
      tags: ["Meny", "Booking", "Moderne"],
      href: "/contact",
    },
    {
      src: "/projects/project-2.jpg",
      alt: "Contact Form Website",
      title: "Kontaktskjema",
      logo: "projects/logos/forest-fungi.png",
      tags: ["Leads", "E-post", "Enkelt"],
      href: "/contact",
    },
    {
      src: "/projects/project-3.jpg",
      alt: "Portfolio Website",
      title: "Portefølje",
      logo: " projects/logos/golden-dusk.png",
      tags: ["Galleri", "CV", "Kreativt"],
      href: "/contact",
    },
    {
      src: "/projects/project-4.jpg",
      alt: "Small Business Website",
      title: "Småbedrift",
      logo: "/logos/silent-peaks.png",
      tags: ["Lokal", "Tjenester", "Kontakt"],
      href: "/contact",
    },
    {
      src: "/projects/project-5.jpg",
      alt: "Blog Website",
      title: "Blogg",
      logo: "projects/logos/emerald-woods.png",
      tags: ["Artikler", "CMS", "Nyhetsbrev"],
      href: "/contact",
    },
    {
      src: "/projects/project-6.jpg",
      alt: "Landing Page",
      title: "Landingsside",
      logo: "projects/logos/falling-mist.png",
      tags: ["Leads", "Markedsføring", "Enkelt"],
      href: "/contact",
    },
    {
      src: "/projects/project-7.jpg",
      alt: "Multilingual Website",
      title: "Flerspråklig",
      logo: "projects/logos/midnight-veil.png",
      tags: ["Internasjonal", "Oversettelse", "Global"],
      href: "/contact",
    },
    {
      src: "/projects/project-8.jpg",
      alt: "Video Integration Website",
      title: "Video & Media",
      logo: "projects/logos/azure-ridge.png",
      tags: ["YouTube", "Galleri", "Optimalisert"],
      href: "/contact",
    },
    {
      src: "/projects/project-9.jpg",
      alt: "Membership Website",
      title: "Medlemsside",
      logo: "projects/logos/cloud-summit.png",
      tags: ["Innlogging", "Lukket", "Community"],
      href: "/contact",
    },
  ];
  return (
    <div className="w-full overflow-hidden bg-background py-12" ref={projectsRef}>
      <div className="max-w-7xl mx-auto px-4 mb-12">
        <TimelineContent
          as="h2"
          animationNum={1}
          timelineRef={projectsRef}
          customVariants={revealVariants}
          className="lg:text-5xl sm:text-4xl text-3xl font-light text-foreground mb-4 text-center"
        >
          Klar for å bli vårt neste sukksessprosjekt?
        </TimelineContent>
        <TimelineContent
          as="p"
          animationNum={2}
          timelineRef={projectsRef}
          customVariants={revealVariants}
          className="text-muted-foreground text-center max-w-2xl mx-auto text-lg"
        >
         Fra enkel landingsside til avanserte Ai-implementasjoner, vi tilpasser løsningen
         etter dine behov. Her er litt av det vi kan lage for deg.
         </TimelineContent>
      </div>
      <TimelineContent
        as="div"
        animationNum={3}
        timelineRef={projectsRef}
        customVariants={revealVariants}
        className="flex w-full items-center justify-center"
      >
        <Carousel_006
          images={images}
          className="w-full"
          loop={true}
          showNavigation={true}
          showPagination={true}
        />
      </TimelineContent>
    </div>
  );
};

interface Carousel_006Props {
  images: { src: string; alt: string; title: string; logo: string; tags: string[]; href: string }[];
  className?: string;
  autoplay?: boolean;
  loop?: boolean;
  showNavigation?: boolean;
  showPagination?: boolean;
}

const Carousel_006 = ({
  images,
  className,
  autoplay = false,
  loop = true,
  showNavigation = true,
  showPagination = true,
}: Carousel_006Props) => {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const router = useRouter();

  useEffect(() => {
    if (!api) return;

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  return (
    <Carousel
      setApi={setApi}
      className={cn("w-full", className)}
      opts={{
        loop,
        slidesToScroll: 1,
      }}
      plugins={
        autoplay
          ? [
              Autoplay({
                delay: 2000,
                stopOnInteraction: true,
                stopOnMouseEnter: true,
              }),
            ]
          : []
      }
    >
      <CarouselContent className="flex h-[70vh] w-full">
        {images.map((img, index) => (
          <CarouselItem
            key={index}
            className="relative flex h-[81.5%] w-full basis-[73%] items-center justify-center sm:basis-[50%] md:basis-[30%] lg:basis-[25%] xl:basis-[21%] cursor-pointer"
            onClick={() => api?.scrollTo(index)}
          >
            <motion.div
              initial={false}
              animate={{
                clipPath:
                  current !== index
                    ? "inset(15% 0 15% 0 round 2rem)"
                    : "inset(0 0 0 0 round 2rem)",
              }}
              className="h-full w-full overflow-hidden rounded-3xl"
            >
              <div
                className={cn(
                  "relative h-full w-full border",
                  current === index && "cursor-pointer"
                )}
                onClick={() => {
                  if (current === index) {
                    router.push('/contact');
                  }
                }}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="h-full w-full object-cover"
                />
                {/* Dark overlay when in middle */}
                <div className={cn(
                  "absolute inset-0 bg-black transition-opacity duration-300",
                  current === index ? "opacity-15" : "opacity-0"
                )} />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Logo at top left - Hidden for now */}
                {/* <div className="absolute top-2 left-2 sm:top-4 sm:left-4 md:top-6 md:left-6 bg-white/90 backdrop-blur-sm rounded-lg sm:rounded-xl md:rounded-2xl p-1.5 sm:p-2 md:p-3 flex items-center gap-2">
                  <img src={img.logo} alt={`${img.title} logo`} className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 object-contain" />
                </div> */}

                {/* + icon at top right */}
                <button className="absolute top-2 right-2 sm:top-4 sm:right-4 md:top-6 md:right-6 bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors rounded-full p-1.5 sm:p-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="sm:w-5 sm:h-5 md:w-6 md:h-6">
                    <line x1="12" y1="5" x2="12" y2="19"></line>
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                  </svg>
                </button>

                {/* Title in center when active */}
                <AnimatePresence mode="wait">
                  {current === index && (
                    <motion.div
                      initial={{ opacity: 0, filter: "blur(10px)" }}
                      animate={{ opacity: 1, filter: "blur(0px)" }}
                      exit={{ opacity: 0, filter: "blur(10px)" }}
                      transition={{ duration: 0.5 }}
                      className="absolute inset-0 flex items-center justify-center pointer-events-none"
                    >
                      <h3 className="text-white text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight drop-shadow-lg">
                        {img.title}
                      </h3>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Tags at bottom */}
                <div className="absolute bottom-2 left-2 right-2 sm:bottom-4 sm:left-4 sm:right-4 md:bottom-6 md:left-6 md:right-6 flex flex-wrap gap-1 sm:gap-1.5 md:gap-2">
                  {img.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-2 py-0.5 sm:px-2.5 sm:py-1 md:px-3 md:py-1 bg-white/20 backdrop-blur-sm text-white text-xs sm:text-sm rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </CarouselItem>
        ))}
      </CarouselContent>

      {showNavigation && (
        <>
          <button
            aria-label="Previous slide"
            onClick={() => api?.scrollPrev()}
            className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-black/10 p-3 hover:bg-black/20 transition-colors"
          >
            <ChevronLeft className="text-white" size={28} />
          </button>
          <button
            aria-label="Next slide"
            onClick={() => api?.scrollNext()}
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-black/10 p-3 hover:bg-black/20 transition-colors"
          >
            <ChevronRight className="text-white" size={28} />
          </button>
        </>
      )}

      {showPagination && (
        <div className="flex w-full items-center justify-center">
          <div className="flex items-center justify-center gap-2">
            {Array.from({ length: images.length }).map((_, index) => (
              <button
                key={index}
                onClick={() => api?.scrollTo(index)}
                className={cn(
                  "h-2 w-2 cursor-pointer rounded-full transition-all",
                  current === index ? "bg-primary" : "bg-muted",
                )}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      )}
    </Carousel>
  );
};

export { Projects1 };
