'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { products } from '@/data/products';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardHeader, CardContent } from '@/components/ui/card';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Truck,
  Download,
  Package,
  IndianRupee,
} from 'lucide-react';

export default function OrderDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      const { data: userData } = await supabase.auth.getUser();
      if (!userData?.user) {
        router.push('/authentication');
        return;
      }

      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .eq('id', id)
        .eq('user_id', userData.user.id)
        .single();

      if (!error && data) setOrder(data);
      setLoading(false);
    };

    fetchOrder();
  }, [id, router]);

  if (loading)
    return (
      <div className="flex h-screen items-center justify-center text-gray-500 text-lg">
        Loading order details...
      </div>
    );

  if (!order)
    return (
      <div className="flex h-screen flex-col items-center justify-center text-gray-600">
        <p>Order not found.</p>
        <Button variant="link" onClick={() => router.push('/dashboard')}>
          Go Back
        </Button>
      </div>
    );

  const statusColor =
    order.status === 'paid'
      ? 'bg-green-500'
      : order.status === 'cancelled'
      ? 'bg-gray-400'
      : 'bg-red-400';

  const detailedItems =
    order.items?.map((item: any) => {
      const product = products.find((p) => p.id === item.id);
      return {
        ...item,
        ...product,
      };
    }) || [];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center  justify-between">
          <Button
            variant="ghost"
            className="flex items-center gap-2 text-gray-600 hover:text-green-600"
            onClick={() => router.back()}
          >
            <ArrowLeft size={18} />
            Back
          </Button>
          <h1 className="text-3xl font-bold text-header">Order Details</h1>
        </div>

        {/* Order Summary */}
        <Card className="shadow-lg py-4 border border-green-100 bg-white/80 backdrop-blur-sm">
          <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-header flex items-center gap-2">
                <Package className="text-green-600" size={20} />
                Order #{order.id}
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Placed on{' '}
                <span className="font-medium">
                  {new Date(order.created_at).toLocaleString()}
                </span>
              </p>
            </div>
            <Badge
              className={`${statusColor} text-white px-3 py-1 text-sm font-medium`}
            >
              {order.status.toUpperCase()}
            </Badge>
          </CardHeader>

          <CardContent className="grid sm:grid-cols-3 gap-6 text-gray-700 text-sm">
            <div>
              <p className="font-semibold text-gray-600 mb-1">Payment ID</p>
              <p className="text-gray-800">{order.payment_id}</p>
            </div>
            <div>
              <p className="font-semibold text-gray-600 mb-1">Total Amount</p>
              <p className="flex items-center gap-1 font-medium text-gray-800">
                <IndianRupee size={14} /> {order.amount}
              </p>
            </div>
                <div>
  <strong>Address:</strong>{" "}
  {order.address?.fullName}, {order.address?.phone},{" "}
  {order.address?.address}, {order.address?.city},{" "}
  {order.address?.state} - {order.address?.pincode}
</div>
          </CardContent>
        </Card>

        {/* Items */}
        <Card className="shadow-lg border py-4 border-green-100 bg-white/90 backdrop-blur-sm">
          <CardHeader>
            <h3 className="text-lg font-semibold text-gray-800">
              Ordered Items
            </h3>
          </CardHeader>
          <CardContent>
            {detailedItems.length === 0 ? (
              <p className="text-gray-500">No products found in this order.</p>
            ) : (
              <div className="divide-y divide-gray-100">
                {detailedItems.map((item: any) => (
                  <div
                    key={item.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between py-4"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-20 rounded-xl object-cover shadow-sm border"
                      />
                      <div>
                        <p className="font-semibold text-gray-800">
                          {item.name}
                        </p>
                        <p className="text-sm text-gray-500">
                          ₹{item.price} × {item.quantity || 1}
                        </p>
                      </div>
                    </div>
                    <p className="font-semibold text-gray-700 mt-3 sm:mt-0">
                      ₹{(item.price * (item.quantity || 1)).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Timeline */}
        <Card className="shadow-lg py-4 border border-green-100 bg-white/90 backdrop-blur-sm">
          <CardHeader>
            <h3 className="text-lg font-semibold text-gray-800">
              Order Progress
            </h3>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row justify-between gap-6 sm:gap-4">
              <TimelineItem icon={<CheckCircle2 />} text="Order Placed" done />
              <TimelineItem icon={<CheckCircle2 />} text="Payment Confirmed" done />
              <TimelineItem icon={<Clock />} text="Preparing for Dispatch" />
              <TimelineItem icon={<Truck />} text="Out for Delivery" />
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex justify-end gap-4">
          <Button
            variant="outline"
            onClick={() => router.push('/dashboard')}
            className="rounded-xl border-green-400 text-green-700 hover:bg-green-50"
          >
            Back to Dashboard
          </Button>
          <Button
             onClick={() => window.open(`/api/generate-invoice?id=${order.id}`, '_blank')}
            className="rounded-xl bg-green-600 hover:bg-green-700 text-white flex items-center gap-2"
          >
            <Download size={18} />
            Download Invoice
          </Button>
        </div>
      </div>
    </div>
  );
}

function TimelineItem({
  icon,
  text,
  done,
}: {
  icon: any;
  text: string;
  done?: boolean;
}) {
  return (
    <div className="flex flex-col items-center text-center">
      <div
        className={`p-3 rounded-full mb-2 ${
          done
            ? 'bg-green-100 text-green-600'
            : 'bg-gray-100 text-gray-400'
        }`}
      >
        {icon}
      </div>
      <span
        className={`text-sm ${
          done ? 'text-green-700 font-medium' : 'text-gray-500'
        }`}
      >
        {text}
      </span>
    </div>
  );
}
