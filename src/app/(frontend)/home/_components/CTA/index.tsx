"use client";

import { TimelineContent } from "@/components/ui/timeline-animation";
import { useRef } from "react";

function CTA() {
  const ctaRef = useRef<HTMLDivElement>(null);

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

  return (
    <>
      <div className="h-full w-full rounded-2xl my-20 max-w-6xl mx-auto text-foreground px-12" ref={ctaRef}>
        <TimelineContent
          as="div"
          animationNum={1}
          timelineRef={ctaRef}
          customVariants={revealVariants}
          className="w-full mx-auto py-20"
        >
        <div className="w-full mx-auto py-20">
          <div className="w-full bg-card border border-border rounded-3xl relative">
            <div className="flex lg:flex-row flex-col lg:items-center lg:justify-between lg:gap-0 gap-8 py-14 px-12">
              <div className="flex items-center gap-0">
                {/* Left side - Avatar and You label */}
                <div className="flex items-center gap-6">
                  <div className="relative">
                    <img
                      className="h-20 w-20 rounded-full border-2 border-border object-cover"
                      src="https://www.ui-layouts.com/naymur.png"
                      alt="Founder"
                    />
                    <div className="h-14 w-14 rounded-full absolute bottom-2 -right-6 flex items-center justify-center bg-accent/20 text-primary border-2 border-primary text-base font-medium">
                      You
                    </div>
                  </div>
                </div>

                {/* Center - Content */}
                <div className="flex-1 pl-14">
                  <h3 className="font-librecaslon text-4xl font-medium text-foreground mb-3">
                    Got a Project?
                  </h3>
                  <p className="text-muted-foreground text-lg font-medium">
                    Book a free discovery call.
                  </p>
                </div>
              </div>

              {/* Right side - Action buttons */}
              <div className="flex items-center gap-4 shrink-0">
                <a
                  href="mailto:naymur@ui-layouts.com"
                  className="flex items-center bg-secondary text-secondary-foreground border shadow-none h-20 rounded-full px-10 text-lg font-medium hover:bg-secondary/80 transition-colors"
                >
                  Email us
                </a>
                <a
                  href="https://cal.com/ui-layouts"
                  target="_blank"
                  className="flex items-center bg-primary text-primary-foreground hover:bg-primary/90 h-20 rounded-full px-11 gap-3 text-lg font-medium transition-colors"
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
