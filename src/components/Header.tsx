import { useState, useEffect, forwardRef } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { ShoppingCart, User as UserIcon, Heart, Trash2 } from "lucide-react";
import silkartLogo from "@/assets/silkart-new-logo.png";
import { ModeToggle } from "@/components/ui/mode-toggle";
import { LoginModal } from "./LoginModal";
import { useStore } from "@/store";
import { useNavigate } from "react-router-dom";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const ListItem = forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a">
>(({ className, title, children, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
            className
          )}
          {...props}
        >
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </a>
      </NavigationMenuLink>
    </li>
  )
})
ListItem.displayName = "ListItem"

interface HeaderProps {
  cartItemCount?: number;
  onCartClick?: () => void;
}

export const Header = ({ cartItemCount = 0, onCartClick }: HeaderProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { isAuthenticated, user, wishlist, toggleWishlist, addToCart } = useStore();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 transition-all duration-300 ${isScrolled
          ? "bg-background/80 backdrop-blur-md shadow-md border-b border-border/10"
          : "bg-transparent"
          }`}
      >
        <div className="flex items-center gap-4 cursor-pointer" onClick={() => navigate('/')}>
          <div className={`flex items-center justify-center rounded-xl bg-gradient-subtle border border-border/20 shadow-soft transition-all ${isScrolled ? 'w-12 h-12' : 'w-16 h-16'}`}>
            <img
              src={silkartLogo}
              alt="SilkArt Logo"
              className="w-full h-full object-contain p-2 hover-scale"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
                const parent = target.parentElement;
                if (parent) {
                  const fallback = document.createElement('div');
                  fallback.className = 'text-primary font-heading font-bold';
                  fallback.textContent = 'SA';
                  parent.appendChild(fallback);
                }
              }}
            />
          </div>
          <div>
            <h1 className={`font-heading font-bold text-foreground transition-all ${isScrolled ? 'text-lg' : 'text-2xl'}`}>SilkArt</h1>
            {!isScrolled && (
              <p className="text-xs text-muted-foreground tracking-widest uppercase">Sarees That Define You</p>
            )}
          </div>
        </div>

        <div className="hidden md:flex items-center gap-1 mr-4">
          <Button variant="ghost" onClick={() => navigate('/explore')} className="text-foreground hover:text-primary transition-colors">
            Explore All
          </Button>
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger className="bg-transparent hover:bg-accent/10 hover:text-primary">Shop by Occasion</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid gap-3 p-6 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
                    <li className="row-span-3">
                      <NavigationMenuLink asChild>
                        <a
                          className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-muted/50 to-muted p-6 no-underline outline-none focus:shadow-md"
                          href="/"
                        >
                          <div className="mb-2 mt-4 text-lg font-medium">
                            Wedding Collection
                          </div>
                          <p className="text-sm leading-tight text-muted-foreground">
                            Handwoven masterpieces for your special day. Pure gold zari and authentic silk.
                          </p>
                        </a>
                      </NavigationMenuLink>
                    </li>
                    <ListItem href="/?cat=bridal" title="Bridal Wear">
                      Heavy zari work sarees for brides.
                    </ListItem>
                    <ListItem href="/?cat=party" title="Party Wear">
                      Lightweight and trendy silk sarees.
                    </ListItem>
                    <ListItem href="/?cat=festive" title="Festive Collection">
                      Traditional motifs for celebrations.
                    </ListItem>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuTrigger className="bg-transparent hover:bg-accent/10 hover:text-primary">Shop by Color</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px] ">
                    <ListItem href="/?color=red" title="Classic Red">
                      The color of passion and tradition.
                    </ListItem>
                    <ListItem href="/?color=pink" title="Royal Pink">
                      Elegant and feminine shades.
                    </ListItem>
                    <ListItem href="/?color=blue" title="Divine Blue">
                      Distinctive and regal.
                    </ListItem>
                    <ListItem href="/?color=gold" title="Golden Glow">
                      For that ultimate rich look.
                    </ListItem>
                    <ListItem href="/?color=green" title="Emerald Green">
                      Nature's finest hue.
                    </ListItem>
                    <ListItem href="/?color=purple" title="Majestic Purple">
                      A symbol of royalty.
                    </ListItem>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        <nav className="flex items-center gap-3">
          {/* Wishlist Sheet */}
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                className="relative text-foreground hover:text-red-500 transition-colors"
              >
                <Heart className="h-5 w-5" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent className="w-[400px] sm:w-[540px] overflow-y-auto">
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2">
                  <Heart className="h-5 w-5 text-red-500 fill-red-500" />
                  Your Wishlist
                </SheetTitle>
              </SheetHeader>
              
              <div className="mt-8 space-y-6">
                {wishlist.length === 0 ? (
                  <div className="text-center text-muted-foreground mt-12 space-y-4">
                    <Heart className="h-12 w-12 mx-auto text-muted-foreground/30" />
                    <p>Your wishlist is currently empty.</p>
                    <Button onClick={() => navigate('/explore')} variant="outline">
                      Explore Sarees
                    </Button>
                  </div>
                ) : (
                  <div className="grid gap-4">
                    {wishlist.map((saree) => (
                      <div key={saree.id} className="flex gap-4 items-center bg-card p-3 rounded-lg border border-border/10 shadow-sm">
                        <img src={saree.image} alt={saree.name} className="w-16 h-20 object-cover rounded-md" />
                        <div className="flex-1">
                          <h4 className="text-sm font-medium line-clamp-1">{saree.name}</h4>
                          <p className="text-sm text-primary font-bold">{saree.price}</p>
                          <Button 
                            size="sm" 
                            variant="secondary" 
                            className="mt-2 text-xs h-7"
                            onClick={() => {
                              addToCart({
                                id: saree.id,
                                name: saree.name,
                                price: saree.numericPrice,
                                image: saree.image,
                              });
                            }}
                          >
                            <ShoppingCart className="h-3 w-3 mr-1" /> Add
                          </Button>
                        </div>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="text-muted-foreground hover:text-red-500"
                          onClick={() => toggleWishlist(saree)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </SheetContent>
          </Sheet>

          {onCartClick && (
            <Button
              variant="ghost"
              onClick={onCartClick}
              className="relative text-foreground hover:text-primary transition-colors"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartItemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </Button>
          )}
          <ModeToggle />
          
          {isAuthenticated ? (
            <Button 
              onClick={() => user?.email === 'admin@silkart.com' ? navigate('/admin') : navigate('/profile')} 
              variant="outline" 
              className="gap-2 border-primary/20 text-primary hover:bg-primary/10"
            >
              <UserIcon className="h-4 w-4" />
              {user?.name.split(' ')[0]} {user?.email === 'admin@silkart.com' && '(Admin)'}
            </Button>
          ) : (
            <LoginModal>
              <Button className="bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-all duration-300">
                Login
              </Button>
            </LoginModal>
          )}
        </nav>
      </header>
      {/* Spacer to prevent content from hiding behind fixed header */}
      <div className="h-24"></div>
    </>
  );
};