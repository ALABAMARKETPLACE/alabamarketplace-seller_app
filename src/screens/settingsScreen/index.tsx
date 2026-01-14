import React, { useState } from 'react';
import { FlatList, Image, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import styles from './styles';
import { useDispatch, useSelector } from 'react-redux';
import { CommonActions, useNavigation } from '@react-navigation/native';
import Alerts from '../../components/alert';
import { logout } from '../../redux/slices/userSlice';
import COLOR from '../../config/colors';

// Get version from package.json
const packageJson = require('../../../package.json');
const APP_VERSION = packageJson.version;

const SettingScreen = () => {
  const User = useSelector((item: any) => item?.Auth?.user);
  const navigation: any = useNavigation();
  const [confirm, setConfirm] = useState<any>(null);
  const dispatch: any = useDispatch();

  const logouts = () => {
    setConfirm(false);
    // Add console logs to debug
    console.log('Logging out...');
    dispatch(logout({}));
    console.log('Logout action dispatched');

    // You might want to add a small delay to ensure the Redux state updates
    setTimeout(() => {
      navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{ name: 'login' }],
        }),
      );
      console.log('Navigation reset executed');
    }, 100);
  };
  // Options array for settings with numeric string IDs
  const settingsOptions = [
    // {
    //   id: '1',
    //   name: 'Account',
    //   icon: 'person-outline',
    //   subtitle: 'View your personal details',
    //   action: () => navigation.navigate('profile'),
    // },
    {
      id: '2',
      name: 'Settlements',
      icon: 'document-text-outline',
      subtitle: 'View your settlement history',
      action: () => navigation.navigate('Settlement'),
    },
    {
      id: '3',
      name: 'Notifications',
      icon: 'notifications-outline',
      subtitle: 'View notification preferences',
      action: () => navigation.navigate('NotificationScreen'),
    },
    {
      id: '4',
      name: 'Refunds',
      icon: 'cash-refund',
      MaterialCommunityIcons: true,
      subtitle: 'View your refund activity',
      action: () => navigation.navigate('Refund'),
    },
    //   {
    //     id: '5',
    //     name: 'Rate us',
    //     icon: 'star-outline',
    //     subtitle: 'Write about us in your store',
    //     action: () => console.log('Rate us pressed'),
    //   },
    //   {
    //     id: '6',
    //     name: 'Feedback',
    //     icon: 'chatbox-ellipses-outline',
    //     subtitle: 'Write your opinion for us',
    //     action: () => console.log('Feedback pressed'),
    //   },
    {
      id: '7',
      name: 'Log out',
      icon: 'log-out-outline',
      subtitle: 'Sign out from your account',
      isLogout: true,
      action: () => setConfirm(true),
    },
  ];

  // Render item for FlatList
  const renderItem = ({ item, index }: any) => (
    <TouchableOpacity
      style={[
        styles.optionItem,
        item.isLogout && styles.logoutButton,
        index === settingsOptions.length - 1 && styles.lastOption,
      ]}
      onPress={item.action}
    >
      <View style={styles.iconContainer}>
        {item?.MaterialCommunityIcons ? (
          <MaterialCommunityIcons name={item.icon} size={22} color="#6B7280" />
        ) : (
          <Ionicons name={item.icon} size={20} color="#6B7280" />
        )}
      </View>
      <View style={styles.optionTextContainer}>
        <Text style={styles.optionText}>{item.name}</Text>
        {item.subtitle && (
          <Text style={styles.optionSubtitle}>{item.subtitle}</Text>
        )}
      </View>
      {item.isLogout ? (
        <Ionicons name="log-out" size={20} color="#EF4444" />
      ) : (
        <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
      )}
    </TouchableOpacity>
  );

  // Get current year dynamically
  const currentYear = new Date().getFullYear();

  console.log('----USER-----', JSON.stringify(User));
  return (
    <SafeAreaView edges={['top', 'bottom']} style={styles.container}>
      <FlatList
        ListHeaderComponent={
          <>
            {/* Profile Section */}
            <View style={styles.profileSection}>
              <Image
                source={{ uri: User?.data?.image }}
                style={styles.profileImage}
              />
              <View style={styles.profileInfo}>
                <Text style={styles.username}>{User?.data?.username}</Text>
                <Text style={styles.email}>{User?.data?.email}</Text>
              </View>
              <View
                style={{
                  backgroundColor: User?.data?.mail_verify
                    ? COLOR.red
                    : COLOR.lightGreen,
                  paddingHorizontal: 16,
                  paddingVertical: 6,
                  borderRadius: 6,
                }}
              >
                <Text
                  style={[
                    styles.verifyTxt,
                    {
                      color: User?.data?.mail_verify
                        ? COLOR.white
                        : COLOR.black,
                    },
                  ]}
                >
                  {User?.data?.mail_verify ? 'Not Verified' : 'Verified'}
                </Text>
              </View>
            </View>

            {/* Options Section */}
            <View style={styles.optionsSection} />
          </>
        }
        data={settingsOptions}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        ListFooterComponent={
          <>
            {/* Footer */}
            <Text style={styles.footerText}>
              © {currentYear} Alaba Marketplace - v{APP_VERSION}
            </Text>
          </>
        }
        contentContainerStyle={styles.scrollContent}
      />
      {confirm ? (
        <Alerts
          visible={confirm}
          close={() => setConfirm(false)}
          submit={() => logouts()}
          type={'warning'}
          title={'Logout Now'}
          desc={'Are your sure want to logout ?'}
          button={'Logout'}
        />
      ) : null}
    </SafeAreaView>
  );
};

export default SettingScreen;
