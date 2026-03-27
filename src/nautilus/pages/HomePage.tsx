import { About } from "../components/About";
import { Contact } from "../components/Contact";
import { Hero } from "../components/Hero";
import { HowToWork } from "../components/HowToWork";
import { Services } from "../components/Services";
import { Footer } from "../ui/Footer";
import { Header } from "../ui/Header";

export const HomePage = () => {
    return (
        <>
            <Header />
            <div className="pt-27">
                <Hero />
            </div>
            <div className="px-6 md:px-16 max-w-xl md:max-w-full flex flex-col gap-16 xl:px-60 xl:pb-32 pb-18 xl:pt-8 xl:gap-32">
                <About />
                <HowToWork />
                <Services />
                <Contact />
            </div>
            <Footer />
        </>
    );
};