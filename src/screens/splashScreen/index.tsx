import styles from './styles';
import {useEffect, useState} from 'react';
import {useSelector} from 'react-redux';
import {CommonActions} from '@react-navigation/native';
import {StatusBar, Text, View} from 'react-native';
import {REQUEST_NOTIFICATION} from '../../utils/permissions';
import {useGetSettings} from '../../utils/fetchingDatas';
import API from '../../config/api';
import COLOR from '../../config/colors';
import AlabaLogo from '../../components/logo/AlabaLogo';

const SplashScreen = (props: any) => {
  const Auth = useSelector((state: any) => state.Auth);

  useEffect(() => {
    checkAuth();
    REQUEST_NOTIFICATION();
  }, []);

  useGetSettings();

  const checkAuth = async () => {
    let notiPermission = await REQUEST_NOTIFICATION();
    let screen = await checkScreen();
    setTimeout(() => {
      props.navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{name: screen}],
        }),
      );
    }, 2000);
  };

  const checkScreen = async () => {
    if (Auth?.auth) {
      return 'home';
    } else {
      return 'login';
    }
  };
  
  return (
    <View style={styles.container}>
      <StatusBar
        barStyle={'light-content'}
        translucent={true}
        backgroundColor={COLOR.orange}
      />
      <AlabaLogo size={140} />
      <View style={styles.spacer} />
      <View style={styles.textContainer}>
        <Text style={styles.appName}>{API.NAME}</Text>
        <Text style={styles.appSubtitle}>Seller App</Text>
      </View>
    </View>
  );
};

export default SplashScreen;
