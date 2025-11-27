/* File : kyc-summary.tsx
 * Description :kyc summary screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */
import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, BackHandler } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { useIsFocused, useNavigation } from '@react-navigation/native';

// manual import
import { COLORS, Styles } from '../../../Theme';
import { Statusbar } from '../../Component/Statusbar';
import { PrimaryButton } from '../../Component/Button';
import Images from '../../../Assets/Images';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { useSelector } from 'react-redux';
import { _getKYCStatus } from '../../../Helper';

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  'add-personal-details': undefined;
  'add-bank': undefined;
  'add-nominee': undefined;
  'add-address': undefined;
};

type NavigationType = StackNavigationProp<RootStackParamList>;

const KYC_DATA = [
  {
    id: 1,
    title: 'Enter personal details',
    icon: 'user-id',
    activeIcon: 'check-filled',
    button_title: 'Proceed to add personal details',
  },
  {
    id: 2,
    title: 'Verify & link your bank',
    icon: 'bank',
    activeIcon: 'check-filled',
    button_title: 'Proceed to link bank',
  },
  {
    id: 3,
    title: 'Link nominee',
    icon: 'user-fav',
    activeIcon: 'check-filled',
    button_title: 'Proceed to link nominee',
  },
  {
    id: 4,
    title: 'Link address',
    icon: 'document',
    activeIcon: 'check-filled',
    button_title: 'Proceed to link address',
  },
];

const NON_KYC_DATA = [
  {
    id: 1,
    title: 'Enter personal details',
    icon: 'user-id',
    activeIcon: 'check-filled',
    button_title: 'Proceed to add personal details',
  },
  {
    id: 2,
    title: 'Verify & link your bank',
    icon: 'bank',
    activeIcon: 'check-filled',
    button_title: 'Proceed to link bank',
  },
  {
    id: 3,
    title: 'Link nominee',
    icon: 'user-fav',
    activeIcon: 'check-filled',
    button_title: 'Proceed to link nominee',
  },
  {
    id: 4,
    title: 'Link address with aadhaar',
    icon: 'document',
    activeIcon: 'check-filled',
    button_title: 'Proceed to add address',
  },
  {
    id: 5,
    title: 'E-sign document',
    icon: 'document',
    activeIcon: 'check-filled',
    button_title: 'Proceed to e-sign',
  },
];

const KycSummary: React.FC = () => {
  // useNavigation variable
  const navigation = useNavigation<NavigationType>();

  // useSelector variable
  const SIGNUP_PROGRESS_DATA = useSelector((state: any) => state.Reducer.SIGNUP_PROGRESS_DATA);

  const isFocused = useIsFocused();

  // const backTimeout = useRef(null);

  // useState variables
  const [stepData, setStepData] = useState<any>([]);
  const [step, setStep] = useState<number>(0);
  const [isKycUser, setIsKycUser] = useState<boolean>(false);
  const [isNri, setIsNri] = useState<boolean>(false);
  // const [update, setUpdate] = useState(null);Z

  useEffect(() => {
    if (isFocused == true) {
      _getKycData();
    }
  }, [isFocused]);

  useEffect(() => {
    console.log('SIGNUP_PROGRESS_DATA ==>', SIGNUP_PROGRESS_DATA);
    setStep(SIGNUP_PROGRESS_DATA?.current_step);
    setIsKycUser(SIGNUP_PROGRESS_DATA?.kyc_user);
    setIsNri(SIGNUP_PROGRESS_DATA?.kyc_data?.is_nri);
  }, [SIGNUP_PROGRESS_DATA, isFocused]);

  useEffect(() => {
    if (isKycUser == true || isNri == true) {
      setStepData(KYC_DATA);
    } else {
      setStepData(NON_KYC_DATA);
    }
  }, [isKycUser, isNri]);

  // back button press
  // useEffect(() => {
  //   const backHandler = BackHandler.addEventListener('hardwareBackPress', _handleBack);
  //   return () => backHandler.remove();
  // }, []);

  // const _handleBack = () => {
  //   if (navigation.canGoBack()) {
  //     navigation.goBack();
  //   } else {
  //     navigation.replace('DrawerScreen');
  //   }
  //   return true;
  // };
  // Handle hardware back press only when on this screen
  useEffect(() => {
    if (isFocused) {
      const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
        navigation.replace('DrawerScreen');
        return true;
      });

      return () => backHandler.remove();
    }
  }, [isFocused]);

  // Manual back arrow (same behavior)
  const _handleBack = () => {
    navigation.replace('DrawerScreen');
  };

  const _handleEdit = (id: number) => {
    if (id == 1) {
      navigation.navigate('add-personal-details');
    } else if (id == 2) {
      navigation.navigate('add-bank');
    } else if (id == 3) {
      navigation.navigate('add-nominee');
    } else if (id == 4) {
      navigation.navigate('add-address');
    }
  };

  // updating data
  async function _getKycData() {
    const response = await _getKYCStatus();
    console.log('____', response);
    // setUpdate(new Date());
  }

  return (
    <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]} edges={['top']}>
      <Statusbar type={1} />
      <ScrollView
        keyboardShouldPersistTaps={'always'}
        bounces={false}
        overScrollMode="never"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[Styles.padding16]}
      >
        <View style={[Styles.marginRight16]}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={_handleBack}
            hitSlop={{ top: 10, left: 10, right: 10, bottom: 10 }}
            style={[]}
          >
            <Icon name={'back-arrow'} size={scaleWidth(20)} color={COLORS.PURE_BLACK} />
          </TouchableOpacity>
        </View>
        {/* <CustomNavBar navigationEnabled={true} type={1} /> */}

        <View style={[Styles.marginTop24, Styles.alignItemsCenter, Styles.marginBottom12]}>
          <Image source={Images.assurance} style={[Styles.HeightWidth64, Styles.marginBottom16]} />
          <Text
            style={[
              Styles.poppinsSemiBold,
              Styles.fontSize16,
              Styles.lineHeight24,
              Styles.colorBlack,
              Styles.Width226,
              Styles.textAlignCenter,
            ]}
          >
            Setting up your account has never been faster
          </Text>
        </View>
        <View style={[Styles.flexOne]}>
          {stepData?.map((item: any, index: number) => {
            return (
              <View
                key={item.id?.toString() || index?.toString()}
                style={[
                  Styles.borderWidth1,
                  Styles.padding12,
                  Styles.borderRadius16,
                  step === item?.id
                    ? Styles.borderColorPrimary
                    : step > item?.id
                    ? Styles.borderColorGreen
                    : Styles.borderColorLight,
                  Styles.marginBottom12,
                ]}
              >
                <Text
                  style={[
                    Styles.poppinsRegular,
                    Styles.fontSize10,
                    Styles.lineHeight14,
                    Styles.colorLavender,
                  ]}
                >
                  Step {item?.id}
                </Text>
                <View style={[Styles.rowSpace, Styles.alignItemsFlexEnd]}>
                  <View style={[Styles.marginTop8, Styles.rowCenter]}>
                    <Icon
                      name={step > item?.id ? item?.activeIcon : item?.icon}
                      size={scaleWidth(24)}
                      color={step > item?.id ? COLORS.SUCCESS_GREEN : COLORS.PURE_BLACK}
                      style={[Styles.marginRight12]}
                    />
                    <Text
                      style={[
                        Styles.poppinsMedium,
                        Styles.fontSize16,
                        Styles.lineHeight16,
                        Styles.colorBlack,
                      ]}
                    >
                      {item?.title}
                    </Text>
                  </View>
                  {step > item?.id && (
                    <TouchableOpacity
                      activeOpacity={0.8}
                      style={[Styles.rowCenter]}
                      onPress={() => _handleEdit(item?.id)}
                    >
                      <Icon
                        name={'edit'}
                        size={scaleWidth(16)}
                        color={COLORS.PRIMARY}
                        style={[Styles.marginRight4]}
                      />
                      <Text
                        style={[
                          Styles.poppinsRegular,
                          Styles.fontSize10,
                          Styles.lineHeight16,
                          Styles.colorPrimary,
                        ]}
                      >
                        Edit
                      </Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            );
          })}
        </View>
      </ScrollView>
      <View style={[Styles.margin16]}>
        <PrimaryButton
          type={1}
          loading={false}
          isDisabled={false}
          card={false}
          label={stepData[step - 1]?.button_title}
          onPress={() => _handleEdit(step)}
        />
      </View>
    </SafeAreaView>
  );
};

export default KycSummary;
