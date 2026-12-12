"use client";

import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react";
import { motion, AnimatePresence } from "motion/react";
import TargetCursor from "@/components/TargetCursor";
import GridDistortion from "@/components/GridDistortion";
import { kronaOne } from "@/app/fonts";

import { useEffect, useState } from "react";

type Testimonial = {
  quote: string;
  name: string;
  designation: string;
  src: string;
};
export const AnimatedTestimonials = ({
  testimonials,
  autoplay = false,
  backgroundImageSrc,
}: {
  testimonials: Testimonial[];
  autoplay?: boolean;
  backgroundImageSrc?: string;
}) => {
  const [active, setActive] = useState(0);

  const handleNext = () => {
    setActive((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const isActive = (index: number) => {
    return index === active;
  };

  useEffect(() => {
    if (autoplay) {
      const interval = setInterval(handleNext, 5000);
      return () => clearInterval(interval);
    }
  }, [autoplay]);

  const getRotateY = (index: number) => {
    return ((index * 7) % 21) - 10;
  };
  return (
    <div
      className={`relative flex h-[100dvh] min-h-[100dvh] max-h-[100dvh] w-full items-center justify-center overflow-hidden bg-black px-5 py-6 antialiased sm:px-8 sm:py-8 md:px-[10%] md:py-[10vh] ${kronaOne.className}`}
    >
      {/* GRID DISTORTION BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 z-0 h-full w-full">
        <GridDistortion
          imageSrc="/projects-background.jpg"
          grid={15}
          radius={0.18}
          strength={0.15}
          relaxation={0.96}
          className="h-full w-full"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-black/55" />
      </div>

      <div className="relative z-10 grid h-full w-full grid-cols-1 content-center items-center gap-5 sm:gap-7 md:grid-cols-2 md:gap-15 lg:gap-21">
        <div className="flex w-full items-center justify-center md:h-full">
          <div className="relative h-[30vh] w-[80%] max-w-[340px] sm:h-[34vh] sm:max-w-[400px] md:h-[52.5vh] md:w-[75%] md:max-w-none">
            <AnimatePresence>
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.src}
                  initial={{
                    opacity: 0,
                    scale: 0.9,
                    z: -100,
                    rotate: getRotateY(index),
                  }}
                  animate={{
                    opacity: isActive(index) ? 1 : 0.7,
                    scale: isActive(index) ? 1 : 0.95,
                    z: isActive(index) ? 0 : -100,
                    rotate: isActive(index) ? 0 : getRotateY(index),
                    zIndex: isActive(index)
                      ? 40
                      : testimonials.length + 2 - index,
                    y: isActive(index) ? [0, -80, 0] : 0,
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.9,
                    z: 100,
                    rotate: getRotateY(index),
                  }}
                  transition={{
                    duration: 0.4,
                    ease: "easeInOut",
                  }}
                  className="absolute inset-0 origin-bottom"
                >
                  <img
                    src={testimonial.src}
                    alt={testimonial.name}
                    width={1000}
                    height={1000}
                    draggable={false}
                    className="h-full w-full rounded-[27px] object-cover object-center"
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-4 py-1 md:h-full md:gap-0 md:py-8">
          <motion.div
            key={active}
            initial={{
              y: 20,
              opacity: 0,
            }}
            animate={{
              y: 0,
              opacity: 1,
            }}
            exit={{
              y: -20,
              opacity: 0,
            }}
            transition={{
              duration: 0.2,
              ease: "easeInOut",
            }}
          >
            <h3 className="cursor-target w-fit text-xl font-bold text-white hover:text-yellow-200 sm:text-[27px] md:text-4xl lg:text-[45px]">
              {testimonials[active].name}
            </h3>
            <p className="mt-1 text-xs text-white/70 sm:mt-1.5 sm:text-sm md:text-[15px] lg:text-lg">
              {testimonials[active].designation}
            </p>
            <motion.p className="mt-3 text-xs leading-relaxed text-white/90 sm:mt-5 sm:text-[15px] md:mt-7 md:text-lg lg:text-[22.5px]">
              {testimonials[active].quote.split(" ").map((word, index) => (
                <motion.span
                  key={index}
                  initial={{
                    filter: "blur(10px)",
                    opacity: 0,
                    y: 5,
                  }}
                  animate={{
                    filter: "blur(0px)",
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.2,
                    ease: "easeInOut",
                    delay: 0.02 * index,
                  }}
                  className="inline-block"
                >
                  {word}&nbsp;
                </motion.span>
              ))}
            </motion.p>
          </motion.div>
          <div className="flex gap-3 pt-2 sm:gap-4 sm:pt-4 md:pt-0">
            <button
              onClick={handlePrev}
              className="cursor-target group/button flex h-[42px] w-[42px] items-center justify-center rounded-full bg-gray-100 dark:bg-neutral-800 md:h-12 md:w-12"
            >
              <IconArrowLeft className="h-6 w-6 text-black transition-transform duration-300 group-hover/button:rotate-12 dark:text-neutral-400 md:h-[27px] md:w-[27px]" />
            </button>
            <button
              onClick={handleNext}
              className="cursor-target group/button flex h-[42px] w-[42px] items-center justify-center rounded-full bg-gray-100 dark:bg-neutral-800 md:h-12 md:w-12"
            >
              <IconArrowRight className="h-6 w-6 text-black transition-transform duration-300 group-hover/button:-rotate-12 dark:text-neutral-400 md:h-[27px] md:w-[27px]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
