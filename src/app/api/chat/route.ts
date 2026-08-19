import { NextRequest, NextResponse } from "next/server";

function getLocalReply(userMessage: string): string {
  const msg = userMessage.toLowerCase().trim();

  // Pizza with size filter
  if (msg.includes("pizza")) {
    if (msg.includes("small") || msg.includes("chota")) {
      return "🍕 Pizza — Small Size:\n\n• Tikka: Rs. 350\n• Fajita: Rs. 350\n• Malai Boti: Rs. 400\n• Supreme: Rs. 350\n• Super Spicy: Rs. 350\n• Afghani: Rs. 350\n• Periperi: Rs. 400\n• Vegetable: Rs. 300\n• Paneer: Rs. 400\n• Pepperoni: Rs. 400\n\n📞 Call 0300-2698388 to order!";
    }
    if (msg.includes("medium") || msg.includes("darmiyana")) {
      return "🍕 Pizza — Medium Size:\n\n• Tikka: Rs. 800\n• Fajita: Rs. 800\n• Malai Boti: Rs. 850\n• Supreme: Rs. 800\n• Super Spicy: Rs. 800\n• Afghani: Rs. 800\n• Periperi: Rs. 800\n• Vegetable: Rs. 700\n• Paneer: Rs. 900\n• Pepperoni: Rs. 850\n• Lava: Rs. 1300\n\n📞 Call 0300-2698388 to order!";
    }
    if (msg.includes("large") || msg.includes("bada") || msg.includes("big")) {
      return "🍕 Pizza — Large Size:\n\n• Tikka: Rs. 1000\n• Fajita: Rs. 1000\n• Malai Boti: Rs. 1100\n• Supreme: Rs. 1000\n• Super Spicy: Rs. 1000\n• Afghani: Rs. 1000\n• Periperi: Rs. 1000\n• Vegetable: Rs. 900\n• Paneer: Rs. 1100\n• Pepperoni: Rs. 1200\n• Lava: Rs. 1600\n• Crown: Rs. 1100\n• Broadway Special: Rs. 1500\n\n📞 Call 0300-2698388 to order!";
    }
    if (msg.includes("regular")) {
      return "🍕 Pizza — Regular Size:\n\n• Tikka: Rs. 450\n• Fajita: Rs. 450\n• Malai Boti: Rs. 500\n• Supreme: Rs. 450\n• Super Spicy: Rs. 450\n• Afghani: Rs. 450\n• Periperi: Rs. 500\n• Vegetable: Rs. 400\n• Paneer: Rs. 500\n• Pepperoni: Rs. 600\n\n📞 Call 0300-2698388 to order!";
    }
    return "🍕 ALL Pizzas with ALL Sizes:\n\n• Tikka: S 350 | R 450 | M 800 | L 1000\n• Fajita: S 350 | R 450 | M 800 | L 1000\n• Malai Boti: S 400 | R 500 | M 850 | L 1100\n• Supreme: S 350 | R 450 | M 800 | L 1000\n• Super Spicy: S 350 | R 450 | M 800 | L 1000\n• Afghani: S 350 | R 450 | M 800 | L 1000\n• Periperi: S 400 | R 500 | M 800 | L 1000\n• Vegetable: S 300 | R 400 | M 700 | L 900\n• Paneer: S 400 | R 500 | M 900 | L 1100\n• Pepperoni: S 400 | R 600 | M 850 | L 1200\n• Lava: M 1300 | L 1600\n• Crown: L 1100\n• Broadway Special: L 1500\n\n📞 Call 0300-2698388 to order!";
  }

  // Handi with size filter
  if (msg.includes("handi")) {
    if (msg.includes("half")) {
      return "🫕 Handi — Half:\n\n• Chicken Handi: Rs. 1100\n• Chicken Makani Handi: Rs. 1200\n• Chicken White Handi: Rs. 1200\n• Dall Handi: Rs. 700\n• Dall Makani Handi: Rs. 800\n• Paneer Makani Handi: Rs. 1400\n\n📞 Call 0300-2698388 to order!";
    }
    if (msg.includes("full") || msg.includes("bada") || msg.includes("big")) {
      return "🫕 Handi — Full:\n\n• Chicken Handi: Rs. 2200\n• Chicken Makani Handi: Rs. 2300\n• Chicken White Handi: Rs. 2300\n• Dall Handi: Rs. 1400\n• Dall Makani Handi: Rs. 1600\n• Paneer Makani Handi: Rs. 2700\n\n📞 Call 0300-2698388 to order!";
    }
    return "🫕 ALL Handi with Half/Full:\n\n• Chicken Handi: H 1100 | F 2200\n• Chicken Makani: H 1200 | F 2300\n• Chicken White: H 1200 | F 2300\n• Dall Handi: H 700 | F 1400\n• Dall Makani: H 800 | F 1600\n• Paneer Makani: H 1400 | F 2700\n\n📞 Call 0300-2698388 to order!";
  }

  // Fries with size filter
  if (msg.includes("fries") || msg.includes("fry")) {
    if (msg.includes("half")) {
      return "🍟 Fries — Half:\n• Pizza Fries Half: Rs. 250\n\n📞 Call 0300-2698388 to order!";
    }
    if (msg.includes("full") || msg.includes("bada") || msg.includes("big")) {
      return "🍟 Fries — Full:\n• Pizza Fries Full: Rs. 500\n• Loaded Fries: Rs. 600\n\n📞 Call 0300-2698388 to order!";
    }
    return "🍟 ALL Fries:\n\n• Plain Fries: Rs. 150\n• Masala Fries: Rs. 150\n• Chatt Patta Fries: Rs. 150\n• Mayo Garlic Fries: Rs. 200\n• Pizza Fries: Half 250 | Full 500\n• Loaded Fries: Rs. 600\n\n📞 Call 0300-2698388 to order!";
  }

  // Burger
  if (msg.includes("burger") || msg.includes("sandwich")) {
    return "🍔 ALL Burgers:\n\n• Zinger Burger: Rs. 350\n• Chicken Burger: Rs. 250\n• Cheese Zinger Burger: Rs. 400\n• Chicken Cheese Burger: Rs. 300\n• Club Sandwich: Rs. 450\n• Zinger Double Takker: Rs. 600\n• Zinger Pizza Burger: Rs. 450\n• Vegetable Burger: Rs. 200\n• Paneer Burger: Rs. 300\n\n📞 Call 0300-2698388 to order!";
  }

  // BBQ
  if (msg.includes("bbq") || msg.includes("tikka") || msg.includes("kabab") || msg.includes("kebab") || msg.includes("boti")) {
    return "🔥 ALL BBQ Special:\n\n• Chicken Tikka: Rs. 350\n• Malai Tikka: Rs. 400\n• Achari Tikka: Rs. 400\n• Green Boti Neck Bone: Rs. 700\n• Malai Boti: Rs. 350\n• Chicken Boti: Rs. 300\n• Chicken Bihari Boti: Rs. 400\n• Reshmi Kabab: Rs. 500\n• Gola Kabab: Rs. 500\n• Dhaga Kabab: Rs. 400\n• Turkish Kabab: Rs. 450\n\n📞 Call 0300-2698388 to order!";
  }

  // Rolls
  if (msg.includes("roll") || msg.includes("paratha roll")) {
    return "🌯 Paratha Roll:\n• Double: Rs. 350\n• Chicken: Rs. 200\n• Zinger: Rs. 250\n• Mayo: Rs. 200\n• Veg: Rs. 150\n• Paneer: Rs. 250\n\n🫓 Puri Paratha Roll:\n• Shapatar Chatni: Rs. 400\n• Chicken Chatni: Rs. 200\n• Crispy Puri: Rs. 250\n• Mayo Puri: Rs. 200\n• Paneer Puri: Rs. 250\n\n📞 Call 0300-2698388 to order!";
  }

  // Shawarma
  if (msg.includes("shawarma") || msg.includes("shwarma")) {
    return "🥙 Shawarma:\n• Zinger Shawarma: Rs. 250\n• Chicken Shawarma: Rs. 200\n\n📞 Call 0300-2698388 to order!";
  }

  // Charga
  if (msg.includes("charga") || msg.includes("chargha")) {
    return "🍗 Charga:\n• Lahori Charga: Rs. 1500\n• Charga Mandi: Rs. 2000\n\n📞 Call 0300-2698388 to order!";
  }

  // Broast
  if (msg.includes("broast") || msg.includes("wings") || msg.includes("hot shot")) {
    return "🍖 Broast:\n• Injected Broast: Rs. 500\n• Masala Broast: Rs. 450\n• Cheese Broast: Rs. 500\n• Wings: 5pcs Rs. 250 | 10pcs Rs. 500\n• Hot Shot (10pcs + Fries): Rs. 500\n\n📞 Call 0300-2698388 to order!";
  }

  // Appetizer
  if (msg.includes("appetizer") || msg.includes("pasta") || msg.includes("lasagna") || msg.includes("bread") || msg.includes("doner") || msg.includes("drum")) {
    return "🧀 Appetizers:\n• White Sauce Pasta (Full): Rs. 1000\n• Chicken Mecroni Pasta: Rs. 450\n• Cheese Lasagna: Rs. 700\n• Cheese Bread Small: Rs. 350\n• Cheese Bread Medium: Rs. 650\n• Zinger Cheese Bread: Rs. 650\n• Drum Stick: Rs. 150\n• Doner: Rs. 400\n\n📞 Call 0300-2698388 to order!";
  }

  // Nashta
  if (msg.includes("nashta") || msg.includes("breakfast") || msg.includes("chai") || msg.includes("halwa") || msg.includes("chola") || msg.includes("anda") || msg.includes("aloo")) {
    return "🍳 Nashta:\n• Pori: Rs. 50\n• Halwa: Rs. 100\n• Lacha Paratha: Rs. 50\n• Aloo Paratha: Rs. 100\n• Aloo Cheese Paratha: Rs. 150\n• Chicken Paratha: Rs. 150\n• Chicken Cheese Paratha: Rs. 200\n• Anda Paratha: Rs. 100\n• Paneer Paratha: Rs. 200\n• Paneer Cheese Paratha: Rs. 250\n• Chola Plate: Rs. 150\n• Special Chai: Full Rs. 70 | Half Rs. 50\n\n📞 Call 0300-2698388 to order!";
  }

  // Deals
  if (msg.includes("deal") || msg.includes("offer") || msg.includes("discount")) {
    return "🔥 Our full menu: 87+ items across 12 categories!\n\n🍕 Pizza from Rs. 300\n🍔 Burger from Rs. 200\n🔥 BBQ from Rs. 300\n🌯 Rolls from Rs. 150\n🍟 Fries from Rs. 150\n🫕 Handi from Rs. 700\n🍳 Nashta from Rs. 50\n\n📞 Call 0300-2698388 to order!";
  }

  // Location
  if (msg.includes("location") || msg.includes("address") || msg.includes("kahan") || msg.includes("where") || msg.includes("map")) {
    return "📍 Location:\n7G-Road, Khatri Mohallah, Khipro, Sindh, Pakistan\n\n📱 Google Maps: https://www.google.com/maps/search/27.8267,69.1833\n\n📞 Call: 0300-2698388";
  }

  // Timings
  if (msg.includes("time") || msg.includes("timing") || msg.includes("open") || msg.includes("close") || msg.includes("kab tak")) {
    return "⏰ Timings:\n📅 Open Daily: 4 PM - 4 AM\n\n📞 Call 0300-2698388 to order!";
  }

  // Order / Contact
  if (msg.includes("order") || msg.includes("call") || msg.includes("phone") || msg.includes("contact")) {
    return "📞 Order now: 0300-2698388\n\nYou can also order via our website cart or WhatsApp! 🍕🍔";
  }

  // Price
  if (msg.includes("price") || msg.includes("kitna") || msg.includes("rate") || msg.includes("cost") || msg.includes("kitne")) {
    return "💰 Price Range:\n\n🍕 Pizza: Rs. 300-1600\n🍔 Burger: Rs. 200-600\n🔥 BBQ: Rs. 300-700\n🌯 Rolls: Rs. 150-400\n🍗 Charga: Rs. 1500-2000\n🍖 Broast: Rs. 250-500\n🍟 Fries: Rs. 150-600\n🫕 Handi: Rs. 700-2700\n🍳 Nashta: Rs. 50-250\n\n📞 Call 0300-2698388 for any query!";
  }

  // Greetings
  if (msg.includes("hello") || msg.includes("hi") || msg.includes("assalam") || msg.includes("salam") || msg.includes("hey") || msg.includes("hanji") || msg === "h") {
    return "Assalam o Alaikum! 🍕🍔 Welcome to NOOR BABA Fast Food! How can I help you? Ask about menu, prices, location, or timings!";
  }

  // Thanks
  if (msg.includes("thank") || msg.includes("shukriya") || msg.includes("jazak")) {
    return "You're welcome! 😊 Enjoy your meal! Call 0300-2698388 for orders. 🍕🍔";
  }

  // Menu overview
  if (msg.includes("menu") || msg.includes("kya hai") || msg.includes("food") || msg.includes("kya milta") || msg.includes("sab")) {
    return "📋 FULL MENU:\n\n🍕 Pizza (13 types): Rs. 300-1600\n🍔 Burger (9 types): Rs. 200-600\n🔥 BBQ (11 types): Rs. 300-700\n🌯 Paratha Roll (6): Rs. 150-350\n🫓 Puri Roll (5): Rs. 200-400\n🥙 Shawarma (2): Rs. 200-250\n🍗 Charga (2): Rs. 1500-2000\n🍖 Broast (5): Rs. 250-500\n🧀 Appetizer (8): Rs. 150-1000\n🍟 Fries (6): Rs. 150-600\n🫕 Handi (7): Rs. 700-2700\n🍳 Nashta (13): Rs. 50-250\n\nAsk any category for full details! 📞 0300-2698388";
  }

  return "You can ask me about:\n\n🍕 Menu & Prices\n📍 Location\n⏰ Timings\n📞 How to Order\n\nExample: \"pizza\", \"handi half\", \"fries\", \"burger\"\n\n📞 Call 0300-2698388! 🍕🍔";
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const messages = body?.messages;

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ reply: getLocalReply("") });
    }

    const lastMessage = messages[messages.length - 1]?.text || "";
    const apiKey = process.env.GEMINI_API_KEY;

    // Try Gemini API first if key exists
    if (apiKey && apiKey.length > 10) {
      try {
        const { GoogleGenerativeAI } = await import("@google/generative-ai");
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

        const systemPrompt = `You are a friendly virtual assistant for NOOR BABA Fast Food restaurant in Khipro, Sindh, Pakistan.

Help customers with menu, prices, deals, timings, location, and ordering.

COMPLETE MENU WITH PRICES:

PIZZA: Tikka S350/R450/M800/L1000, Fajita S350/R450/M800/L1000, Malai Boti S400/R500/M850/L1100, Supreme S350/R450/M800/L1000, Super Spicy S350/R450/M800/L1000, Afghani S350/R450/M800/L1000, Periperi S400/R500/M800/L1000, Vegetable S300/R400/M700/L900, Paneer S400/R500/M900/L1100, Pepperoni S400/R600/M850/L1200, Lava M1300/L1600, Crown L1100, Broadway Special L1500

BURGER: Zinger 350, Chicken 250, Cheese Zinger 400, Chicken Cheese 300, Club Sandwich 450, Double Takker 600, Pizza Burger 450, Veg 200, Paneer 300

BBQ: Tikka 350, Malai Tikka 400, Achari Tikka 400, Green Boti 700, Malai Boti 350, Chicken Boti 300, Bihari Boti 400, Reshmi Kabab 500, Gola Kabab 500, Dhaga Kabab 400, Turkish Kabab 450

ROLLS: Double 350, Chicken 200, Zinger 250, Mayo 200, Veg 150, Paneer 250. Puri: Shapatar 400, Chicken 200, Crispy 250, Mayo 200, Paneer 250

SHAWARMA: Zinger 250, Chicken 200

CHARGA: Lahori 1500, Mandi 2000

BROAST: Injected 500, Masala 450, Cheese 500, Wings 5pcs 250/10pcs 500, Hot Shot 500

APPETIZER: White Sauce Pasta 1000, Macaroni 450, Lasagna 700, Cheese Bread S350/M650, Zinger Cheese Bread 650, Drum Stick 150, Doner 400

FRIES: Plain 150, Masala 150, Chatt Patta 150, Mayo Garlic 200, Pizza Fries H250/F500, Loaded 600

HANDI: Chicken H1100/F2200, Makani H1200/F2300, White H1200/F2300, Dall H700/F1400, Dall Makani H800/F1600, Paneer Makani H1400/F2700

NASHTA: Pori 50, Halwa 100, Lacha Paratha 50, Aloo Paratha 100, Aloo Cheese 150, Chicken Paratha 150, Chicken Cheese 200, Anda 100, Paneer 200, Paneer Cheese 250, Chola 150, Chai F70/H50

Timings: Open Daily 4 PM - 4 AM
Location: 7G-Road, Khatri Mohallah, Khipro, Sindh
Phone: 0300-2698388

Keep responses SHORT (2-3 lines max). Use emojis. Be enthusiastic.`;

        const chat = model.startChat({
          history: [
            { role: "user", parts: [{ text: systemPrompt }] },
            { role: "model", parts: [{ text: "Assalam o Alaikum! Welcome to NOOR BABA Fast Food! How can I help you?" }] },
            ...messages.slice(-6).map((m: { role: string; text: string }) => ({
              role: m.role === "assistant" ? "model" : "user",
              parts: [{ text: m.text }],
            })),
          ],
          generationConfig: {
            maxOutputTokens: 200,
            temperature: 0.7,
          },
        });

        const result = await chat.sendMessage(lastMessage);
        const response = result.response.text();

        if (response && response.length > 5) {
          return NextResponse.json({ reply: response });
        }
      } catch (apiError) {
        console.error("Gemini API error, using local fallback:", apiError);
      }
    }

    // Always have local fallback
    return NextResponse.json({ reply: getLocalReply(lastMessage) });
  } catch (error) {
    console.error("Chat error:", error);
    // Even on total failure, try to return something useful
    try {
      const body = await req.clone().json().catch(() => null);
      const lastMsg = body?.messages?.[body.messages.length - 1]?.text || "";
      return NextResponse.json({ reply: getLocalReply(lastMsg) });
    } catch {
      return NextResponse.json({
        reply: "Assalam o Alaikum! 🍕 I can help you with menu, prices, location & timings. Try typing 'pizza' or 'menu'! 📞 0300-2698388"
      });
    }
  }
}
