import { Facebook, Twitter, Linkedin, ChevronDown, Mail, Phone, MapPin } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const footerSections: Record<string, Array<{ label: string; to: string }>> = {
  "Customer Services": [
    { label: "Help Center", to: "/" },
    { label: "Contact Us", to: "/" },
    { label: "Report Abuse", to: "/" },
    { label: "Terms of Use", to: "/" },
    { label: "Privacy Notice", to: "/" },
  ],
  "About Amrach.net": [
    { label: "Who We Are", to: "/" },
    { label: "FAQs", to: "/" },
    { label: "Contact Us", to: "/" },
  ],
  "Browse": [
    { label: "All Products", to: "/products" },
    { label: "Become a Supplier", to: "/signup/supplier" },
    { label: "Create an Account", to: "/signup" },
  ],
};

const socialLinks = [
  { Icon: Facebook, url: "https://www.facebook.com/amrach.net", label: "Facebook" },
  { Icon: Twitter, url: "https://x.com/amrachnet", label: "X (Twitter)" },
  { Icon: Linkedin, url: "https://www.linkedin.com/company/amrach-net/", label: "LinkedIn" },
];

export const Footer = () => {
  const [openSections, setOpenSections] = useState<string[]>([]);

  const toggleSection = (title: string) => {
    setOpenSections((prev) =>
      prev.includes(title) ? prev.filter((s) => s !== title) : [...prev, title]
    );
  };

  return (
    <footer className="bg-foreground text-secondary">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-8 md:py-12">
        {/* Amrach description banner */}
        <div className="mb-8 md:mb-12 pb-8 border-b border-muted-foreground/20">
          <h3 className="text-lg md:text-xl font-semibold text-card mb-3">
            About Amrach.net
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed mb-2">
            amrach.net አምራቾች በአገር ውስጥ እና በተቀረው ዓለም ውስጥ ለመግዛት፣ ለመሸጥ፣ ለማስተዋወቅ እና ለመግባባት ምቹ ሁኔታዎችን የሚፈጥር የገበያ ትስስር መሳሪያ ነው።
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            amrach.net is an online market linkage tool that will create convenience for
            manufacturers to buy, sell, promote, and interact locally and the rest of
            the world.
          </p>
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:grid grid-cols-2 md:grid-cols-4 gap-8">
          {Object.entries(footerSections).map(([title, links]) => (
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

          {/* Contact column */}
          <div>
            <h3 className="font-semibold text-card mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex gap-2">
                <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-card" />
                <span className="leading-relaxed">
                  GTS Trading PLC,<br />
                  Zouleka LGK Bldg #703,<br />
                  Africa Avenue (Bole Road),<br />
                  Addis Ababa, Ethiopia
                </span>
              </li>
              <li className="flex gap-2 items-start">
                <Mail className="h-4 w-4 shrink-0 mt-0.5 text-card" />
                <a
                  href="mailto:talktous@amrach.net"
                  className="hover:text-card transition-colors break-all"
                >
                  talktous@amrach.net
                </a>
              </li>
              <li className="flex gap-2 items-start">
                <Phone className="h-4 w-4 shrink-0 mt-0.5 text-card" />
                <a
                  href="tel:+251966506060"
                  className="hover:text-card transition-colors"
                >
                  +251 966 506 060
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Mobile Accordion */}
        <div className="md:hidden space-y-2">
          {Object.entries(footerSections).map(([title, links]) => (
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

          {/* Contact accordion on mobile */}
          <div className="border-b border-muted-foreground/20">
            <button
              onClick={() => toggleSection("Contact")}
              className="flex items-center justify-between w-full py-3 text-left"
            >
              <h3 className="font-semibold text-card">Contact</h3>
              <ChevronDown
                className={`h-5 w-5 text-card transition-transform ${
                  openSections.includes("Contact") ? "rotate-180" : ""
                }`}
              />
            </button>
            {openSections.includes("Contact") && (
              <ul className="space-y-3 pb-4 text-sm text-muted-foreground">
                <li className="flex gap-2">
                  <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-card" />
                  <span className="leading-relaxed">
                    GTS Trading PLC,<br />
                    Zouleka LGK Bldg #703,<br />
                    Africa Avenue (Bole Road),<br />
                    Addis Ababa, Ethiopia
                  </span>
                </li>
                <li className="flex gap-2 items-start">
                  <Mail className="h-4 w-4 shrink-0 mt-0.5 text-card" />
                  <a
                    href="mailto:talktous@amrach.net"
                    className="hover:text-card transition-colors break-all"
                  >
                    talktous@amrach.net
                  </a>
                </li>
                <li className="flex gap-2 items-start">
                  <Phone className="h-4 w-4 shrink-0 mt-0.5 text-card" />
                  <a
                    href="tel:+251966506060"
                    className="hover:text-card transition-colors"
                  >
                    +251 966 506 060
                  </a>
                </li>
              </ul>
            )}
          </div>
        </div>

        {/* Social */}
        <div className="mt-8 md:mt-12 pt-6 md:pt-8 border-t border-muted-foreground/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex flex-col md:flex-row items-center gap-4">
              <span className="text-sm text-muted-foreground">Follow us:</span>
              <div className="flex items-center gap-3">
                {socialLinks.map(({ Icon, url, label }) => (
                  <a
                    key={label}
                    href={url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-muted-foreground hover:text-card transition-colors"
                    aria-label={label}
                    title={label}
                  >
                    <Icon className="h-5 w-5" />
                  </a>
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

      {/* Bottom Bar */}
      <div className="border-t border-muted-foreground/20">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
            <span>© 2026 Amrach.net · GTS Trading PLC. All rights reserved.</span>
            <div className="flex items-center gap-3 md:gap-4">
              <Link to="/" className="hover:text-card">Privacy Policy</Link>
              <Link to="/" className="hover:text-card">Terms of Use</Link>
              <Link to="/" className="hover:text-card">Legal Notice</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};