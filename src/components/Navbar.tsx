import { useState, useEffect } from "react";
import logo from "@/assets/waau-logo-new.png";
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useModal } from "@/context/ModalContext";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { openModal } = useModal();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Solutions", href: "#services", hasDropdown: true },
    { name: "Product", href: "#unified-platform", hasDropdown: true },
    { name: "Resources", href: "#why-waau", hasDropdown: true },
    { name: "Pricing", href: "/pricing" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
        ? "bg-background/70 backdrop-blur-xl border-b border-white/10 py-4 shadow-lg shadow-black/5"
        : "bg-transparent py-6"
        }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0 cursor-pointer flex items-center gap-2" onClick={() => window.scrollTo(0, 0)}>
            <img
              src={logo}
              alt="Waau Logo"
              className={`transition-all duration-300 ${isScrolled ? "h-10 sm:h-12" : "h-12 sm:h-16"} w-auto`}
            />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium hover:text-foreground transition-colors flex items-center gap-1 text-foreground"
              >
                {link.name}
                {link.hasDropdown && <ChevronDown className="w-4 h-4 text-muted-foreground" />}
              </a>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <Button
              variant="outline"
              onClick={openModal}
              className="border-2 border-black text-black hover:bg-gray-100 transition-all duration-300 rounded-lg px-6"
            >
              Book a Demo
            </Button>
            <Button
              onClick={openModal}
              className="bg-waau-green text-black border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-none transition-all duration-200 rounded-lg px-6 font-semibold"
            >
              Try for Free
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-foreground p-2 hover:bg-secondary/50 rounded-lg transition-colors"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-background/95 backdrop-blur-xl border-b border-border/50 p-4 animate-fade-in-up shadow-2xl">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-lg font-medium text-foreground/80 hover:text-waau-green transition-colors px-4 py-2 rounded-lg hover:bg-secondary/50"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <div className="flex flex-col gap-3 mt-4">
                <Button
                  variant="outline"
                  onClick={() => {
                    openModal();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full border-2 border-black text-black hover:bg-gray-100 transition-all duration-300 rounded-lg py-6 font-semibold"
                >
                  Book a Demo
                </Button>
                <Button
                  onClick={() => {
                    openModal();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full bg-waau-green text-black border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-none transition-all duration-200 rounded-lg py-6 font-semibold"
                >
                  Try for Free
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
