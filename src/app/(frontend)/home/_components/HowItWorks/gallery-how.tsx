"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, useState, useEffect } from "react";

import { cn } from "@/utilities/ui";
import decorations from "./decorations";
import { WobbleCard } from "@/components/ui/wobble-card";

interface CardData {
  id: number | string;
  image: string;
  alt?: string;
  title?: string;
  description?: string;
  step?: string;
  decoration?: string; // Custom decoration component identifier
}

interface StickyCard002Props {
  cards: CardData[];
  className?: string;
  containerClassName?: string;
  imageClassName?: string;
}

const StickyCard002 = ({
  cards,
  className,
  containerClassName,
  imageClassName,
}: StickyCard002Props) => {
  const container = useRef(null);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [isMobile, setIsMobile] = useState(false);
  const [shouldAnimate, setShouldAnimate] = useState(true);

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      setShouldAnimate(!mobile);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useGSAP(
    () => {
      // Skip GSAP animations on mobile
      if (!shouldAnimate) {
        // Clear any existing transforms on mobile
        const imageElements = imageRefs.current;
        imageElements.forEach((el) => {
          if (el) {
            gsap.set(el, { clearProps: "all" });
          }
        });
        // Kill all ScrollTriggers to prevent pinning
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
        return;
      }

      gsap.registerPlugin(ScrollTrigger);

      const imageElements = imageRefs.current;
      const totalCards = imageElements.length;

      if (!imageElements[0]) return;

      gsap.set(imageElements[0], { y: "0%", scale: 1, rotation: 0 });

      for (let i = 1; i < totalCards; i++) {
        if (!imageElements[i]) continue;
        gsap.set(imageElements[i], { y: "100%", scale: 1, rotation: 0 });
      }

      const scrollTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".sticky-cards",
          start: "top top",
          end: `+=${window.innerHeight * (totalCards - 1.5)}`,
          pin: true,
          scrub: 0.5,
          pinSpacing: true,
        },
      });

      for (let i = 0; i < totalCards; i++) {
        const currentImage = imageElements[i];
        const nextImage = imageElements[i + 1];
        const position = i;

        // Only animate if there's a next card
        if (nextImage) {
          if (!currentImage) continue;

          scrollTimeline.to(
            currentImage,
            {
              scale: 0.7,
              rotation: 5,
              duration: 1,
              ease: "none",
            },
            position,
          );

          scrollTimeline.to(
            nextImage,
            {
              y: "0%",
              duration: 1,
              ease: "none",
            },
            position,
          );
        }
      }

      const resizeObserver = new ResizeObserver(() => {
        ScrollTrigger.refresh();
      });

      if (container.current) {
        resizeObserver.observe(container.current);
      }

      return () => {
        resizeObserver.disconnect();
        scrollTimeline.kill();
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      };
    },
    { scope: container, dependencies: [shouldAnimate] },
  );

  return (
    <div className={cn("relative w-full", className)} ref={container}>
      <div className={cn(
        "sticky-cards relative flex w-full items-center justify-center overflow-hidden p-3 lg:p-8",
        isMobile ? "h-auto" : "h-screen"
      )}>
        <div
          className={cn(
            "relative w-full max-w-md overflow-hidden rounded-lg sm:max-w-lg md:max-w-xl lg:max-w-2xl xl:max-w-4xl 2xl:max-w-7xl",
            "flex flex-col md:block gap-8 md:gap-0",
            isMobile ? "h-auto" : "h-[90%]",
            containerClassName,
          )}
        >
          {cards.map((card, i) => (
            <div
              key={card.id}
              className={cn(
                "rounded-4xl w-full h-[600px]",
                isMobile ? "relative !transform-none !rotate-0" : "absolute h-full",
                imageClassName,
              )}
              ref={(el) => {
                imageRefs.current[i] = el;
              }}
            >
              <img
                src={card.image}
                alt={card.alt || ""}
                className="absolute inset-0 h-full w-full object-cover rounded-2xl"
              />

              {/* Vignette overlay for better text readability */}
              <div
                className="absolute inset-0 rounded-2xl pointer-events-none"
                style={{
                  background: i === 0
                    ? 'radial-gradient(circle at center, transparent 0%, rgba(0, 0, 0, 0.3) 30%, rgba(0, 0, 0, 0.7) 100%)'
                    : 'radial-gradient(circle at center, transparent 0%, transparent 40%, rgba(0, 0, 0, 0.5) 100%)'
                }}
              />

              {/* Multi-section overlay */}
              {(card.step || card.title || card.description) && (
                <div className="absolute inset-0 rounded-2xl flex flex-col pt-14 md:pt-12 lg:pt-8 px-6 pb-6 lg:p-8 pointer-events-none z-10">
                  {/* Step number badge - Outside on mobile/tablet, inside on desktop */}
                  {card.step && (
                    <div className="absolute top-6 md:top-8 left-6 lg:relative lg:top-0 lg:left-0 lg:hidden shrink-0 inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary text-white text-2xl font-bold shadow-lg pointer-events-auto z-20">
                      {card.step}
                    </div>
                  )}

                  {/* Top section - WobbleCard with content */}
                  <WobbleCard
                    containerClassName="backdrop-blur-xl bg-background/95 border border-border pointer-events-auto"
                    className="p-6 lg:p-8"
                  >
                    <div className="flex items-start gap-4 lg:gap-6">
                      {/* Step number badge - Desktop only */}
                      {card.step && (
                        <div className="hidden lg:inline-flex shrink-0 items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent text-white text-3xl font-bold shadow-lg">
                          {card.step}
                        </div>
                      )}

                      {/* Text content */}
                      <div className="flex-1 min-w-0">
                        {card.title && (
                          <h3 className="text-foreground text-2xl lg:text-3xl font-bold mb-2 lg:mb-3">
                            {card.title}
                          </h3>
                        )}
                        {card.description && (
                          <p className="text-muted-foreground text-sm lg:text-lg leading-relaxed">
                            {card.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </WobbleCard>

                  {/* Dynamic decoration component based on card.decoration */}
                  {card.decoration && decorations[card.decoration] && (
                    (() => {
                      const DecorationComponent = decorations[card.decoration];
                      return <DecorationComponent />;
                    })()
                  )}

                  {/* Bottom section - spacer for image visibility */}
                  <div className="flex-1" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Example usage component with custom cards support
const Skiper17 = ({ cards }: { cards?: CardData[] }) => {
  const defaultCards = [
    {
      id: 1,
      image: "/public/howitworks/img1.jpg",
    },
    {
      id: 2,
      image: "/public/howitworks/img2.jpg",
    },
    {
      id: 3,
      image: "/public/howitworks/img3.jpg",
    },
    {
      id: 4,
      image: "/public/howitworks/img4.jpg",
    },
  ];

  return (
    <div className="h-full w-full">
      <StickyCard002 cards={cards || defaultCards} />
    </div>
  );
};

export { Skiper17, StickyCard002 };
