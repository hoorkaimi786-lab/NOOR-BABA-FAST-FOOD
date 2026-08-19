export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-gradient-to-br from-dark via-dark to-primary-dark overflow-hidden"
    >
      {/* Animated gradient background orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] animate-orb-float" />
        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-secondary/15 rounded-full blur-[100px] animate-orb-float-delay" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[80px] animate-pulse-slow" />
      </div>

      {/* 3D floating food items with rotation and depth */}
      <div className="absolute inset-0 pointer-events-none" style={{ perspective: "1000px" }}>
        <div className="absolute top-16 left-8 text-[100px] animate-3d-float" style={{ animationDelay: "0s" }}>
          <span className="block" style={{ filter: "drop-shadow(0 30px 30px rgba(0,0,0,0.5))" }}>🍔</span>
        </div>
        <div className="absolute top-32 right-16 text-[80px] animate-3d-float" style={{ animationDelay: "0.8s" }}>
          <span className="block" style={{ filter: "drop-shadow(0 25px 25px rgba(0,0,0,0.5))" }}>🍕</span>
        </div>
        <div className="absolute bottom-24 left-[20%] text-[70px] animate-3d-float" style={{ animationDelay: "1.6s" }}>
          <span className="block" style={{ filter: "drop-shadow(0 20px 20px rgba(0,0,0,0.5))" }}>🍟</span>
        </div>
        <div className="absolute bottom-40 right-[25%] text-[65px] animate-3d-float" style={{ animationDelay: "2.4s" }}>
          <span className="block" style={{ filter: "drop-shadow(0 25px 25px rgba(0,0,0,0.5))" }}>🥤</span>
        </div>
        <div className="absolute top-48 left-[45%] text-[90px] animate-3d-float" style={{ animationDelay: "1.2s" }}>
          <span className="block" style={{ filter: "drop-shadow(0 30px 30px rgba(0,0,0,0.5))" }}>🌮</span>
        </div>
        {/* Sparkle particles */}
        <div className="absolute top-[20%] left-[15%] w-2 h-2 bg-secondary rounded-full animate-sparkle" style={{ animationDelay: "0s" }} />
        <div className="absolute top-[35%] right-[20%] w-1.5 h-1.5 bg-primary rounded-full animate-sparkle" style={{ animationDelay: "0.5s" }} />
        <div className="absolute bottom-[30%] left-[40%] w-2 h-2 bg-secondary rounded-full animate-sparkle" style={{ animationDelay: "1s" }} />
        <div className="absolute top-[60%] right-[35%] w-1 h-1 bg-primary rounded-full animate-sparkle" style={{ animationDelay: "1.5s" }} />
        <div className="absolute top-[15%] right-[45%] w-2.5 h-2.5 bg-secondary/80 rounded-full animate-sparkle" style={{ animationDelay: "2s" }} />
        <div className="absolute bottom-[15%] left-[10%] w-1.5 h-1.5 bg-primary/70 rounded-full animate-sparkle" style={{ animationDelay: "0.7s" }} />
        <div className="absolute top-[50%] left-[5%] w-2 h-2 bg-secondary/60 rounded-full animate-sparkle" style={{ animationDelay: "1.3s" }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block bg-secondary/20 text-secondary px-5 py-2.5 rounded-full text-sm font-bold mb-6 border border-secondary/30 animate-fade-in-up animate-glow-badge">
              🔥 #1 Fast Food in Khipro
            </div>
            <h2
              className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6 animate-fade-in-up delay-100"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              <span className="inline-block animate-text-reveal">TASTE</span>{" "}
              <span className="inline-block animate-text-reveal delay-50">THE</span>
              <br />
              <span className="block text-secondary animate-text-reveal delay-100 animate-gradient-text">NOOR BABA</span>
              <span className="block text-primary animate-text-reveal delay-200" style={{ textShadow: "0 0 40px rgba(220,38,38,0.4)" }}>EXPERIENCE</span>
            </h2>
            <p className="text-gray-400 text-lg mb-8 max-w-lg leading-relaxed animate-fade-in-up delay-200">
              Fresh ingredients, bold flavors, and unforgettable taste.
              From juicy burgers to crispy fries — every bite is a masterpiece.
            </p>
            <div className="flex flex-wrap gap-4 animate-fade-in-up delay-300">
              <a
                href="#menu"
                className="relative bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-full font-bold text-lg transition-all hover:scale-105 shadow-lg shadow-primary/30 animate-glow-btn overflow-hidden group"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                <span className="relative z-10">Explore Menu 🍽️</span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-primary bg-[length:200%_100%] animate-shimmer-btn opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
              <a
                href="tel:03002698388"
                className="border-2 border-secondary text-secondary hover:bg-secondary hover:text-dark px-8 py-4 rounded-full font-bold text-lg transition-all hover:scale-105 hover:shadow-lg hover:shadow-secondary/20"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                📞 Call to Order
              </a>
            </div>

            <div className="flex items-center gap-8 mt-10 animate-fade-in-up delay-400">
              <div className="text-center group cursor-default">
                <p className="text-3xl font-extrabold text-secondary group-hover:animate-pop-count" style={{ fontFamily: "'Poppins', sans-serif" }}>50K+</p>
                <p className="text-gray-500 text-sm">Happy Customers</p>
              </div>
              <div className="w-px h-12 bg-gradient-to-b from-transparent via-gray-600 to-transparent"></div>
              <div className="text-center group cursor-default">
                <p className="text-3xl font-extrabold text-secondary group-hover:animate-pop-count" style={{ fontFamily: "'Poppins', sans-serif" }}>4.9</p>
                <p className="text-gray-500 text-sm">⭐ Rating</p>
              </div>
              <div className="w-px h-12 bg-gradient-to-b from-transparent via-gray-600 to-transparent"></div>
              <div className="text-center group cursor-default">
                <p className="text-3xl font-extrabold text-secondary group-hover:animate-pop-count" style={{ fontFamily: "'Poppins', sans-serif" }}>30</p>
                <p className="text-gray-500 text-sm">Min Delivery</p>
              </div>
            </div>
          </div>

          <div className="hidden lg:flex justify-center items-center" style={{ perspective: "1200px" }}>
            <div className="relative animate-3d-hero-bounce">
              {/* Glow rings */}
              <div className="absolute inset-0 -m-16 rounded-full border border-primary/10 animate-ring-pulse" />
              <div className="absolute inset-0 -m-28 rounded-full border border-secondary/10 animate-ring-pulse delay-300" />
              {/* Background glow */}
              <div className="w-80 h-80 rounded-full bg-gradient-to-br from-primary via-secondary to-primary opacity-30 blur-3xl absolute animate-aurora" />
              {/* Main burger */}
              <div className="relative text-[280px] drop-shadow-[0_40px_40px_rgba(0,0,0,0.6)]" style={{ filter: "drop-shadow(0 0 60px rgba(220,38,38,0.3))" }}>
                🍔
              </div>
              {/* Best seller badge */}
              <div className="absolute -top-4 -right-4 bg-gradient-to-r from-secondary to-secondary-dark text-dark px-4 py-2 rounded-full font-bold text-sm animate-bounce-in shadow-lg shadow-secondary/40" style={{ fontFamily: "'Poppins', sans-serif" }}>
                BEST SELLER 🔥
              </div>
              {/* Orbiting small items */}
              <div className="absolute -top-8 -left-8 text-4xl animate-orbit-1" style={{ filter: "drop-shadow(0 10px 10px rgba(0,0,0,0.4))" }}>🍟</div>
              <div className="absolute -bottom-6 -right-10 text-3xl animate-orbit-2" style={{ filter: "drop-shadow(0 10px 10px rgba(0,0,0,0.4))" }}>🥤</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark to-transparent" />
    </section>
  );
}
