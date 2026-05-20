/* File : route.tsx
 * Description : initial screen for app
 * Author URI : https://evoqins.com
 * Integrations :
 * Version : v1.1
 */

import React, { JSX, useEffect } from 'react';
import { LogBox, NativeModules, Platform, Text } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Orientation from 'react-native-orientation-locker';
import Toast, { BaseToast, ToastProps } from 'react-native-toast-message';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { OneSignal } from 'react-native-onesignal';
import * as Sentry from '@sentry/react-native';

// navigation import
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { createStackNavigator, TransitionPresets } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { attachInterceptor } from '../Service/service';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// custom navigation
import TabElement from './Tabs/tab-element';

// manual import
interface AuthContextProps {
  logIn: () => void;
  signIn: () => void;
}

// create context
// @ts-expect-error: third-party lib has incorrect types
export const AuthContext = React.createContext<AuthContextProps | null>();

// encrypted storage
import EncryptedStorage from 'react-native-encrypted-storage';
import {
  CreatePin,
  SignUp,
  SignUpVerifyOtp,
  VerifyOtp,
  Login,
  Unlock,
  ForgotPin,
  ResetPin,
  VerifyPhone,
} from '../Src/Container/Auth';
import {
  RetakeRisk,
  RiskBuildPortfolio,
  RiskGrowth,
  RiskQuestion,
  StartYourRisk,
} from '../Src/Container/RiskProfile';
// import { Onboarding } from '../Src/Container/Introduction';
import { Home } from '../Src/Container/Home';
import { Onboarding } from '../Src/Container/Introduction';
import { scaleWidth } from '../Helper/responsive';
import { Portfolio, PortfolioDetail, Redeem } from '../Src/Container/Portfolio';
import { BasketDetail, BasketInvest, BasketList, BasketsBreakdown } from '../Src/Container/Baskets';
import {
  Car,
  CustomGoal,
  Education,
  GoalBasketDetail,
  GoalDetail,
  GoalInvest,
  GoalInvestmentDetail,
  GoalListing,
  House,
  Retirement,
  Wedding,
} from '../Src/Container/Goal';
import { Webviews } from '../Src/Container/Web-view';
import { FundDetail, FundList } from '../Src/Container/Funds';
import { BlogBookMark, BlogDetail, Blogs } from '../Src/Container/Blogs';
import DrawerContent from './Drawer/drawer-content';
import {
  AboutUs,
  AddNewNominee,
  ChangeMpin,
  EditPhoneNumber,
  Faq,
  FaqDetail,
  ManageEditSip,
  ManageNominee,
  ManageSIP,
  ManageSipDetail,
  NewMpin,
  Profile,
  Settings,
  UpdateAddress,
  VerifyEditOtp,
} from '../Src/Container/Accounts';
import {
  AddAddress,
  AddBank,
  AddNominee,
  AddNomineeDetails,
  AddPan,
  AddPersonalDetails,
  BankVerification,
  CompleteKYC,
  ConfirmPan,
  KycSummary,
  LinkBankManual,
  LinkBankUpi,
} from '../Src/Container/KYC';
import { AddNewBank, BankDetail, ManageBank, MandateList } from '../Src/Container/Bank';
import { COLORS, Styles } from '../Theme';
import { OrderDetail, OrderList } from '../Src/Container/Orders';
import { View } from 'react-native';
import Icon from '../Assets/icon';

import { Provider as ReduxProvider, useSelector } from 'react-redux';
import { Store } from '../Store';
import Config from 'react-native-config';
import { NotificationList } from '../Src/Container/Notifications';

// screen import
// navigation variable
const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

const navigationIntegration = Sentry.reactNavigationIntegration({
  enableTimeToInitialDisplay: true,
});

if (Config.SENTRY_DSN) {
  Sentry.init({
    dsn: Config.SENTRY_DSN,
    debug: __DEV__,
    enabled: true,
    environment: Config.ENV ?? (__DEV__ ? 'dev' : 'production'),
    tracesSampleRate: __DEV__ ? 1.0 : 0.2,
    integrations: [navigationIntegration],
    enableNativeFramesTracking: true,
  });
}

// @ts-expect-error: third-party lib has incorrect types
Text.defaultProps = { allowFontScaling: false };

export const toastConfig: Record<string, (props: ToastProps) => JSX.Element> = {
  /*
        Overwrite 'success' type,
        by modifying the existing `BaseToast` component
    */
  success: (props: ToastProps): JSX.Element => (
    <View>
      {props.text1 != undefined && ( // block to avoid unwanted toast while initiating RP SDK. https://github.com/calintamas/react-native-toast-message/issues/428
        <View
          style={[
            Styles.row,
            Styles.backgroundColorSuccessGreen,
            Styles.borderRadius8,
            Styles.margin8,
            Styles.Height40,
            Styles.marginHorizontal16,
            {
              maxHeight: Platform.OS === 'android' ? scaleWidth(65) : scaleWidth(75),
              minHeight: scaleWidth(40),
            },
          ]}
        >
          <BaseToast
            {...props}
            style={[
              Styles.FullWidth,
              Styles.FullHeight,
              Styles.row,
              Styles.backgroundColorSuccessGreen,
              { borderLeftWidth: 0 },
              Styles.borderRadius8,
            ]}
            contentContainerStyle={[Styles.paddingHorizontal16, Styles.borderRadius8]}
            text1Style={[
              Styles.fontSize12,
              Styles.lineHeight16,
              Styles.colorWhite,
              { fontFamily: 'Poppins-Regular', fontWeight: '400', letterSpacing: 0.5 },
            ]}
            text1NumberOfLines={10}
            renderTrailingIcon={() => (
              <View
                style={[
                  Styles.justifyCenter,
                  Styles.paddingRight16,
                  Styles.backgroundColorSuccessGreen,
                  Styles.borderBottomRightRadius8,
                  Styles.borderTopRightRadius8,
                ]}
              >
                <Icon name={'close'} size={scaleWidth(20)} color={COLORS.WHITE} />
              </View>
            )}
          />
        </View>
      )}
    </View>
  ),
  failure: (props: ToastProps): JSX.Element => (
    <View
      style={[
        Styles.row,
        Styles.backgroundColorRed,
        Styles.borderRadius8,
        Styles.margin8,
        Styles.marginHorizontal16,
        {
          maxHeight: Platform.OS === 'android' ? scaleWidth(65) : scaleWidth(75),
          minHeight: scaleWidth(52),
        },
      ]}
    >
      <BaseToast
        {...props}
        style={[
          Styles.FullWidth,
          Styles.FullHeight,
          Styles.row,
          Styles.borderColorErrorRed,
          Styles.backgroundColorRed,
          { borderLeftWidth: 0 },
          Styles.borderRadius8,
        ]}
        contentContainerStyle={[
          Styles.backgroundColorRed,
          Styles.paddingVertical8,
          Styles.borderRadius8,
        ]}
        text1Style={[
          Styles.fontSize12,
          Styles.lineHeight16,
          Styles.colorWhite,
          { fontFamily: 'Poppins-Regular', fontWeight: '400', letterSpacing: 0.5 },
        ]}
        text1NumberOfLines={10}
        renderTrailingIcon={() => (
          <View
            style={[
              Styles.justifyCenter,
              Styles.paddingRight16,
              Styles.borderTopRightRadius8,
              Styles.borderBottomRightRadius8,
              Styles.backgroundColorRed,
            ]}
          >
            <Icon name={'close'} size={scaleWidth(20)} color={COLORS.WHITE} />
          </View>
        )}
      />
    </View>
  ),
  null: (): JSX.Element => (
    <View
      style={[
        Styles.row,
        Styles.borderRadius8,
        Styles.margin8,
        Styles.Height48,
        Styles.marginHorizontal16,
        Styles.backgroundColorRed,
      ]}
    />
  ),
};

// Android 15+ (API 35) enforces edge-to-edge, so the nav bar overlaps content.
// Add the bottom safe-area inset (0 on older Android) so the toast clears it.
const AppToast = (): JSX.Element => {
  const insets = useSafeAreaInsets();
  const bottomOffset = Platform.OS === 'android' ? 20 + insets.bottom : 20;
  return (
    <Toast
      position="bottom"
      bottomOffset={bottomOffset}
      config={toastConfig}
      autoHide={true}
      swipeable={false}
      onPress={() => {
        Toast.hide();
      }}
    />
  );
};
function DrawerIntentHandler() {
  const navigation = useNavigation();
  const basketIntent = useSelector((state: any) => state.Reducer.BASKET_NAV_INTENT);

  useEffect(() => {
    if (basketIntent?.navigate == true) {
      navigation.navigate('start-your-risk');
      Store.dispatch({ type: 'CLEAR_BASKET_NAV_INTENT' });
    }
  }, [basketIntent]);

  return null;
}

//INLINE COMPONENT - drawer component
function DrawerScreen() {
  return (
    <>
      <DrawerIntentHandler />
      <Drawer.Navigator
        drawerPosition="right"
        drawerType="front"
        drawerContent={(props) => <DrawerContent {...props} />}
        screenOptions={{
          drawerStyle: {
            width: scaleWidth(360),
            overflow: 'hidden',
          },
          headerShown: false, // hide drawer header if needed
        }}
      >
        <Drawer.Screen
          name="Tabs"
          component={Tabs}
          options={{
            headerShown: false,
            ...TransitionPresets.SlideFromLeftIOS,
          }}
        />
      </Drawer.Navigator>
    </>
  );
}

// INLINE COMPONENT - bottom tab component
function Tabs() {
  const insets = useSafeAreaInsets();
  return (
    <Tab.Navigator
      backBehavior="initialRoute"
      initialRouteName="home"
      screenOptions={{
        headerShadowVisible: true,
        headerShown: false,
        tabBarShowLabel: false,
        tabBarHideOnKeyboard: true,
        tabBarStyle: {
          backgroundColor: '#0F0F0F',
          height: Platform.OS == 'android' ? scaleWidth(70) + insets.bottom : scaleWidth(70),
          paddingBottom: insets.bottom,
        },
      }}
    >
      <Tab.Screen
        name="basket-list"
        component={BasketList}
        options={() => ({
          // @ts-expect-error: third-party lib has incorrect types
          tabBarIcon: ({ _tintColor, focused }) => <TabElement index={0} isFocused={focused} />,
        })}
      />

      <Tab.Screen
        name="goal-listing"
        component={GoalListing}
        options={() => ({
          // @ts-expect-error: third-party lib has incorrect types
          tabBarIcon: ({ _tintColor, focused }) => <TabElement index={1} isFocused={focused} />,
        })}
      />
      <Tab.Screen
        name="home"
        component={Home}
        options={() => ({
          // @ts-expect-error: third-party lib has incorrect types
          tabBarIcon: ({ _tintColor, focused }) => <TabElement index={2} isFocused={focused} />,
        })}
      />
      <Tab.Screen
        name="blog"
        component={Blogs}
        options={() => ({
          // @ts-expect-error: third-party lib has incorrect types
          tabBarIcon: ({ _tintColor, focused }) => <TabElement index={3} isFocused={focused} />,
        })}
      />
      <Tab.Screen
        name="portfolio"
        component={Portfolio}
        options={() => ({
          // @ts-expect-error: third-party lib has incorrect types
          tabBarIcon: ({ _tintColor, focused }) => <TabElement index={4} isFocused={focused} />,
        })}
      />
    </Tab.Navigator>
  );
}

// INLINE COMPONENT - bottom tab component
function Introductions() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="onboarding"
        component={Onboarding}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
    </Stack.Navigator>
  );
}

// INLINE COMPONENT - Sign up
function SignUpStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="sign-up"
        component={SignUp}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="login"
        component={Login}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="signup-verify-otp"
        component={SignUpVerifyOtp}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="verify-phone"
        component={VerifyPhone}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="create-pin"
        component={CreatePin}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
    </Stack.Navigator>
  );
}

// INLINE COMPONENT - Log in
function LoginStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="unlock"
        component={Unlock}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="forgot-pin"
        component={ForgotPin}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="reset-pin"
        component={ResetPin}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="verify-otp"
        component={VerifyOtp}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
    </Stack.Navigator>
  );
}

// INLINE COMPONENT - Sign In
function SignIn() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="DrawerScreen"
        component={DrawerScreen}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromLeftIOS,
        }}
      />
      <Stack.Screen
        name="tabs"
        component={Tabs}
        options={{
          headerShown: false,
          ...TransitionPresets.ModalSlideFromBottomIOS,
        }}
      />
      <Stack.Screen
        name="goal-detail"
        component={GoalDetail}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="house"
        component={House}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="retirement"
        component={Retirement}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="education"
        component={Education}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="car"
        component={Car}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="wedding"
        component={Wedding}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="custom-goal"
        component={CustomGoal}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="blog-detail"
        component={BlogDetail}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="basket-detail"
        component={BasketDetail}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="basket-invest"
        component={BasketInvest}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="baskets-breakdown"
        component={BasketsBreakdown}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="goal-investment-detail"
        component={GoalInvestmentDetail}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="goal-invest"
        component={GoalInvest}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="goal-basket-detail"
        component={GoalBasketDetail}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="portfolio-detail"
        component={PortfolioDetail}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="redeem"
        component={Redeem}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="goal-listing"
        component={GoalListing}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="notification-list"
        component={NotificationList}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="fund-list"
        component={FundList}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="fund-detail"
        component={FundDetail}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="blog"
        component={Blogs}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="blog-book-mark"
        component={BlogBookMark}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="web-view"
        component={Webviews}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="profile"
        component={Profile}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="edit-phone-number"
        component={EditPhoneNumber}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="manage-bank"
        component={ManageBank}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="bank-detail"
        component={BankDetail}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="add-new-bank"
        component={AddNewBank}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="mandate-list"
        component={MandateList}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="manage-sip"
        component={ManageSIP}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="manage-edit-sip"
        component={ManageEditSip}
        options={{
          cardStyle: {
            backgroundColor: COLORS.MODAL,
          },
          presentation: 'transparentModal',
          headerShown: false,
          ...TransitionPresets.ModalSlideFromBottomIOS,
        }}
      />
      <Stack.Screen
        name="complete-kyc"
        component={CompleteKYC}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="add-pan"
        component={AddPan}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="confirm-pan"
        component={ConfirmPan}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="kyc-summary"
        component={KycSummary}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="add-personal-details"
        component={AddPersonalDetails}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="add-bank"
        component={AddBank}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="link-bank-upi"
        component={LinkBankUpi}
        options={{
          presentation: 'transparentModal',
          gestureEnabled: true,
          headerShown: false,
          ...TransitionPresets.ModalSlideFromBottomIOS,
        }}
      />
      <Stack.Screen
        name="link-bank-manual"
        component={LinkBankManual}
        options={{
          presentation: 'transparentModal',
          gestureEnabled: true,
          headerShown: false,
          ...TransitionPresets.ModalSlideFromBottomIOS,
        }}
      />
      <Stack.Screen
        name="bank-verification"
        component={BankVerification}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="add-nominee"
        component={AddNominee}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="add-nominee-details"
        component={AddNomineeDetails}
        options={{
          presentation: 'transparentModal',
          gestureEnabled: true,
          headerShown: false,
          ...TransitionPresets.ModalSlideFromBottomIOS,
        }}
      />
      <Stack.Screen
        name="add-address"
        component={AddAddress}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="manage-sip-detail"
        component={ManageSipDetail}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="order-list"
        component={OrderList}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="order-detail"
        component={OrderDetail}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="manage-nominee"
        component={ManageNominee}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="add-new-nominee"
        component={AddNewNominee}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="settings"
        component={Settings}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="change-mpin"
        component={ChangeMpin}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="new-mpin"
        component={NewMpin}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="update-address"
        component={UpdateAddress}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="verify-edit-otp"
        component={VerifyEditOtp}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="retake-risk"
        component={RetakeRisk}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="start-your-risk"
        component={StartYourRisk}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="risk-question"
        component={RiskQuestion}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="risk-build-portfolio"
        component={RiskBuildPortfolio}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="risk-growth"
        component={RiskGrowth}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="about-us"
        component={AboutUs}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="faq"
        component={Faq}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="faq-detail"
        component={FaqDetail}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
    </Stack.Navigator>
  );
}

const App: React.FC = () => {
  console.log('router entry point');
  // Function - initialize onesignal
  async function _initializeOnesignal() {
    console.log('calling one signal function');

    // OneSignal Initialization
    OneSignal.initialize(Config.ONESIGNAL_APP_ID);
    OneSignal.Notifications.requestPermission(true);
    const device_id = await OneSignal.User.pushSubscription.getIdAsync();
    console.log('Device ID::::', device_id);
  }

  useEffect(() => {
    LogBox.ignoreAllLogs(true);
    _initializeOnesignal();
  }, []);

  const [state, dispatch] = React.useReducer(
    // @ts-expect-error: third-party lib has incorrect types
    (prevState, action) => {
      switch (action.type) {
        case 'RESTORE_TOKEN':
          return {
            ...prevState,
            userToken: action.token,
            isUpdatePending: false,
            isLoading: false,
            appInstallationStatus: action.appInstallationStatus,
            unlock: false,
            noInternet: false,
          };
        case 'SIGN_UP':
          return {
            ...prevState,
            userToken: null,
            isUpdatePending: false,
            isLoading: false,
            appInstallationStatus: true,
            unlock: false,
            noInternet: false,
          };
        case 'LOGIN_IN':
          return {
            ...prevState,
            userToken: action.token,
            isUpdatePending: false,
            isLoading: false,
            appInstallationStatus: true,
            unlock: false,
            noInternet: false,
          };
        case 'SIGN_IN':
          return {
            ...prevState,
            userToken: action.token,
            isUpdatePending: false,
            isLoading: false,
            appInstallationStatus: true,
            unlock: true,
            noInternet: false,
          };
        case 'SIGN_OUT':
          return {
            ...prevState,
            userToken: null,
            isUpdatePending: false,
            isLoading: false,
            appInstallationStatus: true,
            unlock: false,
            noInternet: false,
          };
      }
    },
    {
      isLoading: true,
      isUpdatePending: false,
      userToken: null,
      appInstallationStatus: false,
      unlock: false,
      noInternet: false,
    },
  );

  useEffect(() => {
    Orientation.lockToPortrait(); // device orientation lock
    const bootstrapAsync = async () => {
      let app_installation_status = null;
      let token = null;

      try {
        app_installation_status = await EncryptedStorage.getItem('@NEW_USER');
        token = await EncryptedStorage.getItem('@REFRESH_TOKEN');
        console.log('app_installation_status::: ', app_installation_status);
        if (app_installation_status == null) {
          dispatch({ type: 'RESTORE_TOKEN', appInstallationStatus: null });
        } else if (token == null) {
          dispatch({ type: 'SIGN_OUT', appInstallationStatus: null });
        } else {
          dispatch({ type: 'LOGIN_IN', appInstallationStatus: true, token: token });
        }
      } catch (error) {
        console.log('Encrypted Storage Error :: ', error);
      }
    };
    bootstrapAsync();
  }, []);

  const authContext = React.useMemo(
    () => ({
      signUp: async () => {
        dispatch({ type: 'SIGN_UP', token: null });
      },
      logIn: async () => {
        const token = await EncryptedStorage.getItem('@REFRESH_TOKEN');
        dispatch({ type: 'LOGIN_IN', token: token });
      },
      signIn: async () => {
        console.log('trigger here');
        dispatch({ type: 'SIGN_IN', token: 'dummy-auth-token', unlock: true });
      },
      signOut: async () => {
        _handleGoogleLogout();
        _clearAll();
        dispatch({ type: 'SIGN_OUT', token: null, unlock: false });
      },
    }),
    [],
  );

  // Function - clear all
  async function _clearAll(): Promise<void> {
    try {
      // Clear Store and Async storage
      const is_biometric = await EncryptedStorage.getItem('@BIOMETRIC');
      if (is_biometric != null) {
        await EncryptedStorage.removeItem('@BIOMETRIC');
      }
      const refresh_token = await EncryptedStorage.getItem('@REFRESH_TOKEN');
      if (refresh_token != null) {
        await EncryptedStorage.removeItem('@REFRESH_TOKEN');
      }
      const default_filter_data = {
        date_range_id: null,
        from_date: null,
        product: [],
        to_date: null,
      };
      Store.dispatch({ type: 'SIGN_IN', payload: null });
      Store.dispatch({ type: 'PROFILE_DATA', data: {} });
      Store.dispatch({ type: 'FILTER_DATA', status: false, data: default_filter_data });
      Store.dispatch({ type: 'FUND_FILTER_DATA', data: null });

      const { TokenBridge } = NativeModules;
      await TokenBridge.saveToken('DUMMY-TOKEN'); // removes the saved token in the native side
    } catch (error) {
      console.log('error occur to clear EncryptedStorage and redux', error);
    }
  }

  // Function - handle google logout
  async function _handleGoogleLogout() {
    GoogleSignin.configure({
      offlineAccess: true,
      webClientId: '696303893514-5mpuslvudvqoncgtd95c28com6kflsl4.apps.googleusercontent.com',
      scopes: ['profile', 'email'],
    });
    try {
      await GoogleSignin.signOut();
    } catch (error) {
      console.log('Google Sign-Out Error: ', error);
    }
  }

  useEffect(() => {
    attachInterceptor(authContext.signOut);
  }, []);

  return (
    <ReduxProvider store={Store}>
      <SafeAreaProvider>
        <AuthContext.Provider value={authContext}>
          <SafeAreaView style={{ backgroundColor: 'white', flexGrow: 1 }} edges={[]}>
            <NavigationContainer
              key={state.userToken + '-' + state.unlock}
              ref={navigationIntegration.registerNavigationContainer}
            >
              {state.isLoading == false &&
                (state.appInstallationStatus == null ? (
                  <Introductions />
                ) : state.userToken == null ? (
                  <SignUpStack />
                ) : state.unlock == false ? (
                  <LoginStack />
                ) : (
                  <SignIn />
                ))}
            </NavigationContainer>
          </SafeAreaView>

          <AppToast />
        </AuthContext.Provider>
      </SafeAreaProvider>
    </ReduxProvider>
  );
};

export default Sentry.wrap(App);
