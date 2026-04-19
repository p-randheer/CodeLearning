import Nav from "@/components/sections/Nav";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Skills from "@/components/sections/Skills";
import CaseStudies from "@/components/sections/CaseStudies";
import Testimonials from "@/components/sections/Testimonials";
import Education from "@/components/sections/Education";
import Services from "@/components/sections/Services";
import ThoughtLeadership from "@/components/sections/ThoughtLeadership";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
    return (
        <div data-testid="home-page" className="bg-paper text-ink">
            <Nav />
            <main>
                <Hero />
                <About />
                <Experience />
                <Skills />
                <CaseStudies />
                <Testimonials />
                <Education />
                <Services />
                <ThoughtLeadership />
                <Contact />
            </main>
            <Footer />
        </div>
    );
}
