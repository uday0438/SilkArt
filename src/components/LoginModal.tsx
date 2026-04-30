import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User, Shield, ChevronLeft } from "lucide-react";
import { toast } from "sonner";
import { useStore } from "@/store";

interface LoginModalProps {
  children: React.ReactNode;
}

export const LoginModal = ({ children }: LoginModalProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [loginType, setLoginType] = useState<'selection' | 'customer' | 'admin' | 'register'>('selection');
  const { login } = useStore();

  const resetModal = () => {
    setLoginType('selection');
  };

  const handleClose = () => {
    setIsOpen(false);
    setTimeout(resetModal, 200); // Reset after modal closes
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center text-primary">
            {loginType === 'selection' && 'Choose Login Type'}
            {loginType === 'customer' && 'Customer Login'}
            {loginType === 'admin' && 'Admin Login'}
            {loginType === 'register' && 'Create New Account'}
          </DialogTitle>
        </DialogHeader>

        {loginType === 'selection' && (
          <div className="space-y-4">
            <Button
              onClick={() => setLoginType('customer')}
              className="w-full flex items-center gap-3 h-12 bg-primary hover:bg-primary/90"
            >
              <User className="h-5 w-5" />
              Login
            </Button>
            <Button
              onClick={() => setLoginType('register')}
              variant="outline"
              className="w-full flex items-center gap-3 h-12 border-primary text-primary hover:bg-primary/10"
            >
              <User className="h-5 w-5" />
              Create Account
            </Button>
            <Button
              onClick={() => setLoginType('admin')}
              variant="ghost"
              className="w-full flex items-center gap-3 h-12 text-muted-foreground hover:text-foreground"
            >
              <Shield className="h-5 w-5" />
              Admin Login
            </Button>
          </div>
        )}

        {(loginType === 'customer' || loginType === 'admin') && (
          <div className="space-y-4">
            <Button
              onClick={() => setLoginType('selection')}
              variant="ghost"
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground p-0"
            >
              <ChevronLeft className="h-4 w-4" />
              Back
            </Button>

            <form 
              className="space-y-4"
              onSubmit={async (e) => {
                e.preventDefault();
                const form = e.target as HTMLFormElement;
                const email = (form.elements.namedItem('email') as HTMLInputElement).value;
                const password = (form.elements.namedItem('password') as HTMLInputElement).value;

                try {
                  // Connect to the backend
                  const res = await fetch('http://localhost:5000/api/auth/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email, password })
                  });
                  const data = await res.json();
                  if (!res.ok) throw new Error(data.error);
                  
                  // Use zustand store here
                  login(data.user);
                  toast.success(`Welcome back, ${data.user.name}!`);
                  handleClose();
                } catch (err: any) {
                  toast.error(err.message || 'Login failed');
                }
              }}
            >
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  className="border-border/50 focus:border-primary"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="Enter your password"
                  className="border-border/50 focus:border-primary"
                  required
                />
              </div>

              <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                Login as {loginType === 'customer' ? 'Customer' : 'Admin'}
              </Button>
            </form>

            <div className="space-y-2 text-center">
              <Button
                variant="link"
                className="text-primary hover:text-primary/80 p-0"
                onClick={() => toast.info("Password reset link will be sent to your email")}
              >
                Forgot Password?
              </Button>
              <div className="text-sm text-muted-foreground">
                Don't have an account?{" "}
                <Button
                  variant="link"
                  className="text-primary hover:text-primary/80 p-0 h-auto"
                  onClick={() => setLoginType('register')}
                >
                  Create New Account
                </Button>
              </div>
            </div>
          </div>
        )}

        {loginType === 'register' && (
          <div className="space-y-4">
            <Button
              onClick={() => setLoginType('selection')}
              variant="ghost"
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground p-0"
            >
              <ChevronLeft className="h-4 w-4" />
              Back
            </Button>

            <form 
              className="space-y-4"
              onSubmit={async (e) => {
                e.preventDefault();
                const form = e.target as HTMLFormElement;
                const name = (form.elements.namedItem('reg-name') as HTMLInputElement).value;
                const email = (form.elements.namedItem('reg-email') as HTMLInputElement).value;
                const password = (form.elements.namedItem('reg-password') as HTMLInputElement).value;
                const confirmPassword = (form.elements.namedItem('reg-confirm-password') as HTMLInputElement).value;

                if (password !== confirmPassword) {
                  toast.error("Passwords do not match");
                  return;
                }

                try {
                  const res = await fetch('http://localhost:5000/api/auth/register', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ name, email, password })
                  });
                  const data = await res.json();
                  if (!res.ok) throw new Error(data.error);

                  toast.success("Account created successfully! Please login.");
                  setLoginType('customer');
                } catch (err: any) {
                  toast.error(err.message || 'Registration failed');
                }
              }}
            >
              <div className="space-y-2">
                <Label htmlFor="reg-name">Full Name</Label>
                <Input
                  id="reg-name"
                  name="reg-name"
                  type="text"
                  placeholder="Enter your full name"
                  className="border-border/50 focus:border-primary"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="reg-email">Email</Label>
                <Input
                  id="reg-email"
                  name="reg-email"
                  type="email"
                  placeholder="Enter your email"
                  className="border-border/50 focus:border-primary"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="reg-phone">Phone Number</Label>
                <Input
                  id="reg-phone"
                  name="reg-phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  className="border-border/50 focus:border-primary"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="reg-password">Password</Label>
                <Input
                  id="reg-password"
                  name="reg-password"
                  type="password"
                  placeholder="Create a password"
                  className="border-border/50 focus:border-primary"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="reg-confirm-password">Confirm Password</Label>
                <Input
                  id="reg-confirm-password"
                  name="reg-confirm-password"
                  type="password"
                  placeholder="Confirm your password"
                  className="border-border/50 focus:border-primary"
                  required
                />
              </div>

              <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                Create Account
              </Button>
            </form>

            <div className="text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Button
                variant="link"
                className="text-primary hover:text-primary/80 p-0 h-auto"
                onClick={() => setLoginType('customer')}
              >
                Login
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};