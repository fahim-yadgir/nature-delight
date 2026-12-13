// Root layout: <html>, fonts, global CSS. Wraps every page.
import "@/styles/base.css";
import "@/styles/hero.css";
import "@/styles/about.css";
import "@/styles/journey.css";
import "@/styles/products.css";
import "@/styles/reach.css";
import "@/styles/contact.css";

export const metadata = {
  title: "Nature Delight Dairy – Pure as Nature",
  description:
    "Nature Delight Dairy & Dairy Products Pvt. Ltd. – milk, dahi, ghee, paneer, butter and more from Indapur, Pune.",
  icons: { icon: "/assets/logo.png" },
};

export const viewport = { width: "device-width", initialScale: 1, themeColor: "#2a97e2" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;1,9..144,500&family=Inter:wght@400;500;600&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}