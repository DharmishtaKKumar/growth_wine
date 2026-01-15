/* File : resume-kyc.tsx
 * Description : Drop Down modal component
 * Author URI : https://evoqins.com
 * Integrations : NA
 * Version : v1.1
 */
import React, { useEffect, useRef, useState } from 'react';
import { BackHandler, Modal, Text, TouchableOpacity, View } from 'react-native';

// manual import
import { COLORS, Styles } from '../../../Theme';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { _getKYCStatus } from '../../../Helper';
import { useSelector } from 'react-redux';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { PrimaryButton } from '../Button';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type ResumeKycModalProps = {
  show: boolean;
  step: number;
  onResume: () => void;
  onClose: () => void;
};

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

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  'add-personal-details': undefined;
  'add-bank': undefined;
  'add-nominee': undefined;
  'add-address': undefined;
};

type NavigationType = StackNavigationProp<RootStackParamList>;

const ResumeKycModal: React.FC<ResumeKycModalProps> = (props: ResumeKycModalProps) => {
  const insets = useSafeAreaInsets();
  // useNavigation variable
  const navigation = useNavigation<NavigationType>();

  // useSelector variable
  const SIGNUP_PROGRESS_DATA = useSelector((state: any) => state.Reducer.SIGNUP_PROGRESS_DATA);

  const isFocused = useIsFocused();

  const backTimeout = useRef(null);

  const [stepData, setStepData] = useState<any>([]);
  const [step, setStep] = useState<number>(0);
  const [isKycUser, setIsKycUser] = useState<boolean>(false);
  const [isNri, setIsNri] = useState<boolean>(false);

  useEffect(() => {
    if (isFocused == true) {
      _getKycData();
    }
  }, [isFocused]);

  useEffect(() => {
    if (props.step) {
      setStep(props.step);
    }
  }, [props.step]);

  const _handleClose = () => {
    props.onClose();
  };

  // updating data
  async function _getKycData() {
    const response = await _getKYCStatus();
    console.log(response);
    // setUpdate(new Date());
  }

  useEffect(() => {
    console.log('SIGNUP_PROGRESS_DATA ==>', SIGNUP_PROGRESS_DATA);
    setStep(SIGNUP_PROGRESS_DATA.current_step);
    setIsKycUser(SIGNUP_PROGRESS_DATA.kyc_user);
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
      _handleClose();
      backTimeout.current = null;
    }, 1000);
    return true;
  };

  const _handleEdit = () => {
    _handleClose();
    // if (id == 1) {
    //   navigation.navigate('add-personal-details');
    // } else if (id == 2) {
    //   navigation.navigate('add-bank');
    // } else if (id == 3) {
    //   navigation.navigate('add-nominee');
    // } else if (id == 4) {
    //   console.log('edit address');
    // }
    navigation.navigate('kyc-summary');
  };

  return (
    <Modal
      animationType="fade"
      statusBarTranslucent
      transparent
      visible={props.show}
      onRequestClose={_handleClose}
    >
      <View style={[Styles.flexOne, Styles.justifyFlexEnd, Styles.backgroundColorModal]}>
        <View
          style={[
            Styles.borderTopLeftRadius12,
            Styles.borderTopRightRadius12,
            Styles.backgroundColorWhite,
            Styles.padding16,
            { paddingBottom: insets.bottom + scaleWidth(16) },
          ]}
        >
          <View style={[Styles.rowSpaceCenter, Styles.marginBottom4]}>
            <Text
              style={[
                Styles.poppinsMedium,
                Styles.fontSize14,
                Styles.lineHeight16,
                Styles.colorBlack,
              ]}
            >
              You’re almost there!
            </Text>
            <TouchableOpacity
              activeOpacity={0.8}
              hitSlop={{ right: 10, left: 10, bottom: 10, top: 10 }}
              onPress={_handleClose}
            >
              <Icon name="close" size={scaleWidth(14)} color={COLORS.DAVY_GREY} />
            </TouchableOpacity>
          </View>
          <Text
            style={[
              Styles.poppinsRegular,
              Styles.fontSize12,
              Styles.lineHeight16,
              Styles.colorTextGrey,
              Styles.marginBottom16,
            ]}
          >
            Get a personalised experience and easy setup across growthvine app.
          </Text>
          <View>
            {stepData?.map((item: any, index: number) => {
              return (
                <View
                  key={item.id?.toString() || index?.toString()}
                  style={[Styles.marginBottom16]}
                >
                  <Text
                    style={[
                      Styles.poppinsRegular,
                      Styles.fontSize10,
                      Styles.lineHeight14,
                      step > index + 1 ? Styles.colorSuccessGreen : Styles.colorLavender,
                    ]}
                  >
                    Step {item?.id}
                  </Text>
                  <View style={[Styles.rowSpace, Styles.alignItemsFlexEnd]}>
                    <View style={[Styles.marginTop8, Styles.rowCenter]}>
                      <Icon
                        name={step > index + 1 ? item?.activeIcon : item?.icon}
                        size={scaleWidth(24)}
                        color={step > index + 1 ? COLORS.SUCCESS_GREEN : COLORS.PURE_BLACK}
                        style={[Styles.marginRight12]}
                      />
                      <Text
                        style={[
                          Styles.poppinsMedium,
                          Styles.fontSize16,
                          Styles.lineHeight22,
                          Styles.colorBlack,
                        ]}
                      >
                        {item?.title}
                      </Text>
                    </View>
                  </View>
                </View>
              );
            })}
          </View>
          <View style={[Styles.marginTop8]}>
            <PrimaryButton
              type={1}
              loading={false}
              isDisabled={false}
              card={false}
              label={'Resume account creation'}
              onPress={_handleEdit}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default ResumeKycModal;
