import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Chatbot from "@/components/Chatbot";
import SplashWrapper from "@/components/SplashWrapper";

export const metadata: Metadata = {
  title: "NOOR BABA Fast Food | #1 Fast Food in Khipro",
  description:
    "Taste the NOOR BABA experience — fresh burgers, crispy fries, loaded pizzas, and more. Order now! 7G-Road, Khatri Mohallah, Khipro, Sindh",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Poppins:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
          crossOrigin=""
        />
      </head>
      <body className="min-h-full flex flex-col" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
        <SplashWrapper />
        <Navbar />
        {children}
        <Chatbot />
      </body>
    </html>
  );
}
