"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    title: "Skill Assessment",
    image: "/images/homepage/Carousel/Drivers License.jpg",
    alt: "Driving licence used as a skills assessment example",
  },
  {
    title: "Quiz Excellence",
    image: "/images/homepage/Carousel/Pick - Laptop.jpg",
    alt: "Professional building skills with a laptop",
  },
  {
    title: "Learning Journey",
    image: "/images/homepage/Carousel/Secure Center.jpg",
    alt: "Professionals taking part in a secure assessment",
  },
  {
    title: "Hiring Simplified",
    image: "/images/homepage/Carousel/Skill Library.jpg",
    alt: "SkillKwiz skill library and verified assessment badge",
  },
];

export default function LetterCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  const showSlide = useCallback((index: number) => {
    setCurrentSlide((index + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const interval = window.setInterval(() => {
      setCurrentSlide((current) => (current + 1) % slides.length);
    }, 5000);
    return () => window.clearInterval(interval);
  }, [paused]);

  return (
    <section
      aria-label="SkillKwiz highlights"
      className="w-full px-0"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="relative isolate min-h-[calc(100svh-6rem)] w-full overflow-hidden bg-slate-100">
        {slides.map((slide, index) => (
          <div
            key={slide.title}
            aria-hidden={index !== currentSlide}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              index === currentSlide ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              priority={index === 0}
              sizes="100vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/75 to-white/5 sm:from-white/90 sm:via-white/60" />
            <div className="relative z-10 flex h-full min-h-[calc(100svh-6rem)] items-center px-12 py-12 sm:px-20 lg:px-28">
              <h1 className="max-w-xl bg-gradient-to-r from-[#216ac2] via-[#687d8d] to-[#f6c648] bg-clip-text text-4xl font-extrabold leading-tight text-transparent sm:text-5xl lg:text-6xl">
                {slide.title}
              </h1>
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={() => showSlide(currentSlide - 1)}
          aria-label="Previous banner"
          className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#335f92] shadow-md transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#335f92] sm:left-5"
        >
          <ChevronLeft aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => showSlide(currentSlide + 1)}
          aria-label="Next banner"
          className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#335f92] shadow-md transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#335f92] sm:right-5"
        >
          <ChevronRight aria-hidden="true" />
        </button>

        <div className="absolute bottom-5 left-0 right-0 z-20 flex justify-center gap-2">
          {slides.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              onClick={() => showSlide(index)}
              aria-label={`Show ${slide.title} banner`}
              aria-current={index === currentSlide}
              className={`h-2.5 rounded-full transition-all ${
                index === currentSlide ? "w-8 bg-[#f73e5d]" : "w-2.5 bg-[#335f92]/50 hover:bg-[#335f92]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
