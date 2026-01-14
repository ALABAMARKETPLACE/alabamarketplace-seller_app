import COLOR from '../config/colors';
const OrderStatus = (status: string) => {
  try {
    const colors: any = {};
    switch (status) {
      case 'delivered':
        colors['bg'] = '#c7ffe0';
        colors['color'] = 'green';
        colors['text'] = 'delivered';
        colors['icon'] = 'checklist';
        colors['family'] = 'Octicons';
        break;
      case 'pending':
        colors['bg'] = '#ffe4c2';
        colors['color'] = 'orange';
        colors['text'] = 'pending';
        colors['icon'] = 'timer-outline';
        break;
      case 'packed':
        colors['bg'] = '#dedeff';
        colors['color'] = '#7a7aff';
        colors['text'] = 'packed';
        colors['icon'] = 'package';
        colors['family'] = 'Octicons';
        break;
      case 'cancelled':
        colors['bg'] = '#ffdede';
        colors['color'] = 'red';
        colors['text'] = 'cancelled';
        colors['icon'] = 'arrow-undo-outline';
        colors['family'] = 'Ionicons';
        break;
      case 'rejected':
        colors['bg'] = '#ffbaba';
        colors['color'] = 'red';
        colors['text'] = 'rejected';
        colors['icon'] = 'close-circle-outline';
        colors['family'] = 'Ionicons';
        break;
      case 'failed':
        colors['bg'] = COLOR.grey7;
        colors['color'] = COLOR.black;
        colors['text'] = 'failed';
        colors['icon'] = 'close-circle';
        break;
      case 'shipped':
        colors['bg'] = '#5ca5ff';
        colors['color'] = '#5ca5ff';
        colors['text'] = 'shipped';
        colors['icon'] = 'truck-fast-outline';
        colors['family'] = 'MaterialCommunityIcons';

        break;
      case 'substitution':
        colors['bg'] = '#d9dfff';
        colors['color'] = '#6b82ff';
        colors['text'] = 'substitution';
        colors['icon'] = 'exchange';
        colors['family'] = 'FontAwesome';
        break;
      case 'processing':
        colors['bg'] = '#c4d9ff';
        colors['color'] = COLOR.black;
        colors['text'] = 'processing';
        colors['icon'] = 'workflow';
        colors['family'] = 'Octicons';
        break;
      case 'out_for_delivery':
        colors['bg'] = '#ffed85';
        colors['color'] = COLOR.black;
        colors['text'] = 'out for delivery';
        colors['icon'] = 'truck-delivery-outline';
        colors['family'] = 'MaterialCommunityIcons';
        break;
      default:
        colors['bg'] = COLOR.grey5;
        colors['color'] = COLOR.black;
        colors['text'] = status;
        break;
    }
    return colors;
  } catch (error) {
    console.log(error);
  }
};

export {OrderStatus};
