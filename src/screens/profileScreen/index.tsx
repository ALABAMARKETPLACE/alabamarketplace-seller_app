import React, { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { ScrollView, View } from 'react-native';
import { useSelector } from 'react-redux';
import InputBox from '../../components/inputBox';
import PhoneInputWithCountryCode from '../../components/phoneInputWithCountryCode';
import PrimaryButton from '../../components/primaryButton';
import StackHeader from '../../navigations/stackHeader';
import ImageUploader from './components/imageUploader';
import styles from './styles';
import CountryCode from '../../config/countryCode.json'; // ensure correct path

const ProfileScreen = () => {
  const Auth = useSelector((state: any) => state?.Auth);

  const formattedUserData = () => {
    const userData = Auth?.user?.data || {};
    return {
      first_name: userData.first_name || '',
      last_name: userData.last_name || '',
      email: userData.email || '',
      image: userData.image || '',
      phoneData: {
        code: userData.countrycode || '+91',
        phonenumber: userData.phone || '',
      },
    };
  };

  const {
    control,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: formattedUserData(),
  });

  useEffect(() => {
    reset(formattedUserData());
  }, [Auth]);

  const onSubmit = (data: any) => {
    const payload = {
      first_name: data.first_name,
      last_name: data.last_name,
      email: data.email,
      image: data.image,
      countrycode: data.phoneData?.code,
      phone: data.phoneData?.phonenumber,
    };

    console.log('Final Clean Payload:', payload);
    // Call API with payload
  };

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.ScrollView}
        showsVerticalScrollIndicator={false}>
        
        <StackHeader title="My Account" hideProfile />

        {/* Profile Image */}
        <Controller
          control={control}
          name="image"
          rules={{ required: 'Profile image is required' }}
          render={({ field: { onChange, value }, fieldState: { error } }) => (
            <ImageUploader
              imageSource={value || 'https://via.placeholder.com/40'}
              onImageChange={onChange}
              error={error?.message}
            />
          )}
        />

        {/* First Name */}
        <Controller
          control={control}
          name="first_name"
          rules={{
            required: 'First name is required',
            minLength: {
              value: 2,
              message: 'First name must be at least 2 characters',
            },
          }}
          render={({ field: { onChange, onBlur, value } }) => (
            <InputBox
              label="First Name"
              placeholder="Enter your first name"
              onChangeText={onChange}
              onBlur={onBlur}
              value={value}
              error={errors.first_name?.message}
            />
          )}
        />

        {/* Last Name */}
        <Controller
          control={control}
          name="last_name"
          rules={{
            required: 'Last name is required',
            minLength: {
              value: 2,
              message: 'Last name must be at least 2 characters',
            },
          }}
          render={({ field: { onChange, onBlur, value } }) => (
            <InputBox
              label="Last Name"
              placeholder="Enter your last name"
              onChangeText={onChange}
              onBlur={onBlur}
              value={value}
              error={errors.last_name?.message}
            />
          )}
        />

        {/* Email */}
        <Controller
          control={control}
          name="email"
          rules={{
            required: 'Email is required',
            pattern: {
              value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
              message: 'Invalid email address',
            },
          }}
          render={({ field: { onChange, onBlur, value } }) => (
            <InputBox
              label="Email"
              placeholder="Enter your email"
              onChangeText={onChange}
              onBlur={onBlur}
              value={value}
              error={errors.email?.message}
              keyboardType="email-address"
            />
          )}
        />

        {/* Phone Number */}
        <PhoneInputWithCountryCode
          control={control}
          setValue={setValue}
          name="phoneData"
          rules={{
            validate: (value: any) => {
              if (!value?.code || value.code.trim() === '') {
                return 'Country code is required';
              }

              // Find the country by dial_code
              const country = CountryCode.find((c:any) => c.dial_code === value.code);
              const expectedLength = country?.numLength ? parseInt(country.numLength) : 10;

              if (!value?.phonenumber || value.phonenumber.length !== expectedLength) {
                return `Phone number must be exactly ${expectedLength} digits for ${country?.name || 'this country'}`;
              }

              return true;
            },
          }}
        />

      </ScrollView>

      <View style={styles.buttonContainer}>
        <PrimaryButton title="Update" onPress={handleSubmit(onSubmit)} />
      </View>
    </View>
  );
};

export default ProfileScreen;
