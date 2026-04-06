import AppBreadcrumb from '@/shared/ui/AppBreadcrumb';
import OrdersTabs from './OrdersTabs';
const Orders = () => {
  return (
    <div className="w-full px-4 md:px-8 py-2 space-y-6 pb-12">
      <AppBreadcrumb items={[{ title: 'My Orders' }]} />
      <OrdersTabs />
    </div>
  );
};

export default Orders;
