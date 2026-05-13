import { About } from "../components/Home/About";
import { Contact } from "../components/Home/Contact";
import { Hero } from "../components/Home/Hero";
import { HowToWork } from "../components/Home/HowToWork";
import { Services } from "../components/Home/Services";

const HomePage = () => {

    
    return <>
        <Hero />
        <div className="px-6 md:px-16 max-w-xl md:max-w-full flex flex-col xl:px-32 xl:pb-32 pb-18 gap-16 lg:gap-24">
            <About />
            <HowToWork />
            <Services />
            <Contact />
        </div>
        </>
};

export default HomePage