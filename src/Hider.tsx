import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { FaLinkedinIn, FaInstagram, FaFacebookF, FaTwitter } from "react-icons/fa";
import { ModeToggle } from "@/components/mode-toggle";



// --- Data Array ---
const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "Learn", path: "/learn" },
    { name: "Contact", path: "/contact" },
    { name: "Blog", path: "/blog" },
];

// --- Component for Social Icons ---
const SocialIcons = () => (
    <div className="flex rounded-full gap-4 items-center">
        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="text-gray-600 hover:text-sky-500 transition duration-200">
            <FaTwitter size={20} />
        </a>
        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-gray-600 hover:text-blue-700 transition duration-200">
            <FaLinkedinIn size={20} />
        </a>
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-gray-600 hover:text-pink-600 transition duration-200">
            <FaInstagram size={20} />
        </a>
        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-gray-600 hover:text-blue-600 transition duration-200">
            <FaFacebookF size={20} />
        </a>
        <ModeToggle />
    </div>
);


function Hider() {
    const [open, setOpen] = useState(false);
    const location = useLocation();

    // Dynamic classes for the mobile menu transition
    const mobileMenuClasses = `
        md:hidden 
        bg-white        // Mobile menu remains white for best readability
        w-full 
        px-6 
        pb-4 
        fixed 
        left-0 
        shadow-xl       
        z-40
        transition-all duration-300 ease-in-out 
        ${open ? 'top-[72px]' : 'top-[-500px] pointer-events-none'} 
        ${open ? 'opacity-100' : 'opacity-0'}
    `;

    return (
        <nav aria-label="Main Navigation">

            {/* Fixed Navbar Header - Applied Gradient */}
            <div className="bg-gradient-to-r from-indigo-50 to-teal-100 flex justify-between items-center fixed top-0 left-0 w-full shadow-md px-6 md:px-12 z-50 h-[72px]">

                {/* Brand/Logo */}
                <div className="flex-shrink-0">
                    <Link to="/">
                        {/* Gradient text remains bold and vibrant */}
                        <span className="py-4 inline-block text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-indigo-700 via-pink-700 to-yellow-600 bg-clip-text text-transparent">
                            JIHAD MIA
                        </span>
                    </Link>
                </div>

                {/* Desktop Menu & Social Icons Container */}
                <div className="flex items-center gap-12">

                    {/* Desktop Links */}
                    <div className="hidden md:flex gap-8 font-semibold text-gray-700">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={`
                                    py-2 relative 
                                    hover:text-indigo-600 transition duration-200 
                                    ${location.pathname === link.path
                                        ? 'text-indigo-700 font-bold border-b-2 border-indigo-700'
                                        : 'hover:border-b-2 hover:border-indigo-400' // Subtle border on hover
                                    } 
                                `}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    {/* Social Media Icons (Visible on large screens only) */}
                    <div className="hidden lg:flex">
                        <SocialIcons />
                    </div>

                </div>

                {/* Mobile Menu Button (Hamburger/X) */}
                <button
                    className="lg:hidden text-indigo-700 p-2 z-50 ml-4"
                    onClick={() => setOpen(!open)}
                    aria-expanded={open}
                    aria-controls="mobile-menu"
                >
                    {open ? <X size={28} /> : <Menu size={28} />}
                    <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
                </button>
            </div>

            {/* Mobile Menu Content (Animated Slide-Down) */}
            <div
                id="mobile-menu"
                className={mobileMenuClasses}
                role="region"
                aria-label="Mobile Navigation Links"
            >
                <div className="flex flex-col gap-2 font-bold text-gray-800">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            onClick={() => setOpen(false)}
                            className={`
                                py-2 pl-2 rounded transition duration-150 
                                hover:bg-indigo-100 hover:text-indigo-700
                                ${location.pathname === link.path ? 'bg-indigo-100 text-indigo-700' : ''} 
                            `}
                        >
                            {link.name}
                        </Link>
                    ))}
                    {/* Social Icons separator and styling */}
                    <div className="mt-6 border-t pt-6 border-gray-200">
                        <SocialIcons />

                    </div>
                </div>
            </div>

            {/* Page Content Outlet */}
            <div className="pt-[72px]">
                <Outlet />
            </div>
        </nav>
    );
}

export default Hider;