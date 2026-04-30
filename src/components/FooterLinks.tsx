import { Facebook, Instagram, Twitter, Linkedin } from "lucide-react";

export const footerSections = [
    {
        title: "Shop",
        links: [
            { label: "All Sarees", href: "/sarees" },
            { label: "New Arrivals", href: "/new-arrivals" },
            { label: "Best Sellers", href: "/best-sellers" },
            { label: "Wedding Collection", href: "/wedding" },
            { label: "Gift Cards", href: "/gift-cards" },
        ],
    },
    {
        title: "Support",
        links: [
            { label: "Contact Us", href: "/contact" },
            { label: "Shipping & Delivery", href: "/shipping" },
            { label: "Returns & Exchanges", href: "/returns" },
            { label: "Track Order", href: "/track-order" },
            { label: "FAQs", href: "/faqs" },
        ],
    },
    {
        title: "Company",
        links: [
            { label: "About SilkArt", href: "/about" },
            { label: "Our Weavers", href: "/weavers" },
            { label: "Sustainability", href: "/sustainability" },
            { label: "Careers", href: "/careers" },
            { label: "Terms of Service", href: "/terms" },
            { label: "Privacy Policy", href: "/privacy" },
        ],
    },
];

export const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
];

export const trustBadges = [
    { label: "Silk Mark Certified", icon: "🎗️" },
    { label: "100% Authentic", icon: "🛡️" },
    { label: "Secure Payment", icon: "🔒" },
    { label: "Fast Shipping", icon: "🚚" },
];
