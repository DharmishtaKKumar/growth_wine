/* File : risk-build-portfolio.tsx
 * Description : risk build portfolio screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */

import React, { useEffect } from 'react';
import {
  View,
  Text,
  StatusBar,
  Image,
  ScrollView,
  ImageBackground,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import RadialGradient from 'react-native-radial-gradient';

//manual imports
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import Images from '../../../Assets/Images';
import { scaleWidth } from '../../../Helper/responsive';
import Icon from '../../../Assets/icon';
import LinearGradient from 'react-native-linear-gradient';
import { InvestGoalCard } from '../../Component/Cards';

BASKET_DATA = [
  {
    id: 1,
    name: 'Tax Buster',
    content: `Lorem ipsum dolor sit amet consectetur. Neque turpis pellentesque at pharetra malesuada.`,
    returns: '33.71%',
    returns_year: '3Y returns',
  },
  {
    id: 1,
    name: 'Tax Buster',
    content: `Lorem ipsum dolor sit amet consectetur. Neque turpis pellentesque at pharetra malesuada.`,
    returns: '39.71%',
    returns_year: '2Y returns',
  },
  {
    id: 1,
    name: 'Tax Buster',
    content: `Lorem ipsum dolor sit amet consectetur. Neque turpis pellentesque at pharetra malesuada.`,
    returns: '59.71%',
    returns_year: '1Y returns',
  },
];

const GOAL_DATA = [
  {
    id: 1,
    name: 'Invest for your Retirement goal',
    content: '2M people invested here',
    recommended: true,
  },
  {
    id: 1,
    name: 'Invest for your Home goal',
    content: '1.5 M people invested here',
    recommended: false,
  },
  {
    id: 1,
    name: 'Tax Buster',
    content: `Lorem ipsum dolor sit amet consectetur. Neque turpis pellentesque at pharetra malesuada.`,
    recommended: false,
  },
];

// Define the parameter types for each screen in the stack
type RootStackParamList = Record<string, undefined>;

// Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

const Home: React.FC = () => {
  // navigation declaration
  const navigation = useNavigation<NavigationType>();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.navigate('home');
    }, 5000); // 5,000 ms = 5 seconds

    return () => clearTimeout(timer);
  }, []);

  //Function to handle the notification
  const _handleNotification = () => {
    //notification navigation
  };

  //Function to view all the baskets
  const _handleBasketViewAll = () => {
    //handle baskets
  };

  //Function to handle the goal view all
  const _handleGoalViewAll = () => {
    //handle navigation to goal
  };

  return (
    <SafeAreaView
      style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
      forceInset={CONSTANTS.forceInset}
    >
      <View style={[Styles.flexOne]}>
        <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.PRIMARY_COLOR} />

        <ScrollView
          keyboardShouldPersistTaps={'always'}
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          <RadialGradient
            style={[Styles.flexOne]}
            colors={['#29164F', '#0F0F0F']}
            stops={[0.1, 0.85]}
            center={[200, 200]}
            radius={200}
          >
            <ImageBackground source={Images.screen_background} style={[Styles.flexOne]}>
              <View
                style={[
                  Styles.paddingTop12,
                  Styles.paddingHorizontal16,
                  Styles.row,
                  Styles.spaceBetween,
                ]}
              >
                <View style={[Styles.row, Styles.alignItemsCenter]}>
                  <Image
                    source={Images.logo}
                    style={[Styles.Height29, Styles.Width25, Styles.marginRight4]}
                  />
                  <Image source={Images.textLogo} style={[Styles.Height12, Styles.Width82]} />
                </View>

                <View style={[Styles.row]}>
                  <TouchableOpacity activeOpacity={0.7} onPress={() => _handleNotification()}>
                    <Icon
                      name={'notification'}
                      size={scaleWidth(24)}
                      color={COLORS.WHITE}
                      style={[Styles.marginRight16]}
                    />
                  </TouchableOpacity>
                  <View
                    style={[
                      Styles.HeightWidth28,
                      Styles.backgroundColorMagicMint,
                      Styles.borderRadius48,
                    ]}
                  >
                    <Text
                      style={[
                        Styles.fontSize16,
                        Styles.lineHeight24,
                        Styles.poppinsSemiBold,
                        Styles.colorLightBlack,
                        Styles.textAlignCenter,
                        Styles.paddingTop2,
                      ]}
                    >
                      A
                    </Text>
                  </View>
                </View>
              </View>

              <View style={[Styles.paddingTop12]}>
                <View style={[Styles.row, Styles.paddingHorizontal16, Styles.alignSelfCenter]}>
                  <Text
                    style={[
                      Styles.fontSize14,
                      Styles.lineHeight20,
                      Styles.poppinsRegular,
                      Styles.colorWhite,
                      Styles.textAlignCenter,
                    ]}
                  >
                    Hi, Aman!
                  </Text>

                  <Image
                    source={Images.hand}
                    style={[Styles.Height18, Styles.Width20, { resizeMode: 'cover' }]}
                  />
                </View>
              </View>

              <View style={[Styles.paddingTop10, Styles.paddingHorizontal50]}>
                <Text
                  style={[
                    Styles.fontSize16,
                    Styles.lineHeight20,
                    Styles.poppinsRegular,
                    Styles.colorWhite,
                    Styles.textAlignCenter,
                  ]}
                >
                  {`Build your wealth with the world's best apps`}{' '}
                  <Text
                    style={[
                      Styles.fontSize16,
                      Styles.lineHeight20,
                      Styles.poppinsRegular,
                      Styles.colorKeyLime,
                    ]}
                  >
                    best funds
                  </Text>
                </Text>
              </View>

              <View style={[Styles.center, Styles.paddingTop14]}>
                <Image
                  source={Images.hdfc_fund}
                  style={[Styles.HeightWidth40, Styles.borderRadius40]}
                />
              </View>

              <View style={[Styles.paddingTop12, Styles.center]}>
                <Image source={Images.ellipse} style={[Styles.Height36, Styles.Width168]} />
              </View>
            </ImageBackground>
          </RadialGradient>
          <View style={[Styles.marginTop16]}>
            <LinearGradient
              colors={['#0F0F0F', '#251641', '#572FA4']}
              start={{ x: 0.8, y: 0 }}
              end={{ x: 0.3, y: 1.4 }}
              style={[Styles.flexOne]}
            >
              <View style={[Styles.paddingHorizontal16, Styles.paddingTop20]}>
                <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter]}>
                  <Text
                    style={[
                      Styles.fontSize14,
                      Styles.lineHeight20,
                      Styles.poppinsSemiBold,
                      Styles.colorWhite,
                    ]}
                  >
                    Pre-defined Baskets
                  </Text>

                  <TouchableOpacity activeOpacity={0.6} onPress={() => _handleBasketViewAll()}>
                    <Text
                      style={[
                        Styles.fontSize12,
                        Styles.lineHeight24,
                        Styles.poppinsMedium,
                        Styles.colorWhite,
                        { textDecorationLine: 'underline' },
                      ]}
                    >
                      View all
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
              {/* add the card  */}
            </LinearGradient>
          </View>

          {/* invest in goal */}
          <View style={[Styles.paddingHorizontal16, Styles.paddingTop22]}>
            <View style={[Styles.row, Styles.spaceBetween]}>
              <Text
                style={[
                  Styles.fontSize14,
                  Styles.lineHeight20,
                  Styles.poppinsSemiBold,
                  Styles.colorBlack,
                ]}
              >
                Invest in goals
              </Text>

              <TouchableOpacity activeOpacity={0.6} onPress={() => _handleGoalViewAll()}>
                <Text
                  style={[
                    Styles.fontSize12,
                    Styles.lineHeight24,
                    Styles.poppinsMedium,
                    Styles.colorPrimary,
                    { textDecorationLine: 'underline' },
                  ]}
                >
                  View all
                </Text>
              </TouchableOpacity>
            </View>

            <InvestGoalCard data={GOAL_DATA} />
          </View>

          {/* import now */}
          <View style={[Styles.backgroundColorWhite]}>
            <LinearGradient
              colors={['#0F0F0F', '#251641', '#572FA4']}
              start={{ x: 0.8, y: 0 }}
              end={{ x: 0.3, y: 1.4 }}
              style={[Styles.flexlOne, Styles.margin16]}
            >
              <View style={[Styles.paddingHorizontal16, Styles.paddingTop16]}>
                <Text>sdbchdjscn</Text>
              </View>
            </LinearGradient>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};
export default Home;
