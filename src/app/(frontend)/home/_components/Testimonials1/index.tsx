"use client";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@radix-ui/react-tooltip";
import { ArrowDown, ArrowUp } from "lucide-react";

export default function HeroSection() {
  interface StatItem {
    percentage: string;
    logo: string;
    label: string;
    isIncrease: boolean;
  }

  const stats: StatItem[] = [
    {
      percentage: "85%",
      label: "tid spart på oppsett og vedlikehold",
      isIncrease: true,
      logo: "projects/logos/logo-1.jpg",
    },
    {
      percentage: "70%",
      label: "lavere kostnader enn tradisjonelle web-byråer",
      isIncrease: true,
      logo: "projects/logos/logo-2.jpg",
    },
    {
      percentage: "60%",
      label: "flere kunder gjennom en oppdatert nettside",
      isIncrease: true,
      logo: "projects/logos/logo-3.jpg",
    },
    {
      percentage: "100%",
      label: "hosting, drift og support inkludert",
      isIncrease: true,
      logo: "projects/logos/logo-4.jpg",
    },
    
  ];
  return (
    <div className="bg-background grid place-content-center pb-36 pt-36 px-4 md:px-8 lg:px-16 relative">
      <div className="max-w-6xl mx-auto">
        {/* Community Badge */}
        <div className="flex justify-center mb-8">
          <div className="bg-[#f1efec] px-4 py-1 rounded-full text-s uppercase tracking-wider font-medium">
          🤝 1 gratis feature ved oppstart
          </div>
        </div>

        {/* Main Heading with Images */}
        <div className="text-center max-w-screen-xl mx-auto relative text-neutral-900">
          <h1 className="text-2xl md:text-3xl lg:text-5xl font-semibold  leading-tight">
          Vi gjør det enkelt for <br className="sm:hidden" />
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="inline-block mx-2 align-middle relative">
                    <div className="relative overflow-hidden sm:w-16 w-12 h-12 origin-center transition-all duration-300 md:hover:w-36 hover:h-24 rounded-full border-2 border-white">
                      <img
                        src="/people/aam1.jpg"
                        alt="Person smiling"
                        className="object-cover w-full h-full"
                        style={{ objectPosition: "center" }}
                      />
                    </div>
                  </div>
                </TooltipTrigger>
                <TooltipContent
                  side="bottom"
                  className="max-w-xs bg-white text-black p-4 rounded-2xl shadow-lg border-none z-50"
                >
                  <p className="mb-2 text-sm">
                    &quot;It&apos;s great to have a good sense of where my money is going
                    and be able to adjust as necessary. I love the
                    transparency.&quot;
                  </p>
                  <p className="font-medium text-sm">John Doe</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
            små bedrifter å få en profesjonell nettside raskt, rimelig
          </h1>

          <h1 className="text-2xl md:text-3xl lg:text-5xl font-bold  leading-tight">
          <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="inline-block mx-2 align-middle">
                    <div className="relative overflow-hidden sm:w-16 w-14 h-14 origin-center transition-all duration-300 lg:hover:w-36 md:hover:w-24 hover:h-20 rounded-full border-2 border-white">
                      <img
                        src="/people/aam3.jpg"
                        alt="Employee"
                        className="object-cover w-full h-full"
                      />
                    </div>
                  </div>
                </TooltipTrigger>
                <TooltipContent
                  side="bottom"
                  className="max-w-xs bg-white text-black p-4 rounded-2xl shadow-lg border-none z-50"
                >
                  <p className="mb-2 text-sm">
                    &quot;It&apos;s great to have a good sense of where my money is going
                    and be able to adjust as necessary. I love the
                    transparency.&quot;
                  </p>
                  <p className="font-medium text-sm">John Doe</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          og uten hodebry.
          </h1>
        </div>
        <div className="sm:flex grid grid-cols-2 gap-8 bg-neutral-100 mt-8 w-full mx-auto px-8 py-6 border rounded-2xl border-neutral-200">
          {stats.map((stat, index) => (
            <div
              key={stat?.label}
              className="flex-1 flex gap-4 pl-10 relative  "
            >
              {index !== 0 && (
                <div className="w-0.5 h-9 border border-dashed border-neutral-200 absolute left-0" />
              )}
              <div className=" w-full h-full group">
                <img
                  src={stat?.logo}
                  alt="company logo"
                  className="w-[85%] h-10  object-contain grayscale mx-auto translate-y-0 group-hover:-translate-y-12 opacity-100 group-hover:opacity-0 transition-all duration-300 ease-out"
                />
                <div className="absolute left-0 top-8 opacity-0 flex flex-col items-center justify-center w-full group-hover:-top-3.5 group-hover:opacity-100 transition-all duration-300 ease-out">
                  <div className="flex items-center justify-center gap-2 relative">
                    {stat.isIncrease ? (
                      <ArrowUp className="md:w-6 md:h-6 w-4 h-4 text-green-500" />
                    ) : (
                      <ArrowDown className="md:w-6 md:h-6 w-4 h-4 text-gray-800" />
                    )}
                    <span className="md:text-4xl text-2xl font-semibold text-gray-800">
                      {stat.percentage}
                    </span>
                  </div>
                  <p className="text-gray-800 md:text-sm text-xs text-center capitalize">
                    {stat.label}
                  </p>
                </div>
              </div>
            </div>
          ))}
           {/* CTA Button */}
        <div className="flex">
          <a
            href="/contact"
            className="text-base font-medium h-12 px-6 rounded-xl text-white flex items-center gap-2 bg-gradient-to-r from-red-500 to-orange-600 hover:from-red-600 hover:to-orange-700 transition-all shadow-lg shadow-orange-500/30 hover:shadow-xl hover:shadow-orange-500/40"
          >
            Book et møte
          </a>
        </div>
        </div>
      </div>
    </div>
  );
}
