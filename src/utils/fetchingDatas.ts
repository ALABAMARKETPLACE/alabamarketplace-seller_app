import {useEffect} from 'react';
import API from '../config/api';
import {GET} from './apiCalls';
import {useDispatch} from 'react-redux';
import {storeSettings} from '../redux/slices/settingsSlice';

export const useGetSettings = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    const fetchSettings = async () => {
      const url = API.SETTINGS;
      try {
        const settings: any = await GET(url, null);
        if (settings.status) {
          dispatch(storeSettings(settings.data));
        }
      } catch (err) {}
    };
    fetchSettings();
  }, [dispatch]);
};