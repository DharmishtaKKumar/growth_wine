/* File : kyc-summary.tsx
 * Description :kyc summary screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */
import React, { useEffect, useRef, useState } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, BackHandler } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp, useNavigation } from '@react-navigation/native';

// manual import
import { COLORS, Styles } from '../../../Theme';
import { Statusbar } from '../../Component/Statusbar';
import { PrimaryButton } from '../../Component/Button';
import Images from '../../../Assets/Images';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  'add-personal-details': undefined;
  'add-bank': undefined;
  'add-nominee': undefined;
  'add-address': undefined;
};

type NavigationType = StackNavigationProp<RootStackParamList>;

// Define the type for navigation props
type KycSummaryRouteProp = RouteProp<any, any>; // Adjust according to your navigation setup

// Define the type for component props
type KycSummaryRouteProps = {
  route: KycSummaryRouteProp;
};

const KycSummary: React.FC<KycSummaryRouteProps> = (props: KycSummaryRouteProps) => {
  // useNavigation variable
  const navigation = useNavigation<NavigationType>();

  const backTimeout = useRef(null);

  // useState variables
  const [step, setStep] = useState<number>(1);

  useEffect(() => {
    if (props.route.params?.step) {
      setStep(props.route.params?.step);
    }
  }, [props.route.params?.step]);

  // back button press
  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', _handleBack);
    return () => backHandler.remove();
  }, []);

  // Function - handle back
  const _handleBack = () => {
    if (backTimeout.current) {
      clearTimeout(backTimeout.current);
    }

    backTimeout.current = setTimeout(() => {
      navigation.replace('DrawerScreen');
      backTimeout.current = null;
    }, 1000);
    return true;
  };

  // Function - handle proceed
  const _handleProceed = () => {
    if (step == 1) {
      navigation.navigate('add-personal-details');
    } else if (step == 2) {
      navigation.navigate('add-bank');
    } else if (step == 3) {
      navigation.navigate('add-nominee');
    } else {
      navigation.navigate('add-address');
    }
  };

  const _handleEdit = (id: number) => {
    if (id == 1) {
      navigation.navigate('add-personal-details');
    } else if (id == 2) {
      navigation.navigate('add-bank');
    } else if (id == 3) {
      navigation.navigate('add-nominee');
    } else {
      console.log('edit address');
    }
  };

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
          <View
            style={[
              Styles.borderWidth1,
              Styles.padding12,
              Styles.borderRadius16,
              step === 1
                ? Styles.borderColorPrimary
                : step > 1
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
              Step 1
            </Text>
            <View style={[Styles.rowSpace, Styles.alignItemsFlexEnd]}>
              <View style={[Styles.marginTop8, Styles.rowCenter]}>
                <Icon
                  name={step > 1 ? 'check-filled' : 'user-id'}
                  size={scaleWidth(24)}
                  color={step > 1 ? COLORS.SUCCESS_GREEN : COLORS.PURE_BLACK}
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
                  Enter personal details
                </Text>
              </View>
              {step > 1 && (
                <TouchableOpacity
                  activeOpacity={0.8}
                  style={[Styles.rowCenter]}
                  onPress={() => _handleEdit(1)}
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
          <View
            style={[
              Styles.borderWidth1,
              Styles.padding12,
              Styles.borderRadius16,
              step === 2
                ? Styles.borderColorPrimary
                : step > 2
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
              Step 2
            </Text>
            <View style={[Styles.rowSpace, Styles.alignItemsFlexEnd]}>
              <View style={[Styles.marginTop8, Styles.rowCenter]}>
                <Icon
                  name={step > 2 ? 'check-filled' : 'bank'}
                  size={scaleWidth(24)}
                  color={step > 2 ? COLORS.SUCCESS_GREEN : COLORS.PURE_BLACK}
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
                  Verify & link your bank
                </Text>
              </View>
              {step > 2 && (
                <TouchableOpacity
                  activeOpacity={0.8}
                  style={[Styles.rowCenter]}
                  onPress={() => _handleEdit(2)}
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
          <View
            style={[
              Styles.borderWidth1,
              Styles.padding12,
              Styles.borderRadius16,
              step === 3
                ? Styles.borderColorPrimary
                : step > 3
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
              Step 3
            </Text>
            <View style={[Styles.rowSpace, Styles.alignItemsFlexEnd]}>
              <View style={[Styles.marginTop8, Styles.rowCenter]}>
                <Icon
                  name={step > 3 ? 'check-filled' : 'user-fav'}
                  size={scaleWidth(24)}
                  color={step > 3 ? COLORS.SUCCESS_GREEN : COLORS.PURE_BLACK}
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
                  Link nominee
                </Text>
              </View>
              {step > 3 && (
                <TouchableOpacity
                  activeOpacity={0.8}
                  style={[Styles.rowCenter]}
                  onPress={() => _handleEdit(3)}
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
          <View
            style={[
              Styles.borderWidth1,
              Styles.padding12,
              Styles.borderRadius16,
              step === 4
                ? Styles.borderColorPrimary
                : step > 4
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
              Step 4
            </Text>
            <View style={[Styles.rowSpace, Styles.alignItemsFlexEnd]}>
              <View style={[Styles.marginTop8, Styles.rowCenter]}>
                <Icon
                  name={step > 4 ? 'check-filled' : 'document'}
                  size={scaleWidth(24)}
                  color={step > 4 ? COLORS.SUCCESS_GREEN : COLORS.PURE_BLACK}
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
                  Link address
                </Text>
              </View>
              {step > 4 && (
                <TouchableOpacity
                  activeOpacity={0.8}
                  style={[Styles.rowCenter]}
                  onPress={() => _handleEdit(4)}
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
        </View>
      </ScrollView>
      <View style={[Styles.margin16]}>
        <PrimaryButton
          type={1}
          loading={false}
          isDisabled={false}
          card={false}
          label={
            step == 1
              ? 'Proceed to add personal details'
              : step == 2
              ? 'Proceed to link bank account'
              : step == 3
              ? 'Proceed to link nominee'
              : 'Proceed to link address'
          }
          onPress={_handleProceed}
        />
      </View>
    </SafeAreaView>
  );
};

export default KycSummary;
