import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Courses from "./components/Courses";
import Stats from "./components/Stats";
import Testimonials from "./components/Testimonials";
import Pricing from "./components/Pricing";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="relative min-h-screen bg-dark-900 text-text-primary overflow-x-hidden">
      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <Hero />
        {/* Features */}
        <Features />
        {/* Courses */}
        <Courses />
        {/* Stats */}
        <Stats />
        {/* Testimonials */}
        <Testimonials />
        {/* Pricing */}
        <Pricing />
        {/* CTA */}
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
