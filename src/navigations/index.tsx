import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { TabIcons } from './components/tabIcon';
import COLOR from '../config/colors';
import styles from './styles';
import HomeScreen from '../screens/homeScreen';
import OrderScreen from '../screens/orderScreen';
import SplashScreen from '../screens/splashScreen';
import LoginScreen from '../screens/loginScreen';
import RegisterScreen from '../screens/registerScreen';
import OrderDetails from '../screens/orderDetails';
import FONTS from '../config/fonts';
import ProductScreen from '../screens/products';
import SettlementScreen from '../screens/settlement';
import ProfileScreen from '../screens/profileScreen';
import ProdDetails from '../screens/products/components/prodDetails';
import UpdateProdDetails from '../screens/products/components/updateProdDetails';
import AddProduct from '../screens/products/components/addProduct';
import SettingScreen from '../screens/settingsScreen';
import SubstituteScreen from '../screens/substituteScreen';
import RefundScreen from '../screens/refundScreen';
import RefundDetail from '../screens/refundScreen/component/detail';
import NotificationScreen from '../screens/notificationScreen';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Platform } from 'react-native';

const Stack = createNativeStackNavigator();
const Tabs = createBottomTabNavigator();

function SellerTabs() {
  const insets = useSafeAreaInsets();
  const bottomInset =
    insets.bottom > 0 ? insets.bottom : Platform.OS === 'ios' ? 20 : 10;

  return (
    <Tabs.Navigator
      initialRouteName="Home"
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          return TabIcons(route, focused, color, size);
        },
        tabBarActiveTintColor: COLOR.orange,
        tabBarInactiveTintColor: COLOR.black,
        tabBarStyle: {
          height: 60 + bottomInset,
          paddingTop: 8,
          paddingBottom: Math.max(bottomInset, 8),
        },
        tabBarLabelStyle: {
          fontFamily: FONTS.SemiBold,
          fontSize: 10,
          marginTop: 4,
        },
        headerTitleAlign: 'left',
      })}
    >
      <Tabs.Screen name="Home" component={HomeScreen} />
      <Tabs.Screen name="Orders" component={OrderScreen} />
      <Tabs.Screen name="Products" component={ProductScreen} />
      {/* <Tabs.Screen name="Settlement" component={SettlementScreen} /> */}
      <Tabs.Screen name="Settings" component={SettingScreen} />
    </Tabs.Navigator>
  );
}

const Navigations = () => {
  return (
    <Stack.Navigator
      initialRouteName="splash"
      screenOptions={{
        headerBackTitle: 'Back',
        headerTitleAlign: 'left',
      }}
    >
      <Stack.Screen
        name="home"
        component={SellerTabs}
        options={{ headerShown: false, navigationBarColor: '#fff' }}
      />
      <Stack.Screen name="Settlement" component={SettlementScreen} />
      <Stack.Screen
        name="splash"
        component={SplashScreen}
        options={{ headerShown: false, navigationBarColor: '#1d1d1b' }}
      />
      <Stack.Screen
        name="login"
        component={LoginScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="register"
        component={RegisterScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="profile"
        component={ProfileScreen}
        options={{
          headerTitleStyle: styles.headerTitleStyle,
          title: 'Profile',
        }}
      />
      <Stack.Screen
        name="orderDetails"
        component={OrderDetails}
        options={{
          headerTitleStyle: styles.headerTitleStyle,
          title: 'Order Details',
        }}
      />
      <Stack.Screen
        name="prodDetails"
        component={ProdDetails}
        options={{
          headerTitleStyle: styles.headerTitleStyle,
          title: 'Product Details',
        }}
      />
      <Stack.Screen
        name="updateProdDetails"
        component={UpdateProdDetails}
        options={{
          headerTitleStyle: styles.headerTitleStyle,
          title: 'Update Details',
        }}
      />
      <Stack.Screen
        name="addProduct"
        component={AddProduct}
        options={{
          headerTitleStyle: styles.headerTitleStyle,
          title: 'Add Product',
        }}
      />
      <Stack.Screen name="Substitute" component={SubstituteScreen} />
      <Stack.Screen name="Refund" component={RefundScreen} />
      <Stack.Screen name="RefundDetails" component={RefundDetail} />
      <Stack.Screen name="NotificationScreen" component={NotificationScreen} />
    </Stack.Navigator>
  );
};

export default Navigations;
