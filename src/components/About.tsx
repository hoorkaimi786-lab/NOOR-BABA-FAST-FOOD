const features = [
  {
    emoji: "🔥",
    title: "Fresh & Hot",
    description: "Every meal is prepared fresh to order, served piping hot",
  },
  {
    emoji: "⚡",
    title: "Fast Delivery",
    description: "Get your food delivered in 30 minutes or it's free",
  },
  {
    emoji: "🏆",
    title: "Premium Quality",
    description: "Only the finest ingredients make it to your plate",
  },
  {
    emoji: "💰",
    title: "Best Prices",
    description: "Unbeatable taste at prices that won't break the bank",
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="animate-fade-in-left">
            <p className="text-primary font-bold uppercase tracking-widest mb-2">
              About Us
            </p>
            <h2
              className="text-4xl sm:text-5xl font-extrabold text-dark mb-6"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              Why <span className="text-primary">NOOR BABA</span> is Different?
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              NOOR BABA Fast Food started with one simple mission — to serve the most
              delicious, freshly prepared food at prices everyone can afford. From 7G-Road,
              Khatri Mohallah, Khipro to the whole city — we&apos;ve won hearts with our taste!
            </p>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              We source our ingredients locally, prepare everything fresh daily, and
              never compromise on taste. Our secret recipes and signature sauces have
              won the hearts of over 50,000 happy customers!
            </p>
            <div className="grid grid-cols-2 gap-6">
              {features.map((f) => (
                <div
                  key={f.title}
                  className="bg-cream rounded-xl p-5 hover:shadow-md transition-all duration-300 hover:-translate-y-1"
                >
                  <span className="text-3xl mb-3 block">{f.emoji}</span>
                  <h4 className="font-bold text-dark mb-1" style={{ fontFamily: "'Poppins', sans-serif" }}>{f.title}</h4>
                  <p className="text-gray-500 text-sm">{f.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative flex justify-center animate-fade-in-right">
            <div className="relative">
              <div className="w-72 h-72 sm:w-96 sm:h-96 rounded-3xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center shadow-2xl">
                <div className="text-center">
                  <div className="text-[120px] sm:text-[160px] leading-none">🍔</div>
                  <p className="text-dark font-extrabold text-2xl mt-4" style={{ fontFamily: "'Poppins', sans-serif" }}>
                    Since 2015
                  </p>
                  <p className="text-gray-500">Serving with Love ❤️</p>
                </div>
              </div>
              <div className="absolute -top-6 -right-6 bg-white rounded-2xl p-4 shadow-xl animate-bounce-in delay-300">
                <p className="text-3xl font-extrabold text-primary" style={{ fontFamily: "'Poppins', sans-serif" }}>10+</p>
                <p className="text-gray-500 text-sm">Years of Taste</p>
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-xl animate-bounce-in delay-500">
                <p className="text-3xl font-extrabold text-accent" style={{ fontFamily: "'Poppins', sans-serif" }}>100%</p>
                <p className="text-gray-500 text-sm">Fresh halal food</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
