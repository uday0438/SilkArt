import { useState, useMemo } from "react";
import { useStore } from "@/store";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, SlidersHorizontal, ShoppingCart, Heart, Camera } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SareeCarousel } from "@/components/SareeCarousel"; 
import { toast } from "sonner";
import saree1 from "@/assets/saree-1.jpg";
import saree2 from "@/assets/saree-2.jpg";
import saree3 from "@/assets/saree-3.jpg";
import saree4 from "@/assets/saree-4.jpg";
import saree5 from "@/assets/saree_5.png";
import saree6 from "@/assets/saree_6.png";
import saree7 from "@/assets/saree_7.png";
import saree8 from "@/assets/saree_8.png";

// Re-generating data here for the advanced catalog
const generateSarees = () => {
  const baseImages = [saree1, saree2, saree3, saree4, saree5, saree6, saree7, saree8];
  const baseNames = [
    "Burgundy Silk Saree with Golden Zari Work",
    "Emerald Green Silk Saree with Golden Embroidery", 
    "Royal Blue Silk Saree with Traditional Motifs",
    "Magenta Kanjeevaram Silk Saree",
    "Vivid Royal Blue & Gold High-Fashion Silk",
    "Crimson Red Kanjeevaram with Rich Zari",
    "Modern Emerald Green Banarasi Elegance",
    "Exquisite Pastel Pink Dharmavaram Silk"
  ];
  const colors = ["Red", "Green", "Blue", "Pink", "Blue", "Red", "Green", "Pink"];
  const fabrics = ["Pure Silk", "Banarasi", "Cotton Silk", "Kanjeevaram"];
  
  const sarees = [];
  for (let i = 0; i < 50; i++) {
    const baseIndex = i % 8;
    const price = 8999 + (i * 500) + Math.floor(Math.random() * 2000);
    sarees.push({
      id: i + 1,
      name: `${baseNames[baseIndex]} - Design ${i + 1}`,
      price: `₹${price.toLocaleString()}`,
      numericPrice: price,
      image: baseImages[baseIndex],
      color: colors[baseIndex],
      fabric: fabrics[i % fabrics.length],
    });
  }
  return sarees;
};

const allSarees = generateSarees();

export const ExplorePage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [colorFilter, setColorFilter] = useState("All");
  const [fabricFilter, setFabricFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("popular");
  const [page, setPage] = useState(1);
  const itemsPerPage = 12;

  const navigate = useNavigate();
  const { addToCart, wishlist, toggleWishlist } = useStore();

  const handleAddToCart = (saree: any) => {
    addToCart({
      id: saree.id,
      name: saree.name,
      price: saree.numericPrice,
      image: saree.image,
    });
    toast.success("Added to cart!");
  };

  const handleToggleWishlist = (e: any, saree: any) => {
    e.stopPropagation();
    toggleWishlist(saree);
    const exists = wishlist.some(item => item.id === saree.id);
    toast.success(exists ? "Removed from wishlist" : "Added to wishlist!");
  };

  const filteredSarees = useMemo(() => {
    let result = allSarees;

    if (searchQuery) {
      result = result.filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }
    if (colorFilter !== "All") {
      result = result.filter(s => s.color === colorFilter);
    }
    if (fabricFilter !== "All") {
      result = result.filter(s => s.fabric === fabricFilter);
    }
    if (sortOrder === "price-low") {
      result = result.sort((a, b) => a.numericPrice - b.numericPrice);
    } else if (sortOrder === "price-high") {
      result = result.sort((a, b) => b.numericPrice - a.numericPrice);
    }
    return result;
  }, [searchQuery, colorFilter, fabricFilter, sortOrder]);

  const paginatedSarees = filteredSarees.slice(0, page * itemsPerPage);

  return (
    <div className="w-full">
      <Helmet>
        <title>Explore Authentic Sarees | SilkArt</title>
        <meta name="description" content="Browse our extensive catalog of genuine Dharmavaram, Kanjeevaram, and Banarasi silk sarees." />
      </Helmet>
      
      <div className="flex flex-col md:flex-row items-start justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Explore Catalog</h1>
          <p className="text-muted-foreground mt-1">Showing {filteredSarees.length} exclusive sarees</p>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto flex-wrap">
          <Button variant="outline" className="gap-2 border-primary/30 text-primary hover:bg-primary/10">
            <Camera className="h-4 w-4" />
            <span className="hidden sm:inline">AI Match</span>
          </Button>
          <div className="relative flex-1 md:w-64 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search by name..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={sortOrder} onValueChange={setSortOrder}>
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="Sort By" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="popular">Most Popular</SelectItem>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Faceted Sidebar */}
        <div className="w-full md:w-64 space-y-6 flex-shrink-0">
          <div className="bg-card p-4 rounded-xl border border-border/20 shadow-sm">
            <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4" /> Filters
            </h3>
            
            <div className="space-y-4">
              <div>
                <h4 className="font-medium text-sm mb-2 text-muted-foreground">Color</h4>
                <div className="space-y-2">
                  {["All", "Red", "Green", "Blue", "Pink"].map(color => (
                    <label key={color} className="flex items-center gap-2 cursor-pointer">
                      <input 
                        type="radio" 
                        name="color" 
                        className="accent-primary"
                        checked={colorFilter === color}
                        onChange={() => setColorFilter(color)}
                      />
                      <span className="text-sm">{color}</span>
                    </label>
                  ))}
                </div>
              </div>
              
              <div className="w-full h-[1px] bg-border/20"></div>

              <div>
                <h4 className="font-medium text-sm mb-2 text-muted-foreground">Fabric</h4>
                <div className="space-y-2">
                  {["All", "Pure Silk", "Banarasi", "Cotton Silk", "Kanjeevaram"].map(fabric => (
                    <label key={fabric} className="flex items-center gap-2 cursor-pointer">
                      <input 
                        type="radio" 
                        name="fabric" 
                        className="accent-primary"
                        checked={fabricFilter === fabric}
                        onChange={() => setFabricFilter(fabric)}
                      />
                      <span className="text-sm">{fabric}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-1">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 min-h-[400px]">
            {paginatedSarees.map((saree) => (
              <div
                key={saree.id}
                className="group bg-card rounded-xl border border-border/20 shadow-sm hover:shadow-elegant transition-all duration-300 overflow-hidden cursor-pointer flex flex-col"
                onClick={() => navigate(`/saree/${saree.id}`)}
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={saree.image}
                    alt={saree.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <Button
                    size="icon"
                    variant="ghost"
                    className="absolute top-2 right-2 bg-background/50 backdrop-blur-md border border-white/20 hover:bg-background/80 z-10"
                    onClick={(e) => handleToggleWishlist(e, saree)}
                  >
                    <Heart className={`h-4 w-4 ${wishlist.some(item => item.id === saree.id) ? 'fill-red-500 text-red-500' : 'text-foreground'}`} />
                  </Button>
                </div>
                
                <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start gap-2">
                      <h3 className="font-medium text-foreground text-sm leading-tight group-hover:text-primary transition-colors">
                        {saree.name.length > 30 ? `${saree.name.substring(0, 30)}...` : saree.name}
                      </h3>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{saree.fabric}</p>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-border/10">
                    <p className="text-primary font-semibold">{saree.price}</p>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAddToCart(saree);
                      }}
                      className="h-8 w-8 p-0 text-primary hover:bg-primary/10"
                    >
                      <ShoppingCart className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredSarees.length === 0 && (
            <div className="text-center py-20 text-muted-foreground bg-card rounded-xl border border-border/20">
              <Search className="h-12 w-12 mx-auto text-muted-foreground/30 mb-4" />
              <p>No sarees found matching your filters.</p>
              <Button variant="link" onClick={() => {setColorFilter('All'); setFabricFilter('All'); setSearchQuery('');}}>
                Clear Filters
              </Button>
            </div>
          )}

          {paginatedSarees.length < filteredSarees.length && (
            <div className="text-center pt-8">
              <Button 
                onClick={() => setPage(p => p + 1)}
                variant="outline" 
                className="border-primary/30 text-primary hover:bg-primary/10"
              >
                Load More Products
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExplorePage;
