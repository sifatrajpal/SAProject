import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="px-8 lg:px-8 lg:py-4">
      <div className="flex justify-between items-center">
        {/* Mobile dropdown menu — only rendered when isOpen is true */}
        {/* Full-screen mobile menu overlay */}
        {isOpen && (
          <div className="fixed inset-0 bg-white  mr-6 ">
            <div className="flex justify-end p-4">
              <button
                onClick={() => setIsOpen(false)}
                className="border border-black rounded-full p-2"
              >
                <X size={20} />
              </button>
            </div>

            <ul className="px-6">
              {[
                { label: "Home", to: "/" },
                { label: "About", to: "/about" },
                { label: "Services", to: "/services" },
                { label: "Projects", to: "/project" },
                { label: "Blog", to: "/blog" },
                { label: "Our Team", to: "/team" },
                { label: "Contact", to: "/contact" },
              ].map((item) => (
                <li key={item.label} className="border-b border-gray-200 py-4">
                  <Link
                    to={item.to}
                    onClick={() => setIsOpen(false)}
                    className="text-xl font-medium"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="px-6 mt-6">
              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="bg-[#063232] text-white px-6 py-4 flex items-center gap-2 w-fit"
              >
                Get A Quote →
              </Link>
            </div>

            <div className="px-6 mt-10">
              <h4 className="font-semibold text-lg mb-4">Follow Us</h4>
              <div className="flex gap-3">
                <div className="border border-gray-200 rounded-full p-2">
                  <FaFacebookF size={16} />
                </div>
                <div className="border border-gray-200 rounded-full p-2">
                  <FaTwitter size={16} />
                </div>
                <div className="border border-gray-200 rounded-full p-2">
                  <FaLinkedinIn size={16} />
                </div>
                <div className="border border-gray-200 rounded-full p-2">
                  <FaYoutube size={16} />
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="w-fit p-5 px-5">
          <img
            src="https://saprojects.in/assets/images/innerpage/logo/logo-white.png"
            alt="StratAlign Advisors logo"
            className="w-32 h-17 brightness-0 invert"
          />
        </div>
        {/* this will be visible in lg */}
        <div className="text-white hidden lg:block">
          <ul className="flex gap-8 font-medium">
            <li>
              <Link
                to="/"
                className="hover:text-[#C2DF93] transition-colors duration-300"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className="hover:text-[#C2DF93] transition-colors duration-300"
              >
                About
              </Link>
            </li>
            <li>
              <Link
                to="/services"
                className="hover:text-[#C2DF93] transition-colors duration-300"
              >
                Services
              </Link>
            </li>
            <li>
              <Link
                to="/project"
                className="hover:text-[#C2DF93] transition-colors duration-300"
              >
                Projects
              </Link>
            </li>
            <li>
              <Link
                to="/blog"
                className="hover:text-[#C2DF93] transition-colors duration-300"
              >
                Blog
              </Link>
            </li>
            <li>
              <Link
                to="/team"
                className="hover:text-[#C2DF93] transition-colors duration-300"
              >
                Our Team
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="hover:text-[#C2DF93] transition-colors duration-300"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Button hidden on mobile, visible on lg+ */}
        <div className="hidden lg:flex py-5 px-8 font-medium bg-[#c2df93] text-black gap-2 hover:bg-[#E3572B] transition-colors duration-300">
          <button className="">
            <Link to="/contact">Get A Quote</Link>
          </button>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className="size-6 w-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3"
            />
          </svg>
        </div>

        {/* Hamburger — visible on mobile only,*/}
        <button
          className="lg:hidden text-white border border-white "
          onClick={() => setIsOpen(!isOpen)}
        >
          <Menu size={24} />
        </button>
      </div>
    </div>
  );
}
