import { Menu } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function NavBar(){
    const [isOpen, setIsOpen] = useState(false);

    return(
        <div className="px-4 lg:px-8 py-4">
            <div className="flex justify-between items-center">
                <div className="w-fit p-2">
                    <img 
                        src="https://saprojects.in/assets/images/innerpage/logo/logo-white.png" 
                        alt="StratAlign Advisors logo" 
                        className="w-32 h-17 brightness-0 invert"
                    />
                </div>

            <div className="text-white hidden lg:block">
                <ul className="flex gap-8 font-medium">
                    <li><Link to="/" className="hover:text-[#C2DF93] transition-colors duration-300">Home</Link></li>
                    <li><Link to="/about" className="hover:text-[#C2DF93] transition-colors duration-300">About</Link></li>
                    <li><Link to="/services" className="hover:text-[#C2DF93] transition-colors duration-300">Services</Link></li>
                    <li><Link to="/project" className="hover:text-[#C2DF93] transition-colors duration-300">Projects</Link></li>
                    <li><Link to="/blog" className="hover:text-[#C2DF93] transition-colors duration-300">Blog</Link></li>
                    <li><Link to="/team" className="hover:text-[#C2DF93] transition-colors duration-300">Our Team</Link></li>
                    <li><Link to="/contact" className="hover:text-[#C2DF93] transition-colors duration-300">Contact</Link></li>
                </ul>
            </div>

                {/* Button — hidden on mobile, visible on lg+ */}
                <div className="hidden lg:flex py-5 px-8 font-medium bg-[#c2df93] text-black gap-2 hover:bg-[#E3572B] transition-colors duration-300">
                    <button className=""><Link to="/contact"></Link>Get A Quote</button>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6 w-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
                    </svg>
                </div>

                {/* Hamburger — visible on mobile only, toggles menu */}
                <button className="lg:hidden text-white border border-white p-2" onClick={() => setIsOpen(!isOpen)}>
                    <Menu size={24} />
                </button>
            </div>

            {/* Mobile dropdown menu — only rendered when isOpen is true */}
            {isOpen && (
                <div className="lg:hidden mt-4 text-white">
                    <ul className="flex gap-8 font-medium">
                        <li><Link to="/" className="hover:text-[#C2DF93] transition-colors duration-300">Home</Link></li>
                        <li><Link to="/about" className="hover:text-[#C2DF93] transition-colors duration-300">About</Link></li>
                        <li><Link to="/services" className="hover:text-[#C2DF93] transition-colors duration-300">Services</Link></li>
                        <li><Link to="/project" className="hover:text-[#C2DF93] transition-colors duration-300">Projects</Link></li>
                        <li><Link to="/blog" className="hover:text-[#C2DF93] transition-colors duration-300">Blog</Link></li>
                        <li><Link to="/team" className="hover:text-[#C2DF93] transition-colors duration-300">Our Team</Link></li>
                        <li><Link to="/contact" className="hover:text-[#C2DF93] transition-colors duration-300">Contact</Link></li>
                    </ul>
                    <button className="mt-4 py-3 px-6 bg-[#c2df93] text-black font-medium">Get A Quote</button>
                </div>
            )}
        </div>
    )
}