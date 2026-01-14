import { useNavigation } from '@react-navigation/native';
import { useEffect } from 'react';
import {
    Platform,
    StatusBar,
    Text,
    View
} from 'react-native';
import { shallowEqual, useSelector } from 'react-redux';
import COLOR from '../config/colors';
import Fonts from '../config/fonts';
  
  const StackHeader = (props: any) => {
    const navigation: any = useNavigation();
    const Auth = useSelector((state: any) => state?.Auth, shallowEqual);
  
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
            <Text
              style={{
                fontFamily: Fonts.SemiBold,
                fontSize: 20,
                color: COLOR.black,
              }}>
              {props?.title || 'Title'}
            </Text>
        ),
        headerRight: () => (
          <View style={{ flexDirection: 'row', alignItems: 'center', marginRight: 10 }}>
            {props?.view || null}
          </View>
        ),
        headerTitleStyle: {
          fontFamily: Fonts.SemiBold,
          fontSize: 23,
        },
        // headerBackVisible: false, 
      });
      
    }, [Auth, props?.title, props?.view]);
  
    return <StatusBar backgroundColor={'#fff'} barStyle={'dark-content'} />;
  };
  
  export default StackHeader;