import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import Ionicons from 'react-native-vector-icons/Ionicons';
import COLOR from '../../../config/colors';
import Fonts from '../../../config/fonts';

const SettlementItem = ({ item, onPress }:any) => {
  const IconsFamily = (family:any, name:any) => {
    try {
      if (family === 'Ionicons')
        return <Ionicons name={name} color={COLOR.primary} size={24} />;
      else if (family === 'FontAwesome5')
        return <FontAwesome5 name={name} color={COLOR.primary} size={24} />;
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <TouchableOpacity 
      style={styles.cardContainer} 
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View
        style={styles.gradientBackground}
   
      >
        <View style={styles.contentContainer}>
          {/* Icon Section */}
          <View style={styles.iconContainer}>
            {IconsFamily(item?.family, item?.icon)}
          </View>

          {/* Text Section */}
          <View style={styles.textContainer}>
            <Text style={styles.titleText}>{item?.title}</Text>
            <Text style={styles.amountText}>
              {item?.amount}
              {item?.title === 'Total Orders' ? ' Orders' : ''}
            </Text>
            {item?.subtitle && (
              <Text style={styles.subtitleText}>{item?.subtitle}</Text>
            )}
          </View>

          {/* Status Indicator */}
          <View style={styles.statusContainer}>
            <View style={[
              styles.statusDot,
              { backgroundColor: item?.status === 'positive' ? COLOR.success : COLOR.red }
            ]} />
            <Text style={styles.statusText}>
              {item?.status === 'positive' ? '↑' : '↓'} {item?.trend || '0%'}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    marginVertical: 6,
    borderRadius: 6,
  },
  gradientBackground: {
    borderRadius: 16,
  },
  contentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLOR.white,
    borderRadius: 14,
    paddingVertical: 12,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  titleText: {
    fontFamily: Fonts.SemiBold,
    fontSize: 16,
    color: COLOR.black,
    marginBottom: 2,
  },
  amountText: {
    fontFamily: Fonts.Bold,
    fontSize: 22,
    color: COLOR.black,
  },
  subtitleText: {
    fontFamily: Fonts.Regular,
    fontSize: 12,
    color: COLOR.grey7,
    marginTop: 2,
  },
  statusContainer: {
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginBottom: 4,
  },
  statusText: {
    fontFamily: Fonts.Medium,
    fontSize: 12,
    color: COLOR.grey8,
  },
});

export default SettlementItem;