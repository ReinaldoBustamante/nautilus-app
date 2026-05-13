import { Outlet, useLocation } from "react-router"
import { Header } from "./ui/Header"
import { Footer } from "./ui/Footer"
import { SectionsContext } from "./context/Section.context"
import { useEffect, useRef, useState } from "react"
import { MobileMenuContext } from "./context/MobileMenu.context"
import { ScrollToTop } from "../app/ScrollToTop"

const NautilusLayout = () => {
    const homeRef = useRef<HTMLDivElement>(null)
    const serviceRef = useRef<HTMLDivElement>(null)
    const contactRef = useRef<HTMLDivElement>(null)

    const scrollTo = (ref: React.RefObject<HTMLDivElement | null>) => {
        if (ref.current) {
            const yOffset = -144;
            const y = ref.current.getBoundingClientRect().top + window.scrollY + yOffset;

            window.scrollTo({ top: y, behavior: "smooth" });
        }
    }

    const location = useLocation()

    useEffect(() => {
        const params = new URLSearchParams(location.search)
        const section = params.get("section")

        if (section === "home") scrollTo(homeRef)
        if (section === "service") scrollTo(serviceRef)
        if (section === "contact") scrollTo(contactRef)
    }, [location])

    const [isOpen, setIsOpen] = useState(false)
    const [sectionSelected, setSectionSelected] = useState('home')

    const selectSection = (section: string) => setSectionSelected(section)
    const openMenu = () => setIsOpen(true)
    const closeMenu = () => setIsOpen(false)

    const handleScroll = () => {
        const sections = [
            { ref: homeRef, name: "home" },
            { ref: serviceRef, name: "service" },
            { ref: contactRef, name: "contact" },
        ];

        const center = window.innerHeight / 2;

        let closest = sections[0];
        let minDistance = Infinity;

        sections.forEach(section => {
            if (section.ref.current) {
                const rect = section.ref.current.getBoundingClientRect();
                const distance = Math.abs(rect.top - center);

                if (distance < minDistance) {
                    minDistance = distance;
                    closest = section;
                }
            }
        });

        setSectionSelected(closest.name);
    };

    useEffect(() => {
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);


    return <SectionsContext.Provider value={{ homeRef, serviceRef, contactRef, sectionSelected, selectSection }}>
        <MobileMenuContext.Provider value={{ isOpen, openMenu, closeMenu }}>
            <div className="min-h-screen flex flex-col">
                <Header />
                <div className="flex-1">
                    <ScrollToTop />
                    <Outlet />
                </div>
                <Footer />
            </div>

        </MobileMenuContext.Provider>
    </SectionsContext.Provider>
}

export default NautilusLayout