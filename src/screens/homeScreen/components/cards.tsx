import {View, Text, TouchableOpacity} from 'react-native';
import styles from '../styles';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {useNavigation} from '@react-navigation/native';

const Cards = (props: any) => {
  const navigation: any = useNavigation();
  const goToDetailScreen = (filter: any) => {
    navigation.navigate('Orders', filter);
  };

  const CardView = (
    text: string,
    filter: string,
    status: any,
    color: string,
    icon: any,
  ) => {
    try {
      return (
        <TouchableOpacity
          style={styles.Cards3}
          onPress={() => goToDetailScreen({filter: filter, text: text})}>
          <View>
            <View style={[styles.rowBox, {justifyContent: 'space-between'}]}>
              <Text style={[styles.text6, {color: color}]}>{status}</Text>
              {icon}
            </View>
            <Text style={[styles.CardTxt, {color: '#000'}]}>{text}</Text>
          </View>
          <View style={styles.CardDivider} />
          <View style={styles.Box2}>
            <Text style={[styles.text7, {color: '#666666'}]}>View All</Text>
            <Ionicons name="chevron-forward-outline" size={20} color={'#333'} />
          </View>
        </TouchableOpacity>
      );
    } catch (err) {
      console.log(err);
    }
  };
  return (
    <>
      <View style={styles.Cards}>
        {CardView(
          'Pending',
          'pending',
          props?.count?.pending,
          '#FFB84D',
          <Ionicons name={'timer-outline'} size={25} color={'#FFB84D'} />,
        )}
        {CardView(
          'Packed',
          'packed',
          props?.count?.packed,
          '#4DA6FF',
          <Ionicons name={'cube-outline'} size={25} color={'#4DA6FF'} />,
        )}
      </View>
      <View style={styles.Cards}>
        {CardView(
          'Delivered',
          'delivered',
          props?.count?.delivered,
          '#66CC66',
          <Ionicons
            name={'checkmark-circle-outline'}
            size={25}
            color={'#66CC66'}
          />,
        )}
        {CardView(
          'Cancelled',
          'cancelled',
          props?.count?.cancelled,
          '#FF6666',
          <Ionicons
            name={'close-circle-outline'}
            size={25}
            color={'#FF6666'}
          />,
        )}
      </View>
    </>
  );
};
export default Cards;
