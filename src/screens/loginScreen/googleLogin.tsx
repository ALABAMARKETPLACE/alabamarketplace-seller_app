import React, {useState} from 'react';
import {useDispatch} from 'react-redux';
import {TouchableOpacity, Image, ActivityIndicator} from 'react-native';
import {useNavigation, CommonActions} from '@react-navigation/native';
// import auth from '@react-native-firebase/auth';
// import {GoogleSignin} from '@react-native-google-signin/google-signin';

import styles from './styles';
import COLOR from '../../config/colors';

import {POST} from '../../utils/apiCalls';
import API from '../../config/api';
import {login} from '../../redux/slices/userSlice';

const GoogleLogin = () => {
  const dispatch = useDispatch();
  const navigation: any = useNavigation();
  const [isLoading, setIsLoading] = useState(false);

  // GoogleSignin.configure({webClientId: API.GGL_CLIENT_ID});

  const googlelogin = async () => {
    try {
      // setIsLoading(true);
      // await GoogleSignin.hasPlayServices({showPlayServicesUpdateDialog: true});
      // const {idToken} = await GoogleSignin.signIn();
      // const googleCredential = auth.GoogleAuthProvider.credential(idToken);
      // const user: any = await auth().signInWithCredential(googleCredential);
      // const token = await user.user.getIdToken();
      // const obj = {idToken: token};
      // const url = API.LOGIN_GMAIL;
      // const loginRes: any = await POST(url, obj);
      // if (loginRes.status) {
      //   dispatch(login(loginRes));
      //   navigation.dispatch(
      //     CommonActions.reset({
      //       index: 0,
      //       routes: [{name: 'home'}],
      //     }),
      //   );
      // } else {
      //   console.log('user not found');
      // }
      // setIsLoading(false);
    } catch (err) {
      setIsLoading(false);
      console.log('err', err);
    }
  };

  return (
    <TouchableOpacity style={styles.footerBtn} onPress={() => googlelogin()}>
      {isLoading ? (
        <ActivityIndicator size={'large'} color={'#E74C3C'} />
      ) : (
        <Image
          source={require('../../assets/images/google.webp')}
          style={{width: 25, height: 25}}
        />
      )}
    </TouchableOpacity>
  );
};

export default GoogleLogin;
