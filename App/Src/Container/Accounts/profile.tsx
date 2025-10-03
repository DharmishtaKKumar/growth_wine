/*
 *   File : profile.tsx
 *   Author URI : https://evoqins.com
 *   Description : profile screen
 *   Integrations : nil
 *   Version : v1.1
 */

import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual imports
import { COLORS, Styles } from '../../../Theme';
import { scaleWidth } from '../../../Helper/responsive';
import Icon from '../../../Assets/icon';
import LinearGradient from 'react-native-linear-gradient';
import { ScrollView } from 'react-native';
import { ImageBackground } from 'react-native';
import Images from '../../../Assets/Images';
import { Statusbar } from '../../Component/StatusBar';
import COLOUR from '../../../Theme/colors';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  'update-address': { type: number };
};

type NavigationType = StackNavigationProp<RootStackParamList>;

const Profile: React.FC = () => {
  // useSelector variable
  const PROFILE_DATA = useSelector((state: any) => state.Reducer.USER_DATA);

  useEffect(() => {
    console.log('PROFILE_DATA:::', JSON.stringify(PROFILE_DATA));
  }, [PROFILE_DATA]);

  // useNavigation variable
  const navigation = useNavigation<NavigationType>();
  // Function - handling closing the drawer
  const _goBack = () => {
    navigation.goBack();
  };

  //Function to edit the photo
  const _handlePhotoEdit = () => {
    console.log('photo');
  };

  // Function - handling navigation
  const _handleAddEmail = () => {
    console.log('add email');
  };

  //Function to handle the edit button
  const _handleEditButton = (id: number) => {
    navigation.navigate('update-address', { type: id });
  };

  // Define drawer item props object type
  type ProfileItemProps = {
    title: string;
    data: string;
    edit: boolean;
    email: boolean;
    onEdit: () => void;
  };

  // INLINE- COMPONENT drawer
  const ProfileDetails = (props: ProfileItemProps) => {
    return (
      <View>
        <View
          style={[
            Styles.row,
            Styles.spaceBetween,
            Styles.marginVertical16,
            Styles.marginHorizontal16,
          ]}
        >
          <View>
            <Text
              style={[
                Styles.fontSize12,
                Styles.lineHeight16,
                Styles.poppinsRegular,
                Styles.colorGraniteGray,
              ]}
            >
              {props.title}
            </Text>

            <View style={[Styles.paddingTop8]}>
              <Text
                style={[
                  Styles.fontSize12,
                  Styles.lineHeight16,
                  Styles.poppinsRegular,
                  Styles.colorBlack,
                  Styles.Width250,
                ]}
              >
                {props.data}
              </Text>
            </View>
          </View>

          {props.email == true && (
            <TouchableOpacity
              activeOpacity={0.8}
              style={[
                Styles.Height26,
                Styles.paddingHorizontal12,
                Styles.borderRadius82,
                Styles.backgroundColorLavender,
                Styles.alignSelfCenter,
              ]}
              onPress={() => _handleAddEmail()}
            >
              <Text
                style={[
                  Styles.fontSize12,
                  Styles.paddingTop6,
                  Styles.lineHeight14,
                  Styles.colorWhite,
                  Styles.poppinsMedium,
                  Styles.textAlignCenter,
                ]}
              >
                Add email
              </Text>
            </TouchableOpacity>
          )}

          {props.edit == true && (
            <TouchableOpacity
              activeOpacity={0.8}
              style={[Styles.alignSelfCenter]}
              onPress={() => props.onEdit(props.title)}
            >
              <Icon name={'pencil'} size={scaleWidth(16)} color={COLOUR.LAVENDER} />
            </TouchableOpacity>
          )}
        </View>
        <View style={[Styles.Height1, Styles.Width360, Styles.backgroundAmercianSilver]} />
      </View>
    );
  };

  return (
    <SafeAreaView style={[Styles.flexGrowOne, { backgroundColor: '#0F0F0F' }]} edges={['top']}>
      <ScrollView
        keyboardShouldPersistTaps={'always'}
        bounces={false}
        style={[Styles.backgroundColorWhite, Styles.flexOne]}
        overScrollMode="never"
        showsVerticalScrollIndicator={false}
      >
        <LinearGradient
          colors={['#0F0F0F', '#251641', '#572FA4']}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
          style={[
            Styles.flexOne,
            Styles.borderBottomRightRadius16,
            Styles.borderBottomLeftRadius16,
          ]}
        >
          <ImageBackground
            source={Images.screen_background}
            style={[
              Styles.flexOne,
              Styles.borderBottomRightRadius16,
              Styles.borderBottomLeftRadius16,
              { overflow: 'hidden' },
            ]}
          >
            {/* status bar */}
            <Statusbar type={2} />

            {/* navigation bar */}
            <View
              style={[
                Styles.rowCenter,
                Styles.paddingBottom16,
                Styles.paddingTop12,
                Styles.paddingHorizontal16,
              ]}
            >
              <View style={[Styles.marginRight16]}>
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={_goBack}
                  hitSlop={{ top: 10, left: 10, right: 10, bottom: 10 }}
                  style={[]}
                >
                  <Icon name={'back-arrow'} size={scaleWidth(20)} color={COLORS.WHITE} />
                </TouchableOpacity>
              </View>

              <Text
                style={[
                  Styles.poppinsMedium,
                  Styles.fontSize16,
                  Styles.lineHeight24,
                  Styles.colorWhite,
                ]}
                numberOfLines={1}
              >
                Account details
              </Text>
            </View>
            <View
              style={[
                Styles.paddingTop32,
                Styles.row,
                Styles.justifyCenter,
                Styles.paddingHorizontal16,
              ]}
            >
              <View
                style={[
                  Styles.center,
                  Styles.HeightWidth56,
                  Styles.backgroundColorMagicMint,
                  Styles.borderRadius48,
                  Styles.marginRight24,
                ]}
              >
                <Text
                  style={[
                    Styles.fontSize32,
                    Styles.lineHeight30,
                    Styles.poppinsBold,
                    Styles.colorLightBlack,
                    Styles.textAlignCenter,
                  ]}
                >
                  {PROFILE_DATA?.short_name}
                </Text>
              </View>
            </View>
            <TouchableOpacity
              activeOpacity={0.8}
              style={[
                Styles.borderWidth1,
                Styles.marginBottom24,
                Styles.borderColorLavender,
                Styles.HeightWidth22,
                Styles.borderRadius56,
                Styles.alignSelfCenter,
                Styles.marginLeft10,
                Styles.backgroundColorWhite,
                Styles.marginTopMinus16,
                Styles.justifyCenter,
              ]}
              onPress={() => _handlePhotoEdit()}
            >
              <Icon
                name={'pencil'}
                size={scaleWidth(10)}
                color={COLOUR.LAVENDER}
                style={[Styles.alignSelfCenter, Styles.paddingTop2]}
              />
            </TouchableOpacity>
            {/* </View> */}
          </ImageBackground>
        </LinearGradient>

        <View style={[Styles.marginBottom24]}>
          <ProfileDetails title={'Full name'} data={PROFILE_DATA?.name} />
          <ProfileDetails title={'Date of birth'} data={'12-05-1999'} />
          <ProfileDetails title={'Mobile number'} data={PROFILE_DATA?.phone?.phone_number} />
          <ProfileDetails title={'Email'} data={PROFILE_DATA?.email} email={true} />
          <ProfileDetails title={'PAN'} data={'XXXXXX545A'} />
          <ProfileDetails title={'Gender'} data={'Male'} />
          <ProfileDetails
            title={'Permanent address'}
            data={'123, Maple Residency, Sector 5, HSR Layout, Bangalore, Karnataka –560102,India'}
            edit={true}
            onEdit={() => _handleEditButton(1)}
          />
          <ProfileDetails
            title={'Communication address'}
            data={'123, Maple Residency, Sector 5, HSR Layout, Bangalore, Karnataka –560102,India'}
            edit={true}
            onEdit={() => _handleEditButton(2)}
          />
          <ProfileDetails title={'Marital status'} data={'Married'} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Profile;
