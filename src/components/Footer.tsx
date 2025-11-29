import logo from "@/assets/waau-logo-new.png";
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin, Youtube, Heart } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    product: [
      { name: "Features", href: "#services" },
      { name: "Pricing", href: "#pricing" },
      { name: "API Documentation", href: "#" },
      { name: "Integrations", href: "#" },
      { name: "Changelog", href: "#" },
    ],
    company: [
      { name: "About Us", href: "#" },
      { name: "Careers", href: "#" },
      { name: "Blog", href: "#" },
      { name: "Press Kit", href: "#" },
      { name: "Partners", href: "#" },
    ],
    resources: [
      { name: "Help Center", href: "#" },
      { name: "Contact Support", href: "#" },
      { name: "Status", href: "#" },
      { name: "Community", href: "#" },
      { name: "Tutorials", href: "#" },
    ],
    legal: [
      { name: "Privacy Policy", href: "#" },
      { name: "Terms of Service", href: "#" },
      { name: "Cookie Policy", href: "#" },
      { name: "GDPR", href: "#" },
      { name: "Security", href: "#" },
    ],
  };

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Instagram, href: "#", label: "Instagram" },
  ];

  return (
    <footer className="bg-background border-t border-border/50 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-96 bg-gradient-to-t from-waau-green/5 to-transparent pointer-events-none"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <img src={logo} alt="Waau Logo" className="h-10 sm:h-12 w-auto" />
            </div>
            <p className="text-muted-foreground mb-6 max-w-sm">
              The all-in-one WhatsApp automation platform built for modern businesses. Scale your operations with confidence.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 rounded-full bg-secondary/50 hover:bg-gradient-to-br hover:from-waau-green hover:to-waau-blue flex items-center justify-center transition-all duration-300 group hover:-translate-y-1 shadow-sm hover:shadow-lg hover:shadow-waau-green/20"
                  >
                    <Icon className="w-5 h-5 text-muted-foreground group-hover:text-white transition-colors" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="font-semibold mb-6 text-foreground">Product</h3>
            <ul className="space-y-4">
              {footerLinks.product.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-muted-foreground hover:text-waau-green transition-colors text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-semibold mb-6 text-foreground">Company</h3>
            <ul className="space-y-4">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-muted-foreground hover:text-waau-green transition-colors text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h3 className="font-semibold mb-6 text-foreground">Resources</h3>
            <ul className="space-y-4">
              {footerLinks.resources.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-muted-foreground hover:text-waau-green transition-colors text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="font-semibold mb-6 text-foreground">Legal</h3>
            <ul className="space-y-4">
              {footerLinks.legal.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-muted-foreground hover:text-waau-green transition-colors text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Information */}
        <div className="border-t border-border/50 pt-12 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-start gap-4 group">
              <div className="w-10 h-10 rounded-full bg-waau-green/10 flex items-center justify-center group-hover:bg-waau-green/20 transition-colors">
                <Mail className="w-5 h-5 text-waau-green" />
              </div>
              <div>
                <div className="font-semibold mb-1 text-foreground">Email</div>
                <a href="mailto:support@waaupanel.com" className="text-muted-foreground hover:text-waau-green transition-colors">
                  support@waaupanel.com
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4 group">
              <div className="w-10 h-10 rounded-full bg-waau-green/10 flex items-center justify-center group-hover:bg-waau-green/20 transition-colors">
                <Phone className="w-5 h-5 text-waau-green" />
              </div>
              <div>
                <div className="font-semibold mb-1 text-foreground">Phone</div>
                <a href="tel:+1234567890" className="text-muted-foreground hover:text-waau-green transition-colors">
                  +1 (234) 567-890
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4 group">
              <div className="w-10 h-10 rounded-full bg-waau-green/10 flex items-center justify-center group-hover:bg-waau-green/20 transition-colors">
                <MapPin className="w-5 h-5 text-waau-green" />
              </div>
              <div>
                <div className="font-semibold mb-1 text-foreground">Address</div>
                <p className="text-muted-foreground">
                  123 Business Ave, Tech City, TC 12345
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border/50 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear} Waau Panel. All rights reserved.
          </p>
          <div className="flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#" className="hover:text-waau-green transition-colors">Privacy</a>
            <a href="#" className="hover:text-waau-green transition-colors">Terms</a>
            <a href="#" className="hover:text-waau-green transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
