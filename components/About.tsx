import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="min-h-screen overflow-hidden bg-[#F8F2EB] px-5 py-16 md:h-screen md:px-12 md:py-0" style={{ scrollMarginTop: '80px' }}>
      <div className="mx-auto flex h-full max-w-6xl items-center">
        <div className="grid w-full grid-cols-1 items-center gap-6 md:grid-cols-2 md:gap-12">

          {/* Left: Image or logo */}
          <div className="flex animate-fade-up items-center justify-center">
            <div className="w-full max-w-sm overflow-hidden rounded-[24px] bg-[#fcf8f3] p-3 shadow-[0_14px_35px_rgba(0,0,0,0.08)] sm:p-4 md:max-w-sm md:rounded-[28px] md:bg-white md:p-6 md:shadow-2xl">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-[#f7efe6] md:aspect-[4/5] md:max-h-[62vh] md:min-h-[280px] md:bg-white md:min-h-[340px]">
                <Image
                  src="/images/logo.jpeg"
                  alt="Lavyné Boutique"
                  fill
                  className="h-full w-full object-cover object-center"
                  sizes="(min-width: 768px) 40vw, 80vw"
                />
              </div>
            </div>
          </div>

          {/* Right: Text content */}
          <div className="animate-fade-up">
            <div className="mx-auto max-w-xl text-center md:mx-0 md:text-left">
              <div className="mb-2 text-sm font-semibold uppercase tracking-wide text-amber-400">Crafting Confidence Through Fashion</div>

              <h2 className="mb-4 text-3xl font-bold tracking-tight text-stone-900 md:text-4xl" style={{ fontFamily: '"Playfair Display", serif' }}>
                Our Story
              </h2>

              <p className="mb-6 text-base font-medium leading-7 text-stone-900 md:text-lg md:leading-8">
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
