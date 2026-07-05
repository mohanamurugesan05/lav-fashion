"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

const quotes = [
  "Crafted for Elegance.",
  "Luxury in Every Stitch.",
  "Designed with Passion.",
];

export default function Hero() {
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [quoteVisible, setQuoteVisible] = useState(true);

  useEffect(() => {
    const fadeOutTimer = window.setTimeout(() => setQuoteVisible(false), 2500);
    const swapTimer = window.setTimeout(() => {
      setQuoteIndex((current) => (current + 1) % quotes.length);
      setQuoteVisible(true);
    }, 3000);

    return () => {
      clearTimeout(fadeOutTimer);
      clearTimeout(swapTimer);
    };
  }, [quoteIndex]);

  const scrollToCollections = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById("collections");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <section id="home" className="bg-[#F8F2EB] h-screen" style={{ scrollMarginTop: '80px' }}>
      <div className="mx-auto max-w-7xl h-full px-4 lg:px-12 flex items-center">
        <div className="grid w-full items-center gap-8 md:gap-12 md:[grid-template-columns:0.46fr_0.54fr]">

          {/* Left: Text content */}
          <div className="order-1 md:order-1 pr-2 md:pr-6 lg:pr-10 space-y-5">
            <p
              className="text-[40px] md:text-[54px] lg:text-[62px] leading-none uppercase tracking-[0.22em] font-semibold text-stone-900 opacity-0 animate-fade-up"
              style={{ fontFamily: '"Playfair Display", serif', animationDelay: '180ms' }}
            >
              <span className="block">Lavyné <span className="text-[#B68A3D]">Fashion</span></span>
            </p>

            <div className="mb-5 min-h-[1.75rem] overflow-hidden flex justify-center">
              <p
                className={`text-lg md:text-xl font-medium text-[#B68A3D] text-center transition-all duration-700 ease-in-out ${
                  quoteVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-3"
                }`}
                style={{
                  fontFamily: '"Playfair Display", serif',
                  animation: 'floatSlow 6s ease-in-out infinite alternate',
                }}
              >
                {quotes[quoteIndex]}
              </p>
            </div>

            <h1
              className="text-3xl md:text-5xl leading-tight mb-2 text-stone-900 tracking-[0.05em] font-semibold opacity-0 animate-fade-up"
              style={{ fontFamily: '"Playfair Display", serif', animationDelay: '240ms' }}
            >
              Wear Confidence. Wear Lavyné.
            </h1>

            <p
              className="text-[18px] md:text-[20px] text-stone-700 leading-relaxed max-w-xl opacity-0 animate-fade-up"
              style={{ fontFamily: '"Poppins", sans-serif', animationDelay: '300ms' }}
            >
              Luxury Customized &amp; Casual Wear for Every Woman.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 sm:gap-4 opacity-0 animate-fade-up"
              style={{ animationDelay: '360ms' }}
            >
              <a
                href="https://wa.me/916380194250"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-[#C8A46A] px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:bg-[#b29255]"
                style={{ fontFamily: '"Poppins", sans-serif' }}
              >
                Order on WhatsApp
              </a>

              <a
                href="#collections"
                onClick={scrollToCollections}
                className="inline-flex items-center justify-center rounded-full border border-stone-900 bg-white px-6 py-3 text-sm font-medium text-stone-900 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg"
                style={{ fontFamily: '"Poppins", sans-serif' }}
              >
                View Collections
              </a>
            </div>
          </div>

          {/* Right: Portrait image card (4:5) */}
          <div className="order-2 md:order-2 flex justify-center md:justify-end">
            <div className="relative w-full max-w-[620px] rounded-[32px] overflow-hidden shadow-[0_24px_55px_rgba(0,0,0,0.1)]">
              <div className="aspect-[4/5] w-full max-h-[74vh] md:max-h-[68vh]">
                <Image
                  src="/images/hero.jpeg"
                  alt="Lavyné featured dress"
                  fill
                  sizes="(min-width: 1024px) 55vw, 90vw"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
