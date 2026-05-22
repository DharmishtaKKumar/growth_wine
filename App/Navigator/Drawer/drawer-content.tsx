/*
 *   File : drawer-content.tsx
 *   Author URI : https://evoqins.com
 *   Description : custom drawer screen
 *   Integrations :nil
 *   Version : v1.1
 */

import React, { useContext, useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, Image, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual imports
import { COLORS, Styles } from '../../Theme';
import { scaleWidth } from '../../Helper/responsive';
import Icon from '../../Assets/icon';
import LinearGradient from 'react-native-linear-gradient';
import { ScrollView } from 'react-native';
import { ImageBackground } from 'react-native';
import Images from '../../Assets/Images';
import { useSelector } from 'react-redux';
import { AuthContext } from '../router';
import { useIsFocused } from '@react-navigation/native';

// Define drawer content props object type
type DrawerContentProps = {
  navigation: any; // Consider replacing 'any' with the correct type for navigation
  screen: any;
};

interface AuthContextProps {
  signOut: () => void;
}

export default function DrawerContent({ navigation }: DrawerContentProps): React.JSX.Element {
  // context declaration
  const { signOut } = useContext<AuthContextProps>(AuthContext);

  const isFocused = useIsFocused();

  // useSelector variable
  const PROFILE_DATA = useSelector((state: any) => state.Reducer.USER_DATA);
  const SIGNUP_PROGRESS_DATA = useSelector((state: any) => state.Reducer.SIGNUP_PROGRESS_DATA);

  // useState variable
  const [isRiskCompleted, setIsRiskCompleted] = useState<boolean>(false);

  useEffect(() => {
    if (PROFILE_DATA.risk_assessment_done == true) {
      setIsRiskCompleted(true);
    }
    console.log('PROFILE_DATA::', JSON.stringify(PROFILE_DATA));
  }, [PROFILE_DATA, isFocused]);

  // Function - handling closing the drawer
  const _goBack = () => {
    navigation.closeDrawer();
  };

  // Function - logout
  const _handlelogout = () => {
    signOut();
  };
  // Function - handling navigation
  const _navigateToScreen = (screen: string) => {
    navigation.closeDrawer();

    if (screen === 'portfolio') {
      navigation.navigate('Tabs', { screen: 'portfolio', params: { tab: 3 } });
      return;
    }

    if (screen === 'logout') {
      _handlelogout();
      return;
    }

    if (screen != null) {
      navigation.navigate(screen);
    }
  };

  // Define drawer item props object type
  type DrawerItemProps = {
    label: string;
    icon: string;
    screen: string | null;
    style?: object;
  };

  // INLINE- COMPONENT drawer
  const DrawerItem = (props: DrawerItemProps) => {
    return (
      <View>
        <TouchableOpacity
          activeOpacity={0.6}
          onPress={() => _navigateToScreen(props.screen)}
          style={[Styles.rowSpaceCenter, Styles.paddingVertical18, Styles.paddingHorizontal16]}
        >
          <View style={[Styles.rowCenter, Styles.spaceBetween]}>
            <View style={[Styles.row, Styles.alignItemsCenter]}>
              <Icon
                name={props.icon}
                size={scaleWidth(24)}
                color={COLORS.BLACK}
                style={props.style}
              />

              <View style={[Styles.marginLeft8]}>
                <Text
                  style={[
                    Styles.fontSize14,
                    Styles.lineHeight16,
                    Styles.poppinsRegular,
                    Styles.colorBlack,
                  ]}
                >
                  {props.label}
                </Text>
              </View>
            </View>
          </View>
          <View>
            <Icon name={'right-arrow'} size={scaleWidth(24)} color={COLORS.PRIMARY} />
          </View>
        </TouchableOpacity>

        <View style={[Styles.Height1, Styles.Width360, Styles.backgroundAmercianSilver]} />
      </View>
    );
  };

  return (
    <View style={[Styles.flexOne, Styles.backgroundColorWhite]}>
      <ScrollView
        keyboardShouldPersistTaps={'always'}
        bounces={false}
        style={[Styles.backgroundColorWhite, Styles.flexOne]}
        showsVerticalScrollIndicator={false}
        overScrollMode="never"
      >
        <LinearGradient
          colors={['#0F0F0F', '#251641', '#572FA4']}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
          style={[Styles.borderBottomRightRadius16, Styles.borderBottomLeftRadius16]}
        >
          <ImageBackground
            source={Images.screen_background}
            style={[
              Styles.borderBottomRightRadius16,
              Styles.borderBottomLeftRadius16,
              { overflow: 'hidden' },
            ]}
          >
            <SafeAreaView edges={['top']}>
              {/* status bar */}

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
                  Account
                </Text>
              </View>

              <View
                style={[
                  Styles.paddingTop32,
                  Styles.paddingBottom24,
                  Styles.row,
                  Styles.alignItemsCenter,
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
                      Platform.OS == 'android' && Styles.lineHeight30,
                      Styles.poppinsBold,
                      Styles.colorLightBlack,
                      Styles.textAlignCenter,
                    ]}
                  >
                    {PROFILE_DATA?.short_name}
                  </Text>
                </View>

                <View style={[]}>
                  <Text
                    style={[
                      Styles.fontSize16,
                      Styles.lineHeight24,
                      Styles.poppinsSemiBold,
                      Styles.colorWhite,
                    ]}
                  >
                    {PROFILE_DATA?.name}
                  </Text>
                  <Text
                    style={[
                      Styles.fontSize16,
                      Styles.lineHeight24,
                      Styles.poppinsSemiBold,
                      Styles.colorSilverFoil,
                    ]}
                  >
                    Client ID:{' '}
                    <Text
                      style={[
                        Styles.fontSize12,
                        Styles.lineHeight16,
                        Styles.poppinsRegular,
                        Styles.colorSilverFoil,
                      ]}
                    >
                      {PROFILE_DATA?.gv_customer_id}
                    </Text>
                  </Text>
                </View>
              </View>
            </SafeAreaView>
          </ImageBackground>
        </LinearGradient>

        <View>
          <DrawerItem label={'Account Details'} screen={'profile'} icon={'account-icon'} />
          {(SIGNUP_PROGRESS_DATA?.kyc_data?.status == 'ACCOUNT_CREATED' ||
            SIGNUP_PROGRESS_DATA?.kyc_data?.status == 'INVESTED') && (
            <DrawerItem label={'Manage Bank'} screen={'manage-bank'} icon={'bank-icon'} />
          )}

          <DrawerItem
            label={'Manage Risk Profile'}
            screen={isRiskCompleted ? 'retake-risk' : 'start-your-risk'}
            icon={'risk-icon'}
          />
          <DrawerItem label={'Track/Import funds'} screen={'portfolio'} icon={'import-fund'} />
          <DrawerItem label={'SIPs'} screen={'manage-sip'} icon={'sip-icon'} />
          <DrawerItem label={'Orders'} screen={'order-list'} icon={'orders-icon'} />
          {(SIGNUP_PROGRESS_DATA?.kyc_data?.status == 'ACCOUNT_CREATED' ||
            SIGNUP_PROGRESS_DATA?.kyc_data?.status == 'INVESTED') && (
            <DrawerItem
              label={'Manage Nominee'}
              screen={'manage-nominee'}
              icon={'manage-nominee'}
            />
          )}

          <DrawerItem label={'Settings'} screen={'settings'} icon={'settings'} />
          <DrawerItem label={'FAQ'} screen={'faq'} icon={'faq-icon'} />
          <DrawerItem label={'About Us'} screen={'about-us'} icon={'home'} />
          <DrawerItem label={'Logout'} screen={'logout'} icon={'logout'} />
        </View>

        <View
          style={[
            Styles.row,
            Styles.alignItemsCenter,
            Styles.paddingTop48,
            Styles.paddingBottom8,
            Styles.paddingHorizontal131,
          ]}
        >
          <Image
            source={Images.logo}
            style={[Styles.Height29, Styles.Width25, Styles.marginRight4]}
          />
          <Image source={Images.black_growth_logo} style={[Styles.Height12, Styles.Width82]} />
        </View>

        <Text
          style={[
            Styles.fontSize12,
            Styles.lineHeight18,
            Styles.poppinsMedium,
            Styles.colorBlack,
            Styles.textAlignCenter,
            Styles.paddingBottom24,
          ]}
        >
          V 1.4
        </Text>
      </ScrollView>
    </View>
  );
}
