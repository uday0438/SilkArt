import { Button } from "@/components/ui/button";
import { Instagram, Twitter, Facebook, Mail, Phone, Download } from "lucide-react";
import { toast } from "@/hooks/use-toast";

export const ContactSidebar = () => {
  const handleInfoDownload = () => {
    // Download the actual SILKART presentation
    const link = document.createElement('a');
    link.href = '/SILKART.pptx';
    link.download = 'SILKART-Presentation.pptx';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast({
      title: "Presentation Downloaded",
      description: "SILKART presentation has been downloaded successfully.",
    });
  };

  const socialLinks = [
    { icon: Instagram, href: "https://instagram.com/silkart", label: "Instagram" },
    { icon: Twitter, href: "https://twitter.com/silkart", label: "Twitter" },
    { icon: Facebook, href: "https://facebook.com/silkart", label: "Facebook" }
  ];

  return (
    <aside className="space-y-6">
      <div className="bg-card/50 rounded-xl p-6 border border-border/20 backdrop-blur-sm">
        <h3 className="font-heading text-lg font-bold text-primary mb-4">
          Contact & Follow
        </h3>

        {/* Social Media Links */}
        <div className="flex gap-2 mb-4">
          {socialLinks.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-12 h-12 rounded-lg bg-muted/50 hover:bg-primary/10 border border-border/10 hover:border-primary/20 transition-all duration-300 group"
              aria-label={label}
            >
              <Icon className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
          ))}
        </div>

        {/* Contact Information */}
        <div className="space-y-2">
          <a
            href="mailto:hello@silkart.com"
            className="flex items-center gap-3 p-3 rounded-lg bg-muted/30 hover:bg-primary/10 border border-border/10 hover:border-primary/20 transition-all duration-300 group"
          >
            <Mail className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
            <span className="text-sm text-foreground group-hover:text-primary transition-colors">
              Email Us
            </span>
          </a>
          
          <a
            href="tel:+911234567890"
            className="flex items-center gap-3 p-3 rounded-lg bg-muted/30 hover:bg-primary/10 border border-border/10 hover:border-primary/20 transition-all duration-300 group"
          >
            <Phone className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
            <span className="text-sm text-foreground group-hover:text-primary transition-colors">
              Call Us
            </span>
          </a>

          <Button
            onClick={handleInfoDownload}
            className="w-full bg-primary/10 text-primary hover:bg-primary/20 border border-primary/20 transition-all duration-300 group"
          >
            <Download className="h-4 w-4 mr-2 group-hover:animate-bounce" />
            INFO — Download Presentation
          </Button>
        </div>

        {/* Authenticity Information */}
        <div className="mt-6 p-4 rounded-lg bg-gradient-subtle border border-border/10">
          <h4 className="font-semibold text-sm text-foreground mb-2">Authenticity</h4>
          <p className="text-xs text-muted-foreground leading-relaxed">
            100% verified Dharmavaram silk. QR-tagged & certified for your trust.
          </p>
        </div>
      </div>
    </aside>
  );
};