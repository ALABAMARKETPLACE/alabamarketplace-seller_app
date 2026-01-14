import {
  Image,
  StatusBar,
  Text,
  View,
  TouchableOpacity,
  Platform,
} from 'react-native';
import Fonts from '../config/fonts';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import styles from './styles';
import { useSelector, shallowEqual } from 'react-redux';
import COLOR from '../config/colors';

const TabHeader = (props: any) => {
  const navigation: any = useNavigation();
  const Auth = useSelector((state: any) => state?.Auth, shallowEqual);

  const username = Auth?.user?.data?.username || 'Guest';
  const defaultImage = 'https://via.placeholder.com/40';
  const profileImage = Auth?.user?.data?.image || defaultImage;

  const [imageUri, setImageUri] = useState(profileImage);

  const goToNotifications = () => {
    if (!Auth?.user?.data) {
      navigation.navigate('login');
      return;
    }
    navigation.navigate('NotificationScreen');
  };

  useEffect(() => {
    navigation.setOptions({
      headerStyle: {
        height: Platform.OS === 'ios' ? 120 : 65,
        backgroundColor: '#fff',
        shadowOpacity: 0,
        elevation: 0,
        borderBottomWidth: 0,
      },
      headerTitle: () => (
        <View
          style={{ flexDirection: 'row', alignItems: 'center', marginTop: 25 }}
        >
          {props?.title === 'Home' && (
            <Image
              source={{ uri: imageUri }}
              style={{
                width: 45,
                height: 45,
                borderRadius: 99,
                marginRight: 10,
                backgroundColor: COLOR.grey4,
              }}
              onError={() => setImageUri(defaultImage)}
            />
          )}

          {props?.title === 'Home' ? (
            <View>
              <Text
                style={styles.TabHeadertxt1}
                numberOfLines={1}
                ellipsizeMode="tail"
              >
                Hello,
              </Text>
              <Text
                style={[
                  styles.TabHeadertxt,
                  { fontSize: 18, color: COLOR.grey9 },
                ]}
                numberOfLines={1}
                ellipsizeMode="tail"
              >
                {username}
              </Text>
            </View>
          ) : props?.title ? (
            <Text
              style={styles.TabHeadertxt}
              numberOfLines={1}
              ellipsizeMode="tail"
            >
              {props?.title}
            </Text>
          ) : props?.titleBox ? (
            props?.titleBox
          ) : null}
        </View>
      ),

      headerTitleStyle: {
        fontFamily: Fonts.SemiBold,
        fontSize: 23,
      },
      headerRight: () => (
        <View
          style={{ flexDirection: 'row', alignItems: 'center', marginTop: 25 }}
        >
          <TouchableOpacity
            onPress={goToNotifications}
            style={[styles.bellBox, { marginRight: 16 }]}
          >
            <Ionicons
              name="notifications-outline"
              size={20}
              color={COLOR.primary}
            />
          </TouchableOpacity>
          {props?.syncButton && (
            <TouchableOpacity
              onPress={props?.SyncData}
              style={[styles.bellBox, { marginRight: 10 }]}
            >
              <Ionicons
                name="refresh-outline"
                size={20}
                color={COLOR.primary}
              />
            </TouchableOpacity>
          )}
        </View>
      ),
    });
  }, [Auth, username, imageUri]);

  return <StatusBar backgroundColor={'#fff'} barStyle={'dark-content'} />;
};

export default TabHeader;
