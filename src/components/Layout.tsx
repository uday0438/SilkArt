import { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { useStore } from "@/store";
import { useNavigate } from "react-router-dom";

export const Layout = ({ children }: { children: ReactNode }) => {
  const { cart } = useStore();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background floral-pattern">
      <div className="w-full px-4 md:px-8 py-8">
        <div className="bg-gradient-overlay rounded-2xl p-4 md:p-8 shadow-elegant border border-border/10 backdrop-blur-sm">
          <Header
            cartItemCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
            onCartClick={() => navigate('/cart')}
          />
          <main className="my-8">
            {children}
          </main>
          <Footer />
        </div>
      </div>
    </div>
  );
};
