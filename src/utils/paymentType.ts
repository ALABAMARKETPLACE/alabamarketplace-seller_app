const PaymentType = (status: string): string => {
  try {
    let paymentType: string;
    switch (status) {
      case 'cash-on-delivery':
        paymentType = `C O D`;
        break;
      case 'pay-on-credit':
        paymentType = 'Credit Card';
        break;
      case 'pay-online':
        paymentType = 'Online Payment';
        break;
      default:
        paymentType = 'N/A';
        break;
    }
    return paymentType;
  } catch (err) {
    console.error(err);
    return 'Error';
  }
};

export {PaymentType};