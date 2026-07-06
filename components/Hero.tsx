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
    <section
      id="home"
      className="overflow-x-hidden bg-[#F8F2EB] px-4 py-6 sm:px-6 sm:py-8 md:h-screen md:px-8 lg:px-12 lg:py-0"
      style={{ scrollMarginTop: "80px" }}
    >
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-7xl items-center md:h-full">
        <div className="grid w-full items-center gap-6 sm:gap-8 md:gap-12 md:[grid-template-columns:0.46fr_0.54fr]">
          <div className="order-1 flex flex-col items-center text-center md:order-1 md:items-start md:pr-6 md:text-left lg:pr-10">
            <p
              className="text-[2.1rem] font-semibold uppercase leading-none tracking-[0.22em] text-stone-900 opacity-0 animate-fade-up sm:text-[2.7rem] md:text-[54px] lg:text-[62px]"
              style={{ fontFamily: '"Playfair Display", serif', animationDelay: "180ms" }}
            >
              <span className="block">
                Lavyné <span className="text-[#B68A3D]">Fashion</span>
              </span>
            </p>

            <div className="mb-4 flex min-h-[1.75rem] w-full items-center justify-center overflow-hidden md:justify-start">
              <p
                className={`text-base font-medium text-[#B68A3D] transition-all duration-700 ease-in-out sm:text-lg md:text-xl ${
                  quoteVisible ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0"
                }`}
                style={{
                  fontFamily: '"Playfair Display", serif',
                  animation: "floatSlow 6s ease-in-out infinite alternate",
                }}
              >
                {quotes[quoteIndex]}
              </p>
            </div>

            <h1
              className="mb-2 max-w-[15ch] text-[1.7rem] font-semibold leading-tight tracking-[0.05em] text-stone-900 opacity-0 animate-fade-up sm:text-[2.2rem] md:text-5xl"
              style={{ fontFamily: '"Playfair Display", serif', animationDelay: "240ms" }}
            >
              Wear Confidence. Wear Lavyné.
            </h1>

            <p
              className="max-w-xl text-[0.95rem] leading-relaxed text-stone-700 opacity-0 animate-fade-up sm:text-[1.05rem] md:text-[20px]"
              style={{ fontFamily: '"Poppins", sans-serif', animationDelay: "300ms" }}
            >
              Luxury Customized &amp; Casual Wear for Every Woman.
            </p>

            <div
              className="mt-5 hidden w-full flex-col gap-3 opacity-0 animate-fade-up md:flex md:flex-row md:gap-4"
              style={{ animationDelay: "360ms" }}
            >
              <a
                href="https://wa.me/916380194250"
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center rounded-full bg-[#C8A46A] px-6 py-3.5 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-[#b29255] hover:shadow-lg md:w-auto"
                style={{ fontFamily: '"Poppins", sans-serif' }}
              >
                Order on WhatsApp
              </a>

              <a
                href="#collections"
                onClick={scrollToCollections}
                className="inline-flex w-full items-center justify-center rounded-full border border-stone-900 bg-white px-6 py-3.5 text-sm font-medium text-stone-900 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg md:w-auto"
                style={{ fontFamily: '"Poppins", sans-serif' }}
              >
                View Collections
              </a>
            </div>
          </div>

          <div className="order-2 flex justify-center md:order-2 md:justify-end">
            <div className="relative w-full max-w-[620px] overflow-hidden rounded-[24px] shadow-[0_24px_55px_rgba(0,0,0,0.1)] sm:rounded-[28px] md:rounded-[32px]">
              <div className="aspect-[4/5] w-full overflow-hidden bg-[#efe5d8]">
                <Image
                  src="/images/hero.jpeg"
                  alt="Lavyné featured dress"
                  fill
                  sizes="(min-width: 1024px) 55vw, 90vw"
                  className="h-full w-full object-contain object-center md:object-cover"
                  priority
                />
              </div>
            </div>
          </div>

          <div className="order-3 mt-6 flex w-full flex-col gap-3 md:hidden">
            <a
              href="https://wa.me/916380194250"
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full items-center justify-center rounded-full bg-[#C8A46A] px-6 py-3.5 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-[#b29255] hover:shadow-lg"
              style={{ fontFamily: '"Poppins", sans-serif' }}
            >
              Order on WhatsApp
            </a>

            <a
              href="#collections"
              onClick={scrollToCollections}
              className="inline-flex w-full items-center justify-center rounded-full border border-stone-900 bg-white px-6 py-3.5 text-sm font-medium text-stone-900 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg"
              style={{ fontFamily: '"Poppins", sans-serif' }}
            >
              View Collections
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
