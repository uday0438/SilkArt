import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { footerSections, socialLinks, trustBadges } from "./FooterLinks";
import { Mail } from "lucide-react";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted/30 pt-16 pb-8 border-t border-border/20 mt-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-heading text-2xl font-bold text-primary">SilkArt</h2>
            <p className="text-muted-foreground max-w-xs text-sm leading-relaxed">
              Preserving the heritage of Dharmavaram silk. We bring you authentic, handwoven sarees directly from master weavers to your doorstep.
            </p>
            <div className="flex gap-4 pt-2">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="bg-background p-2 rounded-full border border-border/40 hover:border-primary hover:text-primary transition-colors"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          {footerSections.map((section) => (
            <div key={section.title} className="space-y-4">
              <h3 className="font-semibold text-foreground">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="bg-border/20 my-8" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center mb-8">
          {/* Newsletter */}
          <div className="space-y-2">
            <h3 className="font-semibold text-foreground flex items-center gap-2">
              <Mail size={18} className="text-primary" />
              Subscribe to our Newsletter
            </h3>
            <p className="text-sm text-muted-foreground">Get updates on new collections and exclusive offers.</p>
          </div>
          <div className="flex gap-2">
            <Input
              placeholder="Enter your email address"
              className="bg-background border-border/40"
            />
            <Button>Subscribe</Button>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-8 border-y border-border/20 bg-background/50 rounded-lg px-4">
          {trustBadges.map((badge) => (
            <div key={badge.label} className="flex items-center gap-3 justify-center text-center">
              <span className="text-2xl">{badge.icon}</span>
              <span className="text-sm font-medium text-foreground">{badge.label}</span>
            </div>
          ))}
        </div>

        {/* Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 text-xs text-muted-foreground">
          <div>
            © {currentYear} SilkArt. All Rights Reserved.
          </div>
          <div className="flex gap-6">
            <a href="/privacy" className="hover:text-foreground">Privacy Policy</a>
            <a href="/terms" className="hover:text-foreground">Terms of Service</a>
          </div>
          <div>
            Made with ❤️ for heritage weavers
          </div>
        </div>
      </div>
    </footer>
  );
};