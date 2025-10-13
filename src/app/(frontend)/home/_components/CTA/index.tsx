"use client";

import { TimelineContent } from "@/components/ui/timeline-animation";
import { useRef } from "react";
import Marquee from "@/components/ui/marquee";

function CTA() {
  const ctaRef = useRef<HTMLDivElement>(null);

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

  const projectImages = [
    { src: "/projects/project-1.jpg", alt: "Block Reader" },
    { src: "/projects/project-2.jpg", alt: "Forest Fungi" },
    { src: "/projects/project-3.jpg", alt: "Golden Dusk" },
    { src: "/projects/project-4.jpg", alt: "Silent Peaks" },
    { src: "/projects/project-5.jpg", alt: "Emerald Woods" },
    { src: "/projects/project-6.jpg", alt: "Falling Mist" },
    { src: "/projects/project-7.jpg", alt: "Midnight Veil" },
    { src: "/projects/project-8.jpg", alt: "Azure Ridge" },
    { src: "/projects/project-9.jpg", alt: "Cloud Summit" },
  ];

  return (
    <>
      <div className="h-full w-full rounded-2xl mt-20 text-foreground overflow-hidden relative" ref={ctaRef}>
        <TimelineContent
          as="div"
          animationNum={1}
          timelineRef={ctaRef}
          customVariants={revealVariants}
          className="w-full mx-auto py-20 max-w-6xl px-12 relative"
        >
        <div className="w-full mx-auto py-20 relative">
          {/* Full-width marquee background behind card */}
          <div className="absolute top-[45%] -translate-y-1/2 left-1/2 -translate-x-1/2 w-screen pointer-events-none opacity-75 z-0">
            <Marquee pauseOnHover className="[--duration:40s]">
              {projectImages.map((image, idx) => (
                <img
                  key={idx}
                  src={image.src}
                  alt={image.alt}
                  className="h-40 w-60 rounded-2xl object-cover"
                />
              ))}
            </Marquee>
          </div>

          {/* Card on top of marquee */}
          <div className="w-full bg-card/95 backdrop-blur-md border border-border rounded-2xl lg:rounded-3xl relative z-10 scale-100 lg:scale-110">
            <div className="flex lg:flex-row flex-col lg:items-center lg:justify-between lg:gap-0 gap-6 py-8 px-6 sm:py-10 sm:px-8 lg:py-16 lg:px-14">
              <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6 lg:gap-0 w-full">
                {/* Left side - Avatar and You label */}
                <div className="flex items-center gap-4 lg:gap-6">
                  <div className="relative">
                    <img
                      className="h-16 w-16 sm:h-20 sm:w-20 rounded-full border-2 border-border object-cover"
                      src="https://www.ui-layouts.com/naymur.png"
                      alt="Founder"
                    />
                    <div className="h-12 w-12 sm:h-14 sm:w-14 rounded-full absolute bottom-1 -right-5 sm:bottom-2 sm:-right-6 flex items-center justify-center bg-accent/20 text-primary border-2 border-primary text-sm sm:text-base font-medium">
                      You
                    </div>
                  </div>

                  {/* Content - beside avatar on mobile, separate on desktop */}
                  <div className="flex-1 lg:pl-8">
                    <h3 className="font-librecaslon text-2xl sm:text-3xl lg:text-4xl font-medium text-foreground mb-1 sm:mb-2 lg:mb-3">
                      Got a Project?
                    </h3>
                    <p className="text-muted-foreground text-sm sm:text-base lg:text-lg font-medium">
                      Book a free discovery call.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right side - Action buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full lg:w-auto lg:shrink-0">
                <a
                  href="mailto:naymur@ui-layouts.com"
                  className="flex items-center justify-center bg-secondary text-secondary-foreground border shadow-none h-14 sm:h-16 lg:h-20 rounded-full px-6 sm:px-8 lg:px-10 text-base sm:text-lg font-medium hover:bg-secondary/80 transition-colors"
                >
                  Email us
                </a>
                <a
                  href="https://cal.com/ui-layouts"
                  target="_blank"
                  className="flex items-center justify-center bg-primary text-primary-foreground hover:bg-primary/90 h-14 sm:h-16 lg:h-20 rounded-full px-6 sm:px-8 lg:px-11 gap-2 sm:gap-3 text-base sm:text-lg font-medium transition-colors"
                  rel="noreferrer"
                >
                  Book a free call
                  <span className="relative flex size-4">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-foreground/50 opacity-75"></span>
                    <span className="relative inline-flex size-4 rounded-full bg-primary-foreground"></span>
                  </span>
                </a>
              </div>
            </div>
          </div>
          <span className="text-muted-foreground sm:w-[94%] w-[85%] mx-auto flex gap-1 sm:text-sm text-xs items-center font-medium border border-border px-4 bg-card py-1.5 rounded-b-xl">
            We believe in people, not forms. Book a call and lets talk
            directly.
            <picture className="shrink-0">
              <source
                srcSet="https://fonts.gstatic.com/s/e/notoemoji/latest/1f60e/512.webp"
                type="image/webp"
              />
              <img
                src="https://fonts.gstatic.com/s/e/notoemoji/latest/1f60e/512.gif"
                alt="🔥"
                className="sm:w-6 w-5 sm:h-6 h-5 shrink-0"
                width={24}
                height={24}
              />
            </picture>
          </span>
        </div>
        </TimelineContent>
      </div>
    </>
  );
}

export default CTA;
