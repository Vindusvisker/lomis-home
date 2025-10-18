"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

import { cn } from "@/utilities/ui";
import decorations from "./decorations";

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

  useGSAP(
    () => {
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
          end: `+=${window.innerHeight * (totalCards - 1)}`,
          pin: true,
          scrub: 0.5,
          pinSpacing: true,
        },
      });

      for (let i = 0; i < totalCards - 1; i++) {
        const currentImage = imageElements[i];
        const nextImage = imageElements[i + 1];
        const position = i;
        if (!currentImage || !nextImage) continue;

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
    { scope: container },
  );

  return (
    <div className={cn("relative w-full", className)} ref={container}>
      <div className="sticky-cards relative flex h-screen w-full items-center justify-center overflow-hidden p-3 lg:p-8">
        <div
          className={cn(
            "relative h-[90%] w-full max-w-sm overflow-hidden rounded-lg sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-2xl 2xl:max-w-3xl",
            containerClassName,
          )}
        >
          {cards.map((card, i) => (
            <div
              key={card.id}
              className={cn(
                "rounded-4xl absolute h-full w-full",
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

              {/* Multi-section overlay */}
              {(card.step || card.title || card.description) && (
                <div className="absolute inset-0 rounded-2xl flex flex-col p-6 lg:p-8">
                  {/* Top section - Content card with step badge */}
                  <div className="backdrop-blur-xl bg-white/95 dark:bg-black/90 rounded-2xl p-6 lg:p-8 shadow-2xl border border-white/20 relative overflow-visible">
                    <div className="flex items-start gap-4 lg:gap-6">
                      {/* Step number badge */}
                      {card.step && (
                        <div className="shrink-0 inline-flex items-center justify-center w-14 h-14 lg:w-16 lg:h-16 rounded-full bg-gradient-to-br from-primary to-accent text-white text-2xl lg:text-3xl font-bold shadow-lg">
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
                          <p className="text-muted-foreground text-sm lg:text-base leading-relaxed">
                            {card.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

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
