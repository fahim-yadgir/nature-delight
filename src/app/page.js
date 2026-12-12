// The home page: just the sections, in order from top to bottom.
// <Badge /> is last on purpose (see the note inside Badge.jsx).
import SmoothScroll from "@/components/SmoothScroll";
import ScrollProgress from "@/components/ScrollProgress";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Journey from "@/components/Journey";
import Products from "@/components/Products";
import Reach from "@/components/Reach";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Badge from "@/components/Badge";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <About />
        <Journey />
        <Products />
        <Reach />
        <Contact />
      </main>
      <Footer />
      <Badge />
    </>
  );
}
