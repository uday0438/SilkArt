import { create } from 'zustand';

export interface Saree {
  id: string | number;
  name: string;
  price: number;
  image: string;
  material?: string;
  color?: string;
}

export interface CartItem {
  saree: Saree;
  quantity: number;
}

interface AppState {
  cart: CartItem[];
  addToCart: (saree: Saree) => void;
  removeFromCart: (sareeId: string | number) => void;
  updateQuantity: (sareeId: string | number, quantity: number) => void;
  clearCart: () => void;
  
  // Wishlist state
  wishlist: Saree[];
  toggleWishlist: (saree: Saree) => void;

  // Auth state
  isAuthenticated: boolean;
  user: any | null;
  login: (user: any) => void;
  logout: () => void;
}

export const useStore = create<AppState>((set) => ({
  cart: [],
  addToCart: (saree) => set((state) => {
    const existingItem = state.cart.find(item => item.saree.id === saree.id);
    if (existingItem) {
      return {
        cart: state.cart.map(item => 
          item.saree.id === saree.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      };
    }
    return { cart: [...state.cart, { saree, quantity: 1 }] };
  }),
  removeFromCart: (sareeId) => set((state) => ({
    cart: state.cart.filter(item => item.saree.id !== sareeId)
  })),
  updateQuantity: (sareeId, quantity) => set((state) => ({
    cart: state.cart.map(item => 
      item.saree.id === sareeId ? { ...item, quantity: Math.max(1, quantity) } : item
    )
  })),
  clearCart: () => set({ cart: [] }),

  wishlist: [],
  toggleWishlist: (saree) => set((state) => {
    const exists = state.wishlist.some(item => item.id === saree.id);
    if (exists) {
      return { wishlist: state.wishlist.filter(item => item.id !== saree.id) };
    } else {
      return { wishlist: [...state.wishlist, saree] };
    }
  }),

  isAuthenticated: false,
  user: null,
  login: (user) => set({ isAuthenticated: true, user }),
  logout: () => set({ isAuthenticated: false, user: null }),
}));
