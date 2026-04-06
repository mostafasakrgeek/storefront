import { Handbag } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/ui/tabs';
import { mockOrders } from '@/features/orders/mockOrders';
import OrderItem from './OrderItem';

type TabValue = 'all' | 'confirmed' | 'cancelled';

const OrdersTabs = () => {
  const confirmedOrders = mockOrders.filter((o) => o.status === 'confirmed');
  const cancelledOrders = mockOrders.filter((o) => o.status === 'cancelled');

  const tabs: { value: TabValue; label: string; count: number }[] = [
    { value: 'all', label: 'All Orders', count: mockOrders.length },
    { value: 'confirmed', label: 'Confirmed', count: confirmedOrders.length },
    { value: 'cancelled', label: 'Canceled', count: cancelledOrders.length },
  ];

  const ordersMap: Record<TabValue, typeof mockOrders> = {
    all: mockOrders,
    confirmed: confirmedOrders,
    cancelled: cancelledOrders,
  };

  return (
    <Tabs defaultValue="all" className="space-y-6">
      {/* Header Card */}
      <div className="border rounded-lg p-3 md:p-6 space-y-4">
        <div className="flex items-center justify-between gap-3 md:gap-6">
          <div className="space-y-1">
            <h4 className="font-bold text-xl md:text-3xl">My Orders</h4>
            <p className="text-muted-foreground font-light text-xs md:text-base">
              View and manage all your orders
            </p>
          </div>
          <div className="border rounded-lg px-2 md:px-4 py-2 flex items-center gap-1.5 text-sm bg-[#F7FAFA]">
            <Handbag size={14} />
            <span>{mockOrders.length} Total Orders</span>
          </div>
        </div>

        {/* Tab Triggers */}
        <TabsList className="bg-transparent gap-3 p-0 h-auto">
          {tabs.map(({ value, label, count }) => (
            <TabsTrigger
              key={value}
              value={value}
              className="rounded! border! p-2! w-28! flex! items-center! justify-center! text-sm!
                          text-primary!
                         data-[state=active]:bg-primary! data-[state=active]:text-white! data-[state=active]:border-primary!
                         data-[state=active]:shadow-none!
                         data-[state=active]:after:!
                         hover:bg-muted! transition-colors!
                         data-[state=active]:after:hidden"
            >
              {label} ({count})
            </TabsTrigger>
          ))}
        </TabsList>
      </div>

      {/* Tab Content */}
      {tabs.map(({ value }) => (
        <TabsContent key={value} value={value} className="space-y-6 mt-0">
          {ordersMap[value].map((order) => (
            <OrderItem key={order.id} order={order} />
          ))}
        </TabsContent>
      ))}
    </Tabs>
  );
};

export default OrdersTabs;
