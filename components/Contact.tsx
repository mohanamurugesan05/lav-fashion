"use client";

import { useEffect, useRef, useState } from "react";

export default function Contact() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="bg-[#F8F2EB] min-h-[calc(100vh-80px)] py-10 px-6 md:px-20 flex items-center"
      style={{ scrollMarginTop: "80px" }}
    >
      <div className="mx-auto w-full max-w-6xl flex h-full flex-col justify-center">

        {/* Centered heading and description */}
        <div className="text-center animate-fade-up" style={{ animationDelay: inView ? "0ms" : "0ms" }}>
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-2" style={{ fontFamily: '"Playfair Display", serif' }}>
            Get in Touch
          </h2>
          <p className="text-stone-700 max-w-2xl mx-auto mb-8">We welcome inquiries for customized and casual wear. Message us to discuss your measurements, fabric choices, and styling preferences.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">

          {/* Left: Contact details (now left column) */}
          <div className="animate-fade-up">
            <div className="max-w-xl">
              <div className="space-y-4">
                <div>
                  <div className="text-sm text-amber-500 font-semibold">Brand</div>
                  <div className="text-stone-900 font-medium">Lavyné Fashion</div>
                </div>

                <div>
                  <div className="text-sm text-amber-500 font-semibold">WhatsApp</div>
                  <a href="https://wa.me/916380194250" target="_blank" rel="noopener noreferrer" className="text-stone-900 font-semibold">+91 6380194250</a>
                </div>

                <div>
                  <div className="text-sm text-amber-500 font-semibold">Instagram</div>
                  <a href="https://www.instagram.com/the_lavyne/" target="_blank" rel="noopener noreferrer" className="text-stone-900 font-semibold">@the_lavyne</a>
                </div>

                <div>
                  <div className="text-sm text-amber-500 font-semibold">Business Hours</div>
                  <div className="text-stone-900">Monday – Saturday<br/>9:00 AM – 8:00 PM</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Premium contact card */}
          <div className="animate-fade-up flex items-center justify-center" style={{ animationDelay: "120ms" }}>
            <div className="w-full max-w-md bg-white rounded-[24px] p-6 shadow-2xl">
              <div className="mb-4">
                <div className="text-sm text-amber-500 font-semibold">Lavyné Fashion</div>
                <div className="text-stone-900 text-lg font-semibold">Order & Support</div>
                <p className="text-stone-700 mt-2">Fast, personalized ordering via WhatsApp. We're happy to help with sizing and customization.</p>
              </div>

              <div className="flex flex-col gap-4 mt-4">
                <a href="https://wa.me/916380194250" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-3 rounded-full bg-amber-500 px-6 py-3 text-sm font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="currentColor" aria-hidden>
                    <path d="M20.52 3.48A11.91 11.91 0 0012 0C5.37 0 .1 4.79.1 11.02c0 1.94.5 3.83 1.47 5.5L0 24l7.82-2.03A11.95 11.95 0 0012 22c6.63 0 11.9-4.79 11.9-11.02 0-3.01-1.18-5.84-3.38-7.5z" />
                    <path d="M17.3 14.3c-.3-.15-1.76-.87-2.03-.96-.27-.1-.47-.15-.67.15s-.77.96-.95 1.16c-.17.2-.35.23-.64.08-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.76-1.67-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.33.45-.5.15-.17.2-.28.3-.46.1-.18.05-.33-.02-.46-.08-.13-.67-1.62-.92-2.22-.24-.58-.48-.5-.67-.5-.17 0-.37 0-.57 0-.2 0-.52.07-.79.35-.27.28-1.05 1.03-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.12 3.32 5.14 4.66 1.41.6 2.26.82 3.04.73.93-.11 2.85-1.16 3.25-2.29.4-1.12.4-2.08.28-2.29-.12-.2-.43-.33-.76-.49z" fill="#fff" />
                  </svg>
                  Order on WhatsApp
                </a>

                <a href="https://www.instagram.com/the_lavyne/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-3 rounded-full border border-amber-500 bg-white px-6 py-3 text-sm font-semibold text-amber-500 transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5 text-amber-500" fill="currentColor" aria-hidden>
                    <path d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7zm10 2c1.66 0 3 1.34 3 3v10c0 1.66-1.34 3-3 3H7c-1.66 0-3-1.34-3-3V7c0-1.66 1.34-3 3-3h10z" />
                    <path d="M12 7a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6zM18.5 6a1 1 0 100 2 1 1 0 000-2z" fill="#fff" />
                  </svg>
                  Follow on Instagram
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
