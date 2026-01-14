const Card1 = (order: any) => {
  const Card1 = [
    {
      title: 'TOTAL ORDERS',
      amount: order?.totalOrders,
      icon: 'truck',
      family: 'FontAwesome5',
    },
    {
      title: 'PENDING ORDERS',
      amount: order?.pendingOrders,
      icon: 'luggage-cart',
      family: 'FontAwesome5',
    },
    {
      title: 'CANCELLED ORDERS',
      amount: order?.cancelledOrders,
      icon: 'arrow-undo-outline',
      family: 'Ionicons',
    },
    {
      title: 'DELIVERED ORDERS',
      amount: `${order?.deliveredOrders ?? 0}`,
      icon: 'hands-helping',
      family: 'FontAwesome5',
    },
    {
      title: 'SHIPPED ORDERS',
      amount: `${order?.shippedOrders ?? 0}`,
      icon: 'boxes',
      family: 'FontAwesome5',
    },
    {
      title: 'OUT FOR DELIVERY',
      amount: `${order?.out_for_deliveryOrders ?? 0}`,
      icon: 'hand-rock',
      family: 'FontAwesome5',
    },
    {
      title: 'PACKED ORDERS',
      amount: `${order?.packedOrders ?? 0}`,
      icon: 'tasks',
      family: 'FontAwesome5',
    },
    {
      title: 'REJECTED ORDERS',
      amount: `${order?.rejectedOrders ?? 0}`,
      icon: 'close-circle',
      family: 'Ionicons',
    },
    {
      title: 'PROCESSING ORDERS',
      amount: `${order?.processingOrders ?? 0}`,
      icon: 'attach',
      family: 'Ionicons',
    },
    {
      title: 'FAILED ORDERS',
      amount: `${order?.failedOrders ?? 0}`,
      icon: 'alert-outline',
      family: 'Ionicons',
    },
  ];
  return Card1;
};

const Card2 = (order: any) => {
  const Card2 = [
    {
      title: 'AMOUNT TO SETTLE',
      amount: order.amountToSettle,
      icon: 'attach',
      family: 'Ionicons',
    },
    {
      title: 'TOTAL ORDERPRICE',
      amount: order?.totalOrderPrice,
      icon: 'attach',
      family: 'Ionicons',
    },
    {
      title: 'SETTLED AMOUNT',
      amount: order?.totalSettledPrice,
      icon: 'attach',
      family: 'Ionicons',
    },
    {
      title: 'SETTLEMENT PENDING',
      amount: `${order?.settlementPending ?? 0}`,
      icon: 'attach',
      family: 'Ionicons',
    },
  ];
  return Card2;
};

const Card3 = (order: any) => {
  const Card3 = [
    {
      title: 'Amount',
      amount: order?.totalOrders ?? 0,
      icon: 'attach',
      family: 'Ionicons',
    },
    {
      title: 'Balance',
      amount: order?.pendingOrders ?? 0,
      icon: 'attach',
      family: 'Ionicons',
    },
    {
      title: 'Total Settled',
      amount: order?.cancelledOrders ?? 0,
      icon: 'attach',
      family: 'Ionicons',
    },
    {
      title: 'Payment Type',
      amount: `${order?.deliveredOrders ?? 0}`,
      icon: 'attach',
      family: 'Ionicons',
    },
    {
      title: 'Payment Status',
      amount: `${order?.shippedOrders ?? 0}`,
      icon: 'attach',
      family: 'Ionicons',
    },
    {
      title: 'Settlement Date',
      amount: `${order?.out_for_deliveryOrders ?? 0}`,
      icon: 'attach',
      family: 'Ionicons',
    },
  ];
  return Card3;
};

export default Card3;

export {Card1, Card2, Card3};
