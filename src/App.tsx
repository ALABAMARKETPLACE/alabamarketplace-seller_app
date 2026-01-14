import React, { useEffect, useState } from 'react';
import { Provider, useSelector } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { NavigationContainer, useTheme } from '@react-navigation/native';
import { Store, PersistedStore } from './redux/store';
import Navigations from './navigations';
import { StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import messaging from '@react-native-firebase/messaging';
import notifee, { AndroidImportance } from '@notifee/react-native';
import {
  NotificationProvider,
  useNotification,
} from './context/notificationContext';
import NotificationModal from './components/notificationModal';
import { GET } from './utils/apiCalls';
import API from './config/api';
import moment from 'moment';
import DatabaseService from './services/database';
import SyncService from './services/syncService';

// Inner component to use hooks
const AppContent = () => {
  const { colors } = useTheme();
  const { showNotification } = useNotification();
  const [lastOrderId, setLastOrderId] = useState<any>();

  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     checkNewOrders();
  //   }, 15000); // every 15 seconds

  //   return () => clearInterval(interval);
  // }, [lastOrderId]);

  const checkNewOrders = async () => {
    try {
      const latestOrders: any = await GET(API.ORDER_GET_BYSTORE, {
        page: 1,
        take: 1,
      });

      if (
        latestOrders?.data &&
        Array.isArray(latestOrders.data) &&
        latestOrders?.data?.length > 0
      ) {
        const latestOrder = latestOrders?.data[0];
        setLastOrderId(latestOrder?.id);
        if (latestOrder?.id && latestOrder?.id !== lastOrderId) {
          showNotification({
            title: 'New Order',
            body: `Order #${latestOrder?.order_id} has been placed.`,
            data: {
              orderNumber: latestOrder?.order_id,
              date: moment(latestOrder?.createdAt).format('DD/MM/YYYY'),
              customer: latestOrder?.name,
              status: latestOrder?.status,
              amount: latestOrder?.total,
              deliveryCharge: latestOrder?.deliveryCharge,
            },
          });
        } else if (!lastOrderId) {
          setLastOrderId(latestOrder.id);
        }
      }
    } catch (err) {
      console.error('❌ Error checking for new orders', err);
    }
  };

  useEffect(() => {
    // Initialize database and sync service
    const initializeServices = async () => {
      try {
        await DatabaseService.initDatabase();
        // Start auto-sync when network is available
        SyncService.syncOnNetworkAvailable();
        console.log('✅ Database and sync services initialized');
      } catch (error) {
        console.error('❌ Error initializing services:', error);
      }
    };

    initializeServices();

    const unsubscribe = messaging().onMessage(async remoteMessage => {
      createChannel();
      displayMessage(remoteMessage);
      checkNewOrders();
    });

    return unsubscribe;
  }, [showNotification]);

  const createChannel = async () => {
    try {
      await notifee.createChannel({
        id: 'custom-5',
        name: 'Channel with custom sound 5',
        sound: 'tring',
        importance: AndroidImportance.HIGH,
        vibration: true,
      });
    } catch (error) {
      console.log(error);
    }
  };

  const displayMessage = async (remoteMessage: any) => {
    try {
      notifee.displayNotification({
        id: remoteMessage?.messageId,
        title: remoteMessage?.notification?.title,
        body: remoteMessage?.notification?.body,
        android: {
          channelId: 'custom-5',
          importance: AndroidImportance.HIGH,
          sound: remoteMessage?.data?.sound,
        },
      });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Navigations />
      <NotificationModal />
    </>
  );
};

// Wrapper component to provide context
const AppWithNotifications = () => (
  <NotificationProvider>
    <AppContent />
  </NotificationProvider>
);

// Main App component
const App = () => {
  return (
    <Provider store={Store}>
      <PersistGate loading={null} persistor={PersistedStore}>
        <SafeAreaProvider>
          <NavigationContainer>
            <AppWithNotifications />
          </NavigationContainer>
        </SafeAreaProvider>
      </PersistGate>
    </Provider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
