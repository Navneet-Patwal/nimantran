'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { products } from '@/data/products';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  CalendarDays,
  Heart,
  Settings,
  Lock,
  LogOut,
  LayoutDashboard,
  ClipboardList,
  Package,
} from 'lucide-react';

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const { data: userData } = await supabase.auth.getUser();
      if (!userData?.user) {
        router.push('/authentication');
        return;
      }

      setUser(userData.user);

      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .eq('user_id', userData.user.id)
        .order('created_at', { ascending: false });

      if (!error) setOrders(data || []);
      setLoading(false);
    };

    fetchData();
  }, [router]);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center text-gray-600">
        Loading your dashboard...
      </div>
    );
  }

  // Enrich orders with product details
  const enrichedOrders = orders.map((order) => ({
    ...order,
    products: (order.items || []).map((item: any) => {
      const product = products.find((p) => p.id === item.id);
      return { ...product, quantity: item.quantity };
    }),
  }));

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row gap-6 p-6">
      {/* Sidebar */}
      <aside className="md:w-1/4 w-full bg-white rounded-2xl shadow p-6 space-y-6">
        <div className="text-center">
          <img
            src={`https://ui-avatars.com/api/?name=${user.email}`}
            alt="Profile"
            className="w-24 h-24 mx-auto rounded-full border border-green-200 mb-3"
          />
          <h2 className="text-lg font-semibold text-gray-800">
            {user?.email?.split('@')[0]}
          </h2>
          <p className="text-sm text-gray-500">Welcome back 👋</p>
        </div>

        <nav className="space-y-3 text-gray-700">
          <SidebarLink icon={<LayoutDashboard size={18} />} text="Dashboard" onClick={() => router.push("/dashboard")}/>
          <SidebarLink icon={<Package size={18} />} text="My Orders" />
          <SidebarLink icon={<Settings size={18} />} text="Settings" />
          <SidebarLink icon={<Lock size={18} />} text="Security" />
          <SidebarLink
            icon={<LogOut size={18} />}
            text="Logout"
            onClick={() =>{ supabase.auth.signOut();
            router.push('/authentication');
            }
          }
          />
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 space-y-8">
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-3xl font-bold text-header">My Dashboard</h1>
          <div className="flex gap-3 mt-4 sm:mt-0">
            <StatCard icon={<Package />} label="Orders"  />
            <StatCard icon={<CalendarDays/> } label="Booking" />
          </div>
        </header>

        {/* Orders Section */}
        <section className="bg-white rounded-2xl shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-header">Recent Orders</h2>
          </div>

          {orders.length === 0 ? (
            <p className="text-gray-500">No orders yet.</p>
          ) : (
            <div className="space-y-6">
              {enrichedOrders.map((order) => (
                <Card key={order.id} className="p-5 shadow-sm border border-gray-100">
                  <div className="flex justify-between items-center mb-3">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">
                        Order #{order.id}
                      </h3>
                      <p className="text-sm text-gray-500">
                        Placed on {new Date(order.created_at).toLocaleString()}
                      </p>
                    </div>
                    <Badge
                      className={`${
                        order.status === 'paid'
                          ? 'bg-green-500 hover:bg-green-600'
                          : 'bg-red-400'
                      } text-white`}
                    >
                      {order.status.toUpperCase()}
                    </Badge>
                  </div>

                  <div className="divide-y">
                    {order.products.map((p: any, i: number) => (
                      <div key={i} className="flex items-center gap-4 py-3">
                        <img
                          src={p.image}
                          alt={p.name}
                          className="w-16 h-16 rounded-lg object-cover border"
                        />
                        <div className="flex-1">
                          <p className="font-medium text-gray-800">{p.name}</p>
                          <p className="text-sm text-gray-500">
                            Qty: {p.quantity}
                          </p>
                        </div>
                        <p className="text-gray-700 font-semibold">
                          ₹{p.price * p.quantity}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between items-center mt-4 border-t pt-3">
                    <p className="font-semibold text-gray-800">
                      Total: ₹{order.amount}
                    </p>
                    <Button
                      variant="outline"
                      className="text-green-600"
                      onClick={() => router.push(`/orders/${order.id}`)}
                    >
                      <ClipboardList size={18} className="mr-2" />
                      View Details
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

function SidebarLink({
  icon,
  text,
  onClick,
}: {
  icon: any;
  text: string;
  onClick?: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className="flex items-center gap-2 cursor-pointer hover:text-green-600"
    >
      {icon}
      <span>{text}</span>
    </div>
  );
}

function StatCard({ icon, label, value }: any) {
  return (
    <Card className="flex items-center gap-3 border-green-100 shadow-sm px-4 py-3 w-36">
      <div className="text-green-600">{icon}</div>
      <div>
        <p className="text-sm text-center text-header">{label}</p>
        <p className="text-lg text-center text-header font-semibold">{value}</p>
      </div>
    </Card>
  );
}
