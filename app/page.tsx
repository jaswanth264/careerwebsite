import Navbar from "@/component/navbar";
import Hero from "@/component/Hero";
import Footer from "@/component/Footer";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Hero />
      </main>
      <Footer />
    </div>
  );
}
