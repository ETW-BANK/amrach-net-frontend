import { Facebook, Twitter, Linkedin, Youtube, Instagram, ChevronDown } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const footerLinks: Record<string, Array<{ label: string; to: string }>> = {
  "Marketplace": [
    { label: "Browse Products", to: "/products" },
    { label: "Become a Supplier", to: "/signup/supplier" },
    { label: "Create an Account", to: "/signup" },
  ],
  "Account": [
    { label: "Sign In", to: "/login" },
    { label: "My Account", to: "/account" },
    { label: "My Products", to: "/account/products" },
  ],
  "Support": [
    { label: "Contact Us", to: "/" },
    { label: "Help Center", to: "/" },
    { label: "Report an Issue", to: "/" },
  ],
  "Company": [
    { label: "About Us", to: "/" },
    { label: "Careers", to: "/" },
    { label: "Privacy Policy", to: "/" },
  ],
};

export const Footer = () => {
  const [openSections, setOpenSections] = useState<string[]>([]);

  const toggleSection = (title: string) => {
    setOpenSections((prev) =>
      prev.includes(title) ? prev.filter((s) => s !== title) : [...prev, title]
    );
  };

  return (
    <footer className="bg-foreground text-secondary">
      <div className="container mx-auto px-4 py-8 md:py-12">
        {/* Desktop Grid */}
        <div className="hidden md:grid grid-cols-2 md:grid-cols-4 gap-8">
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="font-semibold text-card mb-4">{title}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-muted-foreground hover:text-card transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Mobile Accordion */}
        <div className="md:hidden space-y-2">
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title} className="border-b border-muted-foreground/20">
              <button
                onClick={() => toggleSection(title)}
                className="flex items-center justify-between w-full py-3 text-left"
              >
                <h3 className="font-semibold text-card">{title}</h3>
                <ChevronDown
                  className={`h-5 w-5 text-card transition-transform ${
                    openSections.includes(title) ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openSections.includes(title) && (
                <ul className="space-y-2 pb-3">
                  {links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="text-sm text-muted-foreground hover:text-card transition-colors block py-1"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        {/* Social */}
        <div className="mt-8 md:mt-12 pt-6 md:pt-8 border-t border-muted-foreground/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex flex-col md:flex-row items-center gap-4">
              <span className="text-sm text-muted-foreground">Follow us:</span>
              <div className="flex items-center gap-3">
                {[Facebook, Twitter, Linkedin, Youtube, Instagram].map((Icon, i) => (
                  <button
                    key={i}
                    className="text-muted-foreground hover:text-card transition-colors"
                    aria-label={`Social media link ${i + 1}`}
                    title="Social profiles coming soon"
                  >
                    <Icon className="h-5 w-5" />
                  </button>
                ))}
              </div>
            </div>
            <div className="flex flex-col md:flex-row items-center gap-4">
              <span className="text-sm text-muted-foreground">Mobile App:</span>
              <div className="flex items-center gap-2">
                <button
                  disabled
                  className="bg-card/5 text-muted-foreground px-3 md:px-4 py-2 rounded-md text-xs md:text-sm cursor-not-allowed"
                  title="Coming soon"
                >
                  App Store (soon)
                </button>
                <button
                  disabled
                  className="bg-card/5 text-muted-foreground px-3 md:px-4 py-2 rounded-md text-xs md:text-sm cursor-not-allowed"
                  title="Coming soon"
                >
                  Google Play (soon)
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-muted-foreground/20">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
            <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 text-center md:text-left">
              <span>© 2026 Amrach. All rights reserved.</span>
              <div className="flex items-center gap-3 md:gap-4">
                <Link to="/" className="hover:text-card">Privacy Policy</Link>
                <Link to="/" className="hover:text-card">Terms of Use</Link>
                <Link to="/" className="hover:text-card">Legal Notice</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};