import {PermissionsAndroid, Platform} from 'react-native';
export const checkStorageAllPermissions = async () => {
  try {
    if (Platform.OS === 'ios') {
      return true;
    } else {
      await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.CAMERA);
      await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
      );
      await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
      );
      await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES,
      );
      await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES,
      );
      let camera = await PermissionsAndroid.check('android.permission.CAMERA');
      let external = await PermissionsAndroid.check(
        'android.permission.READ_EXTERNAL_STORAGE',
      );
      let write = await PermissionsAndroid.check(
        'android.permission.WRITE_EXTERNAL_STORAGE',
      );
      let media = await PermissionsAndroid.check(
        'android.permission.READ_MEDIA_IMAGES',
      );
      console.log('camera', camera);
      console.log('external', external);
      console.log('write', write);
      console.log('media', media);
      return true;
    }
  } catch (error) {
    console.log('error ===>', error);
    return false;
  }
};
