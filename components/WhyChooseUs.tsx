export default function WhyChooseUs() {
  const features = [
    {
      key: "customized",
      title: "✨ Customized Designs",
      description: "Every outfit is tailored to reflect your unique style and personality.",
    },
    {
      key: "premium",
      title: "🧵 Premium Quality",
      description: "Carefully selected fabrics with excellent craftsmanship for lasting comfort and elegance.",
    },
    {
      key: "care",
      title: "💖 Made with Care",
      description: "Every piece is designed with attention to detail and finished with love.",
    },
    {
      key: "ordering",
      title: "🚚 Easy Ordering",
      description: "Order directly through WhatsApp for a smooth and personalized shopping experience.",
    },
  ];

  const renderIcon = (key: string) => {
    // gold accent color
    const gold = "#D4AF37";
    switch (key) {
      case "customized":
        return (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
            <circle cx="12" cy="12" r="10" fill={gold} opacity="0.12" />
            <path d="M7 12c1-2 3-4 5-4s4 2 5 4" stroke={gold} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      case "premium":
        return (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
            <rect x="3" y="3" width="18" height="18" rx="4" fill={gold} opacity="0.12" />
            <path d="M12 3v6l2 1" stroke={gold} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      case "care":
        return (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
            <circle cx="12" cy="9" r="5" fill={gold} opacity="0.12" />
            <path d="M8 14s1.5 2 4 2 4-2 4-2" stroke={gold} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      case "ordering":
      default:
        return (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
            <rect x="2" y="6" width="20" height="12" rx="2" fill={gold} opacity="0.12" />
            <path d="M3 8h18M3 12h12" stroke={gold} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
    }
  };

  return (
    <section id="why" className="min-h-screen py-16 px-6 md:px-12 bg-[#F8F2EB] flex flex-col justify-center" style={{ scrollMarginTop: '80px' }}>
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl md:text-4xl font-bold text-stone-900 text-center mb-3">Why Choose Lavyné Fashion?</h2>
        <p className="text-center text-stone-700 max-w-2xl mx-auto mb-8">Experience bespoke tailoring and thoughtful design. We combine premium fabrics and careful craftsmanship to create pieces that elevate everyday elegance.</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {features.map((f, i) => (
            <div
              key={f.key}
              className="bg-white rounded-[24px] p-6 shadow-md hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 flex flex-col items-start gap-4 animate-fade-up"
              style={{ animationDelay: `${120 + i * 80}ms` }}
            >
              <div className="w-14 h-14 rounded-full flex items-center justify-center" aria-hidden>
                <div className="text-amber-500">{renderIcon(f.key)}</div>
              </div>

              <h3 className="text-lg font-semibold text-stone-900">{f.title}</h3>
              <p className="text-stone-700 text-sm leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
