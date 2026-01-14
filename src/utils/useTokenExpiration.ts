import {useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import API from '../config/api';
import {login, update} from '../redux/slices/userSlice';
import {POST, GET} from './apiCalls';
import {jwtDecode} from 'jwt-decode';

const delay = 10000; //before this time the token will refreshed.

export const useTokenExpiration = () => {  
  const dispatch = useDispatch();
  const accessToken = useSelector((state: any) => state?.Auth?.user?.token);
  const refresh = useSelector((state: any) => state?.Auth?.user?.refreshToken);
  useEffect(() => {
    if (!accessToken) return;
    try {
      const decoded: any = jwtDecode(accessToken);
      let currentDate = new Date();
      if (decoded.exp && decoded.exp * 1000 < currentDate.getTime() - delay) {
        if (!refresh) {
          handleTokenExpiration();
        } else {
          createRefreshToken();
        }
      } else {
        fetchUser();
        const timer = setTimeout(() => {
          createRefreshToken();
        }, decoded.exp * 1000 - Date.now() - delay);

        return () => clearTimeout(timer);
      }
    } catch (err) {
      console.log(err);
    }
  }, [accessToken]);

  const createRefreshToken = async () => {
    const url = API.USER_REFRESH_TOKEN;
    try {
      const response: any = await POST(url, {refreshToken: refresh});
      if (response?.status) {
        dispatch(login(response));
      } else {
        handleTokenExpiration();
      }
    } catch (err) {
      handleTokenExpiration();
    } finally {
    }
  };

  const fetchUser = async () => {
    const url = API.REFRESH_ACCOUNT;
    try {
      const user: any = await GET(url, null);
      if (user?.status && user?.data?.status == true) {
        dispatch(update(user?.data));
      } else {
        console.log('lout');
        return;
      }
    } catch (err) {}
  };

  const handleTokenExpiration = () => {
    console.log('Your Session Has been Expired Please Login Again..');
  };
};
