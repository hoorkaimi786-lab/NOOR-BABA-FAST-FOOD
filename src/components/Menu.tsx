"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const WHATSAPP_NUMBER = "923002698388";

const categories = [
  "All",
  "Pizza",
  "Burger",
  "BBQ Special",
  "Paratha Roll",
  "Puri Paratha Roll",
  "Shawarma",
  "Charga",
  "Broast",
  "Appetizer",
  "Fries",
  "Handi",
  "Nashta",
];

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  badge: string | null;
  badgeColor: string;
  sizes?: { label: string; price: number }[];
}

interface CartItem extends MenuItem {
  quantity: number;
  selectedSize?: string;
  selectedPrice: number;
}

const menuItems: MenuItem[] = [
  // ─── PIZZA ───
  { id: 1, name: "Tikka Pizza", description: "Smoky tikka flavor on classic crust", price: 350, image: "/food/cat-pizza.svg", category: "Pizza", badge: null, badgeColor: "", sizes: [{ label: "Small", price: 350 }, { label: "Regular", price: 450 }, { label: "Medium", price: 800 }, { label: "Large", price: 1000 }] },
  { id: 2, name: "Fajita Pizza", description: "Spicy fajita with peppers & onions", price: 350, image: "/food/cat-pizza.svg", category: "Pizza", badge: null, badgeColor: "", sizes: [{ label: "Small", price: 350 }, { label: "Regular", price: 450 }, { label: "Medium", price: 800 }, { label: "Large", price: 1000 }] },
  { id: 3, name: "Malai Boti Pizza", description: "Creamy malai boti chunks", price: 400, image: "/food/cat-pizza.svg", category: "Pizza", badge: null, badgeColor: "", sizes: [{ label: "Small", price: 400 }, { label: "Regular", price: 500 }, { label: "Medium", price: 850 }, { label: "Large", price: 1100 }] },
  { id: 4, name: "Supreme Pizza", description: "Loaded with all toppings", price: 350, image: "/food/cat-pizza.svg", category: "Pizza", badge: "Popular", badgeColor: "bg-accent", sizes: [{ label: "Small", price: 350 }, { label: "Regular", price: 450 }, { label: "Medium", price: 800 }, { label: "Large", price: 1000 }] },
  { id: 5, name: "Super Spicy Pizza", description: "For the spice lovers — extra hot!", price: 350, image: "/food/cat-pizza.svg", category: "Pizza", badge: "Spicy", badgeColor: "bg-orange-500", sizes: [{ label: "Small", price: 350 }, { label: "Regular", price: 450 }, { label: "Medium", price: 800 }, { label: "Large", price: 1000 }] },
  { id: 6, name: "Afghani Pizza", description: "Creamy afghani style", price: 350, image: "/food/cat-pizza.svg", category: "Pizza", badge: null, badgeColor: "", sizes: [{ label: "Small", price: 350 }, { label: "Regular", price: 450 }, { label: "Medium", price: 800 }, { label: "Large", price: 1000 }] },
  { id: 7, name: "Periperi Pizza", description: "Tangy periperi flavor", price: 400, image: "/food/cat-pizza.svg", category: "Pizza", badge: null, badgeColor: "", sizes: [{ label: "Small", price: 400 }, { label: "Regular", price: 500 }, { label: "Medium", price: 800 }, { label: "Large", price: 1000 }] },
  { id: 8, name: "Vegetable Pizza", description: "Fresh garden vegetables", price: 300, image: "/food/cat-pizza.svg", category: "Pizza", badge: null, badgeColor: "", sizes: [{ label: "Small", price: 300 }, { label: "Regular", price: 400 }, { label: "Medium", price: 700 }, { label: "Large", price: 900 }] },
  { id: 9, name: "Paneer Pizza", description: "Rich paneer cubes", price: 400, image: "/food/cat-pizza.svg", category: "Pizza", badge: null, badgeColor: "", sizes: [{ label: "Small", price: 400 }, { label: "Regular", price: 500 }, { label: "Medium", price: 900 }, { label: "Large", price: 1100 }] },
  { id: 10, name: "Pepperoni Pizza", description: "Classic pepperoni slices", price: 400, image: "/food/cat-pizza.svg", category: "Pizza", badge: "Best Seller", badgeColor: "bg-primary", sizes: [{ label: "Small", price: 400 }, { label: "Regular", price: 600 }, { label: "Medium", price: 850 }, { label: "Large", price: 1200 }] },
  { id: 11, name: "Lava Pizza", description: "Cheese lava overflowing", price: 1300, image: "/food/cat-pizza.svg", category: "Pizza", badge: "Premium", badgeColor: "bg-purple-600", sizes: [{ label: "Medium", price: 1300 }, { label: "Large", price: 1600 }] },
  { id: 12, name: "Crown Pizza", description: "Royal crown shape pizza", price: 1100, image: "/food/cat-pizza.svg", category: "Pizza", badge: null, badgeColor: "", sizes: [{ label: "Large", price: 1100 }] },
  { id: 13, name: "Broadway Special Pizza", description: "Our signature special — only at Broadway!", price: 1500, image: "/food/cat-pizza.svg", category: "Pizza", badge: "Signature", badgeColor: "bg-primary", sizes: [{ label: "Large", price: 1500 }] },

  // ─── BURGER ───
  { id: 14, name: "Zinger Burger", description: "Crispy chicken zinger fillet", price: 350, image: "/food/cat-burger.svg", category: "Burger", badge: "Best Seller", badgeColor: "bg-primary" },
  { id: 15, name: "Chicken Burger", description: "Classic chicken burger", price: 250, image: "/food/cat-burger.svg", category: "Burger", badge: null, badgeColor: "" },
  { id: 16, name: "Cheese Zinger Burger", description: "Zinger with melted cheese", price: 400, image: "/food/cat-burger.svg", category: "Burger", badge: "Popular", badgeColor: "bg-accent" },
  { id: 17, name: "Chicken Cheese Burger", description: "Chicken with cheese slice", price: 300, image: "/food/cat-burger.svg", category: "Burger", badge: null, badgeColor: "" },
  { id: 18, name: "Club Sandwich", description: "Triple layer club sandwich", price: 450, image: "/food/cat-burger.svg", category: "Burger", badge: null, badgeColor: "" },
  { id: 19, name: "Zinger Double Takker", description: "Double zinger patty — big appetite!", price: 600, image: "/food/cat-burger.svg", category: "Burger", badge: "Heavy", badgeColor: "bg-red-600" },
  { id: 20, name: "Zinger Pizza Burger", description: "Zinger meets pizza flavor", price: 450, image: "/food/cat-burger.svg", category: "Burger", badge: null, badgeColor: "" },
  { id: 21, name: "Vegetable Burger", description: "Fresh veggie patty", price: 200, image: "/food/cat-burger.svg", category: "Burger", badge: null, badgeColor: "" },
  { id: 22, name: "Paneer Burger", description: "Crispy paneer patty", price: 300, image: "/food/cat-burger.svg", category: "Burger", badge: null, badgeColor: "" },

  // ─── BBQ SPECIAL ITEM ───
  { id: 23, name: "Chicken Tikka", description: "Grilled chicken tikka", price: 350, image: "/food/cat-bbq.svg", category: "BBQ Special", badge: "BBQ", badgeColor: "bg-orange-600" },
  { id: 24, name: "Malai Tikka", description: "Creamy malai tikka", price: 400, image: "/food/cat-bbq.svg", category: "BBQ Special", badge: null, badgeColor: "" },
  { id: 25, name: "Achari Tikka", description: "Tangy achari flavor tikka", price: 400, image: "/food/cat-bbq.svg", category: "BBQ Special", badge: null, badgeColor: "" },
  { id: 26, name: "Green Boti Neck Bone", description: "Green marinated neck bones", price: 700, image: "/food/cat-bbq.svg", category: "BBQ Special", badge: null, badgeColor: "" },
  { id: 27, name: "Malai Boti", description: "Creamy malai boti pieces", price: 350, image: "/food/cat-bbq.svg", category: "BBQ Special", badge: "Popular", badgeColor: "bg-accent" },
  { id: 28, name: "Chicken Boti", description: "Spiced chicken boti", price: 300, image: "/food/cat-bbq.svg", category: "BBQ Special", badge: null, badgeColor: "" },
  { id: 29, name: "Chicken Bihari Boti", description: "Tender bihari style boti", price: 400, image: "/food/cat-bbq.svg", category: "BBQ Special", badge: null, badgeColor: "" },
  { id: 30, name: "Reshmi Kabab", description: "Silky smooth reshmi kabab", price: 500, image: "/food/cat-bbq.svg", category: "BBQ Special", badge: null, badgeColor: "" },
  { id: 31, name: "Gola Kabab", description: "Juicy gola kabab", price: 500, image: "/food/cat-bbq.svg", category: "BBQ Special", badge: null, badgeColor: "" },
  { id: 32, name: "Dhaga Kabab", description: "Thread-wrapped dhaga kabab", price: 400, image: "/food/cat-bbq.svg", category: "BBQ Special", badge: null, badgeColor: "" },
  { id: 33, name: "Turkish Kabab", description: "Authentic Turkish style", price: 450, image: "/food/cat-bbq.svg", category: "BBQ Special", badge: null, badgeColor: "" },

  // ─── PARATHA ROLL ───
  { id: 34, name: "Double Paratha Roll", description: "Double layered paratha roll", price: 350, image: "/food/cat-paratha-roll.svg", category: "Paratha Roll", badge: "Best Seller", badgeColor: "bg-primary" },
  { id: 35, name: "Chicken Paratha Roll", description: "Chicken filled paratha roll", price: 200, image: "/food/cat-paratha-roll.svg", category: "Paratha Roll", badge: null, badgeColor: "" },
  { id: 36, name: "Zinger Paratha Roll", description: "Crispy zinger in paratha", price: 250, image: "/food/cat-paratha-roll.svg", category: "Paratha Roll", badge: null, badgeColor: "" },
  { id: 37, name: "Mayo Paratha Roll", description: "Mayo filled paratha roll", price: 200, image: "/food/cat-paratha-roll.svg", category: "Paratha Roll", badge: null, badgeColor: "" },
  { id: 38, name: "Veg Paratha Roll", description: "Fresh vegetable paratha roll", price: 150, image: "/food/cat-paratha-roll.svg", category: "Paratha Roll", badge: null, badgeColor: "" },
  { id: 39, name: "Paneer Paratha Roll", description: "Paneer stuffed paratha roll", price: 250, image: "/food/cat-paratha-roll.svg", category: "Paratha Roll", badge: null, badgeColor: "" },

  // ─── PURI PARATHA ROLL ───
  { id: 40, name: "Shapatar Chatni Roll", description: "Crispy puri with chatni", price: 400, image: "/food/cat-puri-paratha.svg", category: "Puri Paratha Roll", badge: null, badgeColor: "" },
  { id: 41, name: "Chicken Chatni Roll", description: "Chicken with chatni puri", price: 200, image: "/food/cat-puri-paratha.svg", category: "Puri Paratha Roll", badge: null, badgeColor: "" },
  { id: 42, name: "Crispy Puri Roll", description: "Crunchy puri roll", price: 250, image: "/food/cat-puri-paratha.svg", category: "Puri Paratha Roll", badge: null, badgeColor: "" },
  { id: 43, name: "Mayo Puri Roll", description: "Mayo filled puri roll", price: 200, image: "/food/cat-puri-paratha.svg", category: "Puri Paratha Roll", badge: null, badgeColor: "" },
  { id: 44, name: "Paneer Puri Roll", description: "Paneer stuffed puri roll", price: 250, image: "/food/cat-puri-paratha.svg", category: "Puri Paratha Roll", badge: null, badgeColor: "" },

  // ─── SHAWARMA ───
  { id: 45, name: "Zinger Shawarma", description: "Crispy zinger shawarma wrap", price: 250, image: "/food/cat-shawarma.svg", category: "Shawarma", badge: "Popular", badgeColor: "bg-accent" },
  { id: 46, name: "Chicken Shawarma", description: "Classic chicken shawarma", price: 200, image: "/food/cat-shawarma.svg", category: "Shawarma", badge: null, badgeColor: "" },

  // ─── CHARGA ───
  { id: 47, name: "Lahori Charga", description: "Traditional lahori chargha", price: 1500, image: "/food/cat-charga.svg", category: "Charga", badge: "Signature", badgeColor: "bg-primary" },
  { id: 48, name: "Charga Mandi", description: "Chargha served with mandi rice", price: 2000, image: "/food/cat-charga.svg", category: "Charga", badge: "Premium", badgeColor: "bg-purple-600" },

  // ─── BROAST ───
  { id: 49, name: "Injected Broast", description: "Juicy injected flavor broast", price: 500, image: "/food/cat-broast.svg", category: "Broast", badge: "Best Seller", badgeColor: "bg-primary" },
  { id: 50, name: "Masala Broast", description: "Spiced masala broast", price: 450, image: "/food/cat-broast.svg", category: "Broast", badge: null, badgeColor: "" },
  { id: 51, name: "Cheese Broast", description: "Cheese stuffed broast", price: 500, image: "/food/cat-broast.svg", category: "Broast", badge: "Popular", badgeColor: "bg-accent" },
  { id: 52, name: "Wings", description: "Crispy chicken wings", price: 250, image: "/food/cat-broast.svg", category: "Broast", badge: null, badgeColor: "", sizes: [{ label: "5 pcs", price: 250 }, { label: "10 pcs", price: 500 }] },
  { id: 53, name: "Hot Shot", description: "10 pcs hot shots with fries", price: 500, image: "/food/cat-broast.svg", category: "Broast", badge: null, badgeColor: "" },

  // ─── APPETIZER ───
  { id: 54, name: "White Sauce Pasta", description: "Creamy white sauce pasta (Full)", price: 1000, image: "/food/cat-appetizer.svg", category: "Appetizer", badge: "Popular", badgeColor: "bg-accent" },
  { id: 55, name: "Chicken Mecroni Pasta", description: "Cheesy chicken macaroni pasta", price: 450, image: "/food/cat-appetizer.svg", category: "Appetizer", badge: null, badgeColor: "" },
  { id: 56, name: "Cheese Lasagna", description: "Layered cheese lasagna", price: 700, image: "/food/cat-appetizer.svg", category: "Appetizer", badge: null, badgeColor: "" },
  { id: 57, name: "Cheese Bread Small", description: "Small cheesy bread", price: 350, image: "/food/cat-appetizer.svg", category: "Appetizer", badge: null, badgeColor: "" },
  { id: 58, name: "Cheese Bread Medium", description: "Medium cheesy bread", price: 650, image: "/food/cat-appetizer.svg", category: "Appetizer", badge: null, badgeColor: "" },
  { id: 59, name: "Zinger Cheese Bread", description: "Zinger filled cheese bread", price: 650, image: "/food/cat-appetizer.svg", category: "Appetizer", badge: null, badgeColor: "" },
  { id: 60, name: "Drum Stick", description: "Crispy chicken drumstick", price: 150, image: "/food/cat-appetizer.svg", category: "Appetizer", badge: null, badgeColor: "" },
  { id: 61, name: "Doner", description: "Classic doner kebab", price: 400, image: "/food/cat-appetizer.svg", category: "Appetizer", badge: null, badgeColor: "" },

  // ─── FRIES ───
  { id: 62, name: "Plain Fries", description: "Classic golden fries", price: 150, image: "/food/cat-fries.svg", category: "Fries", badge: null, badgeColor: "" },
  { id: 63, name: "Masala Fries", description: "Spiced masala fries", price: 150, image: "/food/cat-fries.svg", category: "Fries", badge: null, badgeColor: "" },
  { id: 64, name: "Chatt Patta Fries", description: "Tangy chatt patta fries", price: 150, image: "/food/cat-fries.svg", category: "Fries", badge: null, badgeColor: "" },
  { id: 65, name: "Mayo Garlic Fries", description: "Fries with mayo garlic sauce", price: 200, image: "/food/cat-fries.svg", category: "Fries", badge: null, badgeColor: "" },
  { id: 66, name: "Pizza Fries", description: "Fries topped with pizza flavors", price: 250, image: "/food/cat-fries.svg", category: "Fries", badge: "Popular", badgeColor: "bg-accent", sizes: [{ label: "Half", price: 250 }, { label: "Full", price: 500 }] },
  { id: 67, name: "Loaded Fries", description: "Fully loaded with toppings", price: 600, image: "/food/cat-fries.svg", category: "Fries", badge: "Best Seller", badgeColor: "bg-primary" },

  // ─── HANDI ───
  { id: 68, name: "Chicken Handi", description: "Classic chicken handi", price: 1100, image: "/food/cat-handi.svg", category: "Handi", badge: null, badgeColor: "", sizes: [{ label: "Half", price: 1100 }, { label: "Full", price: 2200 }] },
  { id: 69, name: "Chicken Makani Handi", description: "Rich butter chicken handi", price: 1200, image: "/food/cat-handi.svg", category: "Handi", badge: "Popular", badgeColor: "bg-accent", sizes: [{ label: "Half", price: 1200 }, { label: "Full", price: 2300 }] },
  { id: 70, name: "Chicken White Handi", description: "Creamy white handi", price: 1200, image: "/food/cat-handi.svg", category: "Handi", badge: null, badgeColor: "", sizes: [{ label: "Half", price: 1200 }, { label: "Full", price: 2300 }] },
  { id: 71, name: "Dall Handi", description: "Traditional daal handi", price: 700, image: "/food/cat-handi.svg", category: "Handi", badge: null, badgeColor: "", sizes: [{ label: "Half", price: 700 }, { label: "Full", price: 1400 }] },
  { id: 72, name: "Dall Makani Handi", description: "Rich butter daal handi", price: 800, image: "/food/cat-handi.svg", category: "Handi", badge: null, badgeColor: "", sizes: [{ label: "Half", price: 800 }, { label: "Full", price: 1600 }] },
  { id: 73, name: "Paneer Makani Handi", description: "Creamy paneer handi", price: 1400, image: "/food/cat-handi.svg", category: "Handi", badge: null, badgeColor: "", sizes: [{ label: "Half", price: 1400 }, { label: "Full", price: 2700 }] },
  { id: 74, name: "Special Puri Paratha", description: "Special puri paratha", price: 50, image: "/food/cat-puri-paratha.svg", category: "Handi", badge: null, badgeColor: "", sizes: [{ label: "Small", price: 50 }, { label: "Large", price: 100 }] },

  // ─── NASHTA ───
  { id: 75, name: "Pori", description: "Crispy puri", price: 50, image: "/food/cat-nashta.svg", category: "Nashta", badge: null, badgeColor: "" },
  { id: 76, name: "Halwa", description: "Sweet halwa", price: 100, image: "/food/cat-nashta.svg", category: "Nashta", badge: null, badgeColor: "" },
  { id: 77, name: "Lacha Paratha", description: "Flaky lacha paratha", price: 50, image: "/food/cat-nashta.svg", category: "Nashta", badge: null, badgeColor: "" },
  { id: 78, name: "Aloo Paratha", description: "Stuffed potato paratha", price: 100, image: "/food/cat-nashta.svg", category: "Nashta", badge: "Popular", badgeColor: "bg-accent" },
  { id: 79, name: "Aloo Cheese Paratha", description: "Potato & cheese paratha", price: 150, image: "/food/cat-nashta.svg", category: "Nashta", badge: null, badgeColor: "" },
  { id: 80, name: "Chicken Paratha", description: "Chicken stuffed paratha", price: 150, image: "/food/cat-nashta.svg", category: "Nashta", badge: null, badgeColor: "" },
  { id: 81, name: "Chicken Cheese Paratha", description: "Chicken & cheese paratha", price: 200, image: "/food/cat-nashta.svg", category: "Nashta", badge: null, badgeColor: "" },
  { id: 82, name: "Anda Paratha", description: "Egg paratha", price: 100, image: "/food/cat-nashta.svg", category: "Nashta", badge: null, badgeColor: "" },
  { id: 83, name: "Paneer Paratha", description: "Paneer stuffed paratha", price: 200, image: "/food/cat-nashta.svg", category: "Nashta", badge: null, badgeColor: "" },
  { id: 84, name: "Paneer Cheese Paratha", description: "Paneer & cheese paratha", price: 250, image: "/food/cat-nashta.svg", category: "Nashta", badge: null, badgeColor: "" },
  { id: 85, name: "Chola Plate", description: "Chickpea curry plate", price: 150, image: "/food/cat-nashta.svg", category: "Nashta", badge: null, badgeColor: "" },
  { id: 86, name: "Special Chai", description: "Hot special chai", price: 50, image: "/food/cat-nashta.svg", category: "Nashta", badge: "Daily Fav", badgeColor: "bg-secondary", sizes: [{ label: "Full", price: 70 }, { label: "Half", price: 50 }] },
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [cartBounce, setCartBounce] = useState(false);
  const [imageErrors, setImageErrors] = useState<Record<number, boolean>>({});
  const [selectedSizes, setSelectedSizes] = useState<Record<number, string>>({});

  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");

  const filtered =
    activeCategory === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.selectedPrice * item.quantity, 0);

  useEffect(() => {
    if (totalItems > 0) {
      setCartBounce(true);
      const t = setTimeout(() => setCartBounce(false), 600);
      return () => clearTimeout(t);
    }
  }, [totalItems]);

  const getItemPrice = (item: MenuItem): number => {
    if (item.sizes && item.sizes.length > 0) {
      const selectedLabel = selectedSizes[item.id] || item.sizes[0].label;
      const size = item.sizes.find((s) => s.label === selectedLabel);
      return size ? size.price : item.price;
    }
    return item.price;
  };

  const addToCart = (item: MenuItem) => {
    const price = getItemPrice(item);
    const sizeLabel = item.sizes ? (selectedSizes[item.id] || item.sizes[0].label) : undefined;
    setCart((prev) => {
      const existing = prev.find((c) => c.id === item.id && c.selectedSize === sizeLabel);
      if (existing) {
        return prev.map((c) =>
          c.id === item.id && c.selectedSize === sizeLabel ? { ...c, quantity: c.quantity + 1 } : c
        );
      }
      return [...prev, { ...item, quantity: 1, selectedSize: sizeLabel, selectedPrice: price }];
    });
  };

  const removeFromCart = (id: number, size?: string) => {
    setCart((prev) => prev.filter((c) => !(c.id === id && c.selectedSize === size)));
  };

  const updateQuantity = (id: number, delta: number, size?: string) => {
    setCart((prev) =>
      prev
        .map((c) =>
          c.id === id && c.selectedSize === size ? { ...c, quantity: Math.max(0, c.quantity + delta) } : c
        )
        .filter((c) => c.quantity > 0)
    );
  };

  const getCartQty = (id: number, size?: string) => {
    return cart.find((c) => c.id === id && c.selectedSize === size)?.quantity || 0;
  };

  const sendToWhatsApp = () => {
    if (!customerName || !customerPhone || !customerAddress) {
      alert("Please fill in your Name, Phone, and Address!");
      return;
    }

    let msg = `🍔 *NOOR BABA Fast Food — New Order!*\n\n`;
    msg += `👤 *Customer Details:*\n`;
    msg += `• Name: ${customerName}\n`;
    msg += `• Phone: ${customerPhone}\n`;
    msg += `• Email: ${customerEmail || "N/A"}\n`;
    msg += `• Address: ${customerAddress}\n\n`;
    msg += `🛒 *Order Items:*\n`;

    cart.forEach((item) => {
      const sizeText = item.selectedSize ? ` (${item.selectedSize})` : "";
      msg += `• ${item.name}${sizeText} x${item.quantity} — Rs. ${(item.selectedPrice * item.quantity).toLocaleString()}\n`;
    });

    msg += `\n💰 *Total: Rs. ${totalPrice.toLocaleString()}*\n`;
    msg += `\n📍 Delivery Address: ${customerAddress}`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank");

    setCart([]);
    setShowCheckout(false);
    setShowCart(false);
    setCustomerName("");
    setCustomerEmail("");
    setCustomerPhone("");
    setCustomerAddress("");
  };

  return (
    <section id="menu" className="py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-primary font-bold uppercase tracking-widest mb-2 animate-fade-in-up">
            Our Menu
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-dark animate-fade-in-up delay-100">
            Discover Our <span className="text-primary">Delicious</span> Flavors
          </h2>
          <p className="text-gray-600 mt-4 max-w-xl mx-auto animate-fade-in-up delay-200">
            From sizzling pizza to BBQ specials — we&apos;ve got something for everyone
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full font-bold text-sm transition-all ${
                activeCategory === cat
                  ? "bg-primary text-white shadow-lg shadow-primary/30 scale-105"
                  : "bg-white text-dark hover:bg-primary/10 border border-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item, index) => {
            const qty = getCartQty(item.id, item.sizes ? (selectedSizes[item.id] || item.sizes[0].label) : undefined);
            const currentPrice = getItemPrice(item);
            const defaultSize = item.sizes ? (selectedSizes[item.id] || item.sizes[0].label) : undefined;
            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 relative group animate-fade-in-up"
                style={{ animationDelay: `${index * 40}ms` }}
              >
                {item.badge && (
                  <span
                    className={`absolute top-4 right-4 z-10 ${item.badgeColor} text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg`}
                  >
                    {item.badge}
                  </span>
                )}

                <div className="relative w-full h-44 overflow-hidden bg-gray-100">
                  {!imageErrors[item.id] ? (
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                      onError={() => setImageErrors((prev) => ({ ...prev, [item.id]: true }))}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-6xl bg-gradient-to-br from-primary/10 to-secondary/10">
                      🍔
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </div>

                <div className="p-5">
                  <h3 className="text-lg font-bold text-dark mb-1">{item.name}</h3>
                  <p className="text-gray-500 text-xs mb-3 leading-relaxed">{item.description}</p>

                  {/* Size Selector */}
                  {item.sizes && item.sizes.length > 1 && (
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {item.sizes.map((size) => (
                        <button
                          key={size.label}
                          onClick={() => setSelectedSizes((prev) => ({ ...prev, [item.id]: size.label }))}
                          className={`text-xs px-2.5 py-1 rounded-full font-medium transition-all ${
                            defaultSize === size.label
                              ? "bg-primary text-white"
                              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                          }`}
                        >
                          {size.label} — Rs. {size.price.toLocaleString()}
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xl font-extrabold text-primary">
                      Rs. {currentPrice.toLocaleString()}
                    </span>
                  </div>

                  {qty === 0 ? (
                    <button
                      onClick={() => addToCart(item)}
                      className="w-full bg-dark hover:bg-primary text-white py-2 rounded-full font-bold text-sm transition-all hover:scale-105"
                    >
                      Add to Cart 🛒
                    </button>
                  ) : (
                    <div className="flex items-center justify-center gap-3 bg-dark rounded-full py-1">
                      <button
                        onClick={() => updateQuantity(item.id, -1, defaultSize)}
                        className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 text-white font-bold text-lg flex items-center justify-center transition-all"
                      >
                        −
                      </button>
                      <span className="text-white font-bold text-lg min-w-[24px] text-center">{qty}</span>
                      <button
                        onClick={() => updateQuantity(item.id, 1, defaultSize)}
                        className="w-8 h-8 rounded-full bg-primary hover:bg-primary-dark text-white font-bold text-lg flex items-center justify-center transition-all"
                      >
                        +
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Floating Cart Button */}
      {totalItems > 0 && (
        <button
          onClick={() => setShowCart(true)}
          className={`fixed bottom-6 left-6 z-50 bg-accent hover:bg-accent/90 text-white px-6 py-4 rounded-full font-bold shadow-2xl flex items-center gap-3 transition-all hover:scale-105 ${
            cartBounce ? "animate-bounce-in" : ""
          }`}
        >
          <span className="text-2xl">🛒</span>
          <span className="hidden sm:inline">View Cart</span>
          <span className="bg-white text-accent text-sm font-extrabold w-7 h-7 rounded-full flex items-center justify-center">
            {totalItems}
          </span>
        </button>
      )}

      {/* Cart Sidebar Overlay */}
      {showCart && (
        <div className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm" onClick={() => setShowCart(false)}>
          <div
            className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
            style={{ animation: "slideInRight 0.3s ease-out forwards" }}
          >
            <div className="bg-dark p-5 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🛒</span>
                <h3 className="text-white font-bold text-xl">Your Cart</h3>
                <span className="bg-primary text-white text-xs font-bold px-2.5 py-1 rounded-full">{totalItems} items</span>
              </div>
              <button onClick={() => setShowCart(false)} className="text-gray-400 hover:text-white text-2xl transition-colors">✕</button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-20">
                  <span className="text-6xl block mb-4">🛒</span>
                  <p className="text-gray-400 font-medium text-lg">Your cart is empty</p>
                  <p className="text-gray-400 text-sm mt-2">Add some delicious items!</p>
                </div>
              ) : (
                cart.map((item, i) => (
                  <div key={`${item.id}-${item.selectedSize}-${i}`} className="flex gap-4 bg-gray-50 rounded-xl p-4 border border-gray-100">
                    <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-gray-200 shrink-0">
                      {!imageErrors[item.id] ? (
                        <Image src={item.image} alt={item.name} fill sizes="80px" className="object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-3xl">🍔</div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-dark text-sm truncate">{item.name}</h4>
                      {item.selectedSize && <p className="text-gray-400 text-xs">{item.selectedSize}</p>}
                      <p className="text-primary font-bold text-sm mt-1">Rs. {item.selectedPrice.toLocaleString()}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <button onClick={() => updateQuantity(item.id, -1, item.selectedSize)} className="w-7 h-7 rounded-full bg-gray-200 hover:bg-gray-300 text-dark font-bold text-sm flex items-center justify-center transition-all">−</button>
                        <span className="font-bold text-sm min-w-[20px] text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1, item.selectedSize)} className="w-7 h-7 rounded-full bg-primary hover:bg-primary-dark text-white font-bold text-sm flex items-center justify-center transition-all">+</button>
                        <button onClick={() => removeFromCart(item.id, item.selectedSize)} className="ml-auto text-red-400 hover:text-red-600 text-sm font-medium transition-colors">Remove</button>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-extrabold text-dark text-sm">Rs. {(item.selectedPrice * item.quantity).toLocaleString()}</p>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-gray-200 p-5 bg-gray-50 shrink-0">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-gray-600 font-medium">Subtotal</span>
                  <span className="text-gray-600 font-bold">Rs. {totalPrice.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between mb-5">
                  <span className="text-dark font-extrabold text-xl">Total</span>
                  <span className="text-primary font-extrabold text-2xl">Rs. {totalPrice.toLocaleString()}</span>
                </div>
                <button
                  onClick={() => { setShowCart(false); setShowCheckout(true); }}
                  className="w-full bg-accent hover:bg-accent/90 text-white py-4 rounded-xl font-bold text-lg transition-all hover:scale-[1.02] shadow-lg shadow-accent/30 flex items-center justify-center gap-2"
                >
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Order on WhatsApp
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Checkout Modal */}
      {showCheckout && (
        <div className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setShowCheckout(false)}>
          <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden animate-scale-in" onClick={(e) => e.stopPropagation()}>
            <div className="bg-gradient-to-r from-dark to-primary-dark p-6 text-center">
              <span className="text-5xl block mb-2">📝</span>
              <h3 className="text-white font-extrabold text-2xl">Delivery Details</h3>
              <p className="text-gray-300 text-sm mt-1">Fill in your details to place the order</p>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-dark font-bold text-sm mb-1.5">Full Name *</label>
                <input type="text" placeholder="e.g. Ahmed Khan" value={customerName} onChange={(e) => setCustomerName(e.target.value)} className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl px-4 py-3 text-dark placeholder-gray-400 focus:outline-none focus:border-primary transition-colors font-medium" />
              </div>
              <div>
                <label className="block text-dark font-bold text-sm mb-1.5">Phone Number *</label>
                <input type="tel" placeholder="e.g. 0300-1234567" value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl px-4 py-3 text-dark placeholder-gray-400 focus:outline-none focus:border-primary transition-colors font-medium" />
              </div>
              <div>
                <label className="block text-dark font-bold text-sm mb-1.5">Email Address</label>
                <input type="email" placeholder="e.g. ahmed@gmail.com" value={customerEmail} onChange={(e) => setCustomerEmail(e.target.value)} className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl px-4 py-3 text-dark placeholder-gray-400 focus:outline-none focus:border-primary transition-colors font-medium" />
              </div>
              <div>
                <label className="block text-dark font-bold text-sm mb-1.5">Delivery Address *</label>
                <textarea rows={3} placeholder="e.g. House #123, Street 5, Khipro" value={customerAddress} onChange={(e) => setCustomerAddress(e.target.value)} className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl px-4 py-3 text-dark placeholder-gray-400 focus:outline-none focus:border-primary transition-colors font-medium resize-none" />
              </div>
              <div className="bg-cream rounded-xl p-4 border border-secondary/20">
                <h4 className="font-bold text-dark mb-2 flex items-center gap-2">🛒 Order Summary</h4>
                <div className="space-y-1.5 max-h-32 overflow-y-auto">
                  {cart.map((item, i) => (
                    <div key={`${item.id}-${i}`} className="flex justify-between text-sm">
                      <span className="text-gray-600">{item.name}{item.selectedSize ? ` (${item.selectedSize})` : ""} x{item.quantity}</span>
                      <span className="font-bold text-dark">Rs. {(item.selectedPrice * item.quantity).toLocaleString()}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-secondary/20 mt-3 pt-3 flex justify-between">
                  <span className="font-extrabold text-dark text-lg">Total</span>
                  <span className="font-extrabold text-primary text-lg">Rs. {totalPrice.toLocaleString()}</span>
                </div>
              </div>
            </div>
            <div className="p-6 pt-0 flex gap-3">
              <button onClick={() => setShowCheckout(false)} className="flex-1 bg-gray-100 hover:bg-gray-200 text-dark py-3.5 rounded-xl font-bold transition-all">Cancel</button>
              <button onClick={sendToWhatsApp} className="flex-1 bg-accent hover:bg-accent/90 text-white py-3.5 rounded-xl font-bold text-lg transition-all hover:scale-[1.02] shadow-lg shadow-accent/30 flex items-center justify-center gap-2">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Send Order
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx global>{`
        @keyframes slideInRight {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </section>
  );
}
