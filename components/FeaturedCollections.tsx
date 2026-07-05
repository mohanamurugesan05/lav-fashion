import Image from "next/image";

const dresses = [
  {
    name: "Midnight Noir",
    description: "Elegant black outfit with premium handcrafted details.",
    image: "/images/black-dress.jpeg",
  },
  {
    name: "Scarlet Muse",
    description: "A timeless red design for graceful occasions.",
    image: "/images/red-dress.jpeg",
  },
  {
    name: "Blush Opulence",
    description: "Soft pink elegance with chic comfort.",
    image: "/images/pink-dress.jpeg",
  },
];

export default function FeaturedCollections() {
  return (
    <section
      id="collections"
      className="min-h-[calc(100vh-80px)] py-8 md:py-10 bg-[#F8F2EB] flex items-center"
      style={{ scrollMarginTop: '80px' }}
    >
      <div className="container-custom">
        <h2
          className="text-3xl md:text-4xl text-center mb-5"
          style={{ fontFamily: "Playfair Display, serif" }}
        >
          Featured Collections
        </h2>

        <div className="grid md:grid-cols-3 gap-3 md:gap-4">
            {dresses.map((dress) => (
              <div
                key={dress.name}
                className="bg-white rounded-[16px] overflow-hidden shadow-md hover:shadow-2xl transform hover:-translate-y-1 hover:scale-[1.02] transition-all duration-300 h-full flex flex-col"
              >
                <div className="relative w-full h-[250px] bg-[#F8F2EB] overflow-hidden flex items-center justify-center">
                  <Image
                    src={dress.image}
                    alt={dress.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-contain object-center"
                  />
                </div>

                <div className="p-3 flex-1 flex flex-col justify-between">
                  <div>
                    <h3
                      className="text-xl mb-1.5 text-stone-900"
                      style={{ fontFamily: "Playfair Display, serif" }}
                    >
                      {dress.name}
                    </h3>

                    <p className="text-stone-600 leading-5 mb-3 line-clamp-2">
                      {dress.description}
                    </p>
                  </div>

                  <a
                    href="https://wa.me/916380194250"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-center bg-black text-white py-2 rounded-full text-sm font-semibold hover:bg-[#B68A3D] transition"
                  >
                    Order on WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
      </div>
    </section>
  );
}
