import { useEffect } from "react";
import { useStore } from "@/store";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Package, Users, DollarSign, Activity, Plus } from "lucide-react";
import { toast } from "sonner";

export const AdminPage = () => {
  const { isAuthenticated, user } = useStore();
  const navigate = useNavigate();

  useEffect(() => {
    // If not authenticated or not admin, redirect. 
    // For demo purposes, we will assume user.email === 'admin@silkart.com' is admin.
    if (!isAuthenticated) {
      toast.error("Unauthorized access. Please login as admin.");
      navigate("/");
    } else if (user?.email !== 'admin@silkart.com') {
      toast.error("You do not have admin privileges.");
      navigate("/");
    }
  }, [isAuthenticated, user, navigate]);

  if (!isAuthenticated || user?.email !== 'admin@silkart.com') return null;

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
          <p className="text-muted-foreground mt-1">Welcome back, Admin. Here's your store overview.</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90 flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Add New Product
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-border/20 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">₹2,45,600</div>
            <p className="text-xs text-green-500 mt-1">+14.5% from last month</p>
          </CardContent>
        </Card>
        <Card className="border-border/20 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active Orders</CardTitle>
            <Package className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">34</div>
            <p className="text-xs text-muted-foreground mt-1">12 pending shipment</p>
          </CardContent>
        </Card>
        <Card className="border-border/20 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Customers</CardTitle>
            <Users className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">1,245</div>
            <p className="text-xs text-green-500 mt-1">+48 new this week</p>
          </CardContent>
        </Card>
        <Card className="border-border/20 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Store Traffic</CardTitle>
            <Activity className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">8,234</div>
            <p className="text-xs text-muted-foreground mt-1">visits in the last 7 days</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 border-border/20 shadow-sm">
          <CardHeader>
            <CardTitle className="text-foreground">Recent Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-muted-foreground uppercase bg-muted/20 border-b border-border/50">
                  <tr>
                    <th className="px-4 py-3">Order ID</th>
                    <th className="px-4 py-3">Customer</th>
                    <th className="px-4 py-3">Date</th>
                    <th className="px-4 py-3">Amount</th>
                    <th className="px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { id: "#ORD-8921", customer: "Priya Sharma", date: "Today, 10:45 AM", amount: "₹24,500", status: "Processing" },
                    { id: "#ORD-8920", customer: "Rahul Verma", date: "Yesterday, 04:30 PM", amount: "₹12,400", status: "Shipped" },
                    { id: "#ORD-8919", customer: "Anjali Gupta", date: "Yesterday, 02:15 PM", amount: "₹34,800", status: "Delivered" },
                    { id: "#ORD-8918", customer: "Vikram Singh", date: "28 Apr 2026", amount: "₹8,999", status: "Delivered" },
                    { id: "#ORD-8917", customer: "Neha Reddy", date: "27 Apr 2026", amount: "₹45,000", status: "Pending" },
                  ].map((order, i) => (
                    <tr key={i} className="border-b border-border/20 hover:bg-muted/10">
                      <td className="px-4 py-3 font-medium text-foreground">{order.id}</td>
                      <td className="px-4 py-3">{order.customer}</td>
                      <td className="px-4 py-3 text-muted-foreground">{order.date}</td>
                      <td className="px-4 py-3 font-medium text-primary">{order.amount}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          order.status === 'Delivered' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                          order.status === 'Processing' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                          order.status === 'Shipped' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400' :
                          'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 flex justify-end">
              <Button variant="outline" className="text-primary hover:bg-primary/10 border-primary/30">View All Orders</Button>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/20 shadow-sm">
          <CardHeader>
            <CardTitle className="text-foreground">Low Stock Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: "Burgundy Silk Saree", stock: 2, threshold: 5 },
                { name: "Kanjeevaram Bridal Red", stock: 1, threshold: 3 },
                { name: "Emerald Green Banarasi", stock: 0, threshold: 4 },
                { name: "Royal Blue Traditional", stock: 3, threshold: 5 },
              ].map((item, i) => (
                <div key={i} className="flex justify-between items-center p-3 border border-border/50 rounded-lg">
                  <div className="space-y-1">
                    <p className="font-medium text-sm text-foreground">{item.name}</p>
                    <p className="text-xs text-muted-foreground">Threshold: {item.threshold}</p>
                  </div>
                  <div className={`px-2 py-1 rounded text-xs font-bold ${
                    item.stock === 0 ? 'bg-destructive/20 text-destructive' : 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
                  }`}>
                    {item.stock} Left
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <Button className="w-full bg-primary/10 text-primary hover:bg-primary/20">Manage Inventory</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminPage;
