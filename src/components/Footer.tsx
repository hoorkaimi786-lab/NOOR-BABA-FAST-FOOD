export default function Footer() {
  return (
    <footer className="bg-dark border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl animate-float">🍔</span>
              <div>
                <h3 className="text-white font-extrabold text-xl" style={{ fontFamily: "'Poppins', sans-serif" }}>NOOR BABA</h3>
                <p className="text-secondary text-[10px] tracking-[3px] uppercase font-semibold">
                  Fast Food
                </p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Serving the most delicious fast food since 2015. Fresh ingredients, bold flavors,
              and unforgettable taste — that&apos;s the NOOR BABA promise. 7G-Road, Khatri Mohallah, Khipro.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-4" style={{ fontFamily: "'Poppins', sans-serif" }}>Quick Links</h4>
            <ul className="space-y-3">
              {["Home", "Menu", "About Us", "Location", "Contact"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase().replace(/\s+/g, "")}`}
                    className="text-gray-400 hover:text-secondary transition-colors text-sm"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-4" style={{ fontFamily: "'Poppins', sans-serif" }}>Popular Items</h4>
            <ul className="space-y-3">
              {["Classic Burger", "Pepperoni Pizza", "Crispy Fries", "Chicken Wings", "Handi"].map((item) => (
                <li key={item}>
                  <a
                    href="#menu"
                    className="text-gray-400 hover:text-secondary transition-colors text-sm"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-4" style={{ fontFamily: "'Poppins', sans-serif" }}>Contact Info</h4>
            <div className="space-y-3">
              <a href="tel:03002698388" className="flex items-center gap-2 text-gray-400 hover:text-secondary transition-colors text-sm">
                📞 0300-2698388
              </a>
              <a href="mailto:babanoorfastfood@gmail.com" className="flex items-center gap-2 text-gray-400 hover:text-secondary transition-colors text-sm">
                ✉️ babanoorfastfood@gmail.com
              </a>
              <p className="text-gray-400 text-sm">📍 7G-Road, Khatri Mohallah, Khipro</p>
            </div>
            <div className="flex gap-3 mt-4">
              {["📘", "📸", "🐦"].map((icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-lg hover:bg-secondary transition-all hover:scale-110"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © 2026 NOOR BABA Fast Food. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-500 hover:text-secondary text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-500 hover:text-secondary text-sm transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
