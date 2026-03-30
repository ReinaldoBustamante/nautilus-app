import { About } from "../components/Home/About";
import { Contact } from "../components/Home/Contact";
import { Hero } from "../components/Home/Hero";
import { HowToWork } from "../components/Home/HowToWork";
import { Services } from "../components/Home/Services";

export const HomePage = () => {

    
    return <>
        <Hero />
        <div className="px-6 md:px-16 max-w-xl md:max-w-full flex flex-col gap-16 xl:px-60 xl:pb-32 pb-18 xl:pt-8 xl:gap-32">
            <About />
            <HowToWork />
            <Services />
            <Contact />
        </div>
        </>
};