import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="h-screen px-6 md:px-12 bg-[#F8F2EB] overflow-hidden" style={{ scrollMarginTop: '80px' }}>
      <div className="mx-auto max-w-6xl h-full flex items-center">
        <div className="grid w-full grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">

          {/* Left: Image or logo */}
          <div className="flex items-center justify-center animate-fade-up">
            <div className="w-full max-w-sm overflow-hidden rounded-[28px] bg-white p-4 shadow-2xl sm:p-6">
              <div className="relative aspect-[4/5] w-full max-h-[62vh] min-h-[280px] bg-white sm:min-h-[340px]">
                <Image
                  src="/images/logo.jpeg"
                  alt="Lavyné Boutique"
                  fill
                  className="object-contain object-center"
                  sizes="(min-width: 768px) 40vw, 80vw"
                />
              </div>
            </div>
          </div>

          {/* Right: Text content */}
          <div className="animate-fade-up">
            <div className="max-w-xl">
              <div className="text-sm text-amber-400 font-semibold uppercase tracking-wide mb-2">Crafting Confidence Through Fashion</div>

              <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4 tracking-tight" style={{ fontFamily: '"Playfair Display", serif' }}>
                Our Story
              </h2>

              <p className="text-stone-900 text-base md:text-lg font-medium leading-7 md:leading-8 mb-6">
                Lavyné Fashion specializes in tailored and casual wear for women. We blend artisanal tailoring with timeless silhouettes, crafting pieces that celebrate individuality and effortless elegance.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="group flex flex-col items-start gap-3 p-4 bg-white rounded-lg shadow-sm animate-fade-up delay-[120ms] transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-amber-50 text-amber-500 text-xl">✦</div>
                  <div>
                    <div className="text-sm text-stone-800 font-medium">Customized Designs</div>
                  </div>
                </div>

                <div className="group flex flex-col items-start gap-3 p-4 bg-white rounded-lg shadow-sm animate-fade-up delay-[180ms] transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-amber-50 text-amber-500 text-xl">🧵</div>
                  <div>
                    <div className="text-sm text-stone-800 font-medium">Premium Quality Fabrics</div>
                  </div>
                </div>

                <div className="group flex flex-col items-start gap-3 p-4 bg-white rounded-lg shadow-sm animate-fade-up delay-[240ms] transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-amber-50 text-amber-500 text-xl">❤️</div>
                  <div>
                    <div className="text-sm text-stone-800 font-medium">Made with Care</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
