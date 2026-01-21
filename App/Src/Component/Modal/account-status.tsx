/*
 *   File : account status modal.jsx
 *   Author URI : https://evoqins.com
 *   Description : account status modal modal
 *   Integrations : nil
 *   Version : v1.1
 */

import React, { useEffect, useState } from 'react';
import { View, Text, Modal, ImageBackground, TouchableOpacity } from 'react-native';

// manual import
import { PrimaryButton } from '../Button';
import { COLORS, Styles } from '../../../Theme';
import Images from '../../../Assets/Images';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';

// define types
type AccountStatusProps = {
  visible: boolean;
  onClose: () => void;
  onProceed: () => void;
  type: number; // 1 -> not kyc user; 2 -> kyc rejected; 3 ->kyc submitted 4 -> kyc in progress;
};

const AccountStatus: React.FC<AccountStatusProps> = (props: AccountStatusProps) => {
  const [visible, setVisible] = useState<boolean>(props.visible);
  const [type, setType] = useState<number>();
  const [title, setTitle] = useState<string>('');
  const [description, setDescription] = useState<string>('');

  useEffect(() => {
    setVisible(props.visible);
    setType(props.type);
    switch (props.type) {
      case 1:
        setTitle('KYC Verification Required');
        setDescription(
          'To start investing, you need to complete your KYC verification. This helps us keep your account secure and compliant with regulations.',
        );
        break;
      case 2:
        setTitle('Your KYC verification rejected');
        setDescription(
          'We couldn’t verify your KYC details. To continue investing, please complete your KYC',
        );
        break;
      case 3:
        setTitle('KYC Submitted');
        setDescription(
          'We’ve received your KYC details and are reviewing them. Please complete any remaining steps if required to avoid delays in your investment.',
        );
        break;
      case 4:
        setTitle('KYC verification in progress');
        setDescription(
          'Your KYC details are in progress. Please complete any pending steps to avoid delays in your investment.',
        );
        break;
      case 5:
        setTitle('KYC successfully submitted');
        setDescription(
          'Your KYC request has been submitted to KRA for verification, which will generally take 3-4 days. You will receive email notifications from KRA and the Growthvine app for any updates on the verification.',
        );
        break;
      default:
        break;
    }
  }, [props.type]);

  return (
    <Modal
      animationType={'fade'}
      statusBarTranslucent
      transparent
      visible={visible}
      onRequestClose={() => props.onClose()}
    >
      <View
        style={[
          Styles.flexOne,
          Styles.alignItemsCenter,
          Styles.justifyFlexEnd,
          Styles.backgroundColorModal,
        ]}
      >
        <View
          style={[
            Styles.Width360,
            Styles.paddingHorizontal6,
            Styles.paddingVertical4,
            Styles.borderTopLeftRadius24,
            Styles.borderTopRightRadius24,
            Styles.backgroundColorWhite,
          ]}
        >
          <ImageBackground
            source={Images.kyc_required}
            style={[Styles.Height172, Styles.Width340, Styles.paddingTop16, Styles.alignSelfCenter]}
          >
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => props.onClose()}
              style={[Styles.alignSelfFlexEnd, Styles.marginRight10, Styles.center]}
            >
              <Icon name="close" size={scaleWidth(14)} color={COLORS.BLACK} />
            </TouchableOpacity>
          </ImageBackground>
          <View style={[Styles.marginVertical16]}>
            <Text
              style={[
                Styles.poppinsSemiBold,
                Styles.fontSize16,
                Styles.lineHeight28,
                Styles.colorBlack,
                Styles.textAlignCenter,
              ]}
            >
              {title}
              {/* Redemption Successful! */}
            </Text>
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.fontSize14,
                Styles.colorGraniteGray,
                Styles.textAlignCenter,
              ]}
            >
              {description}
            </Text>
          </View>

          <View
            style={[
              Styles.rowCenter,
              Styles.spaceBetween,
              Styles.paddingHorizontal16,
              Styles.paddingBottom16,
            ]}
          >
            <View style={[Styles.flexTwo]}>
              <PrimaryButton
                type={type == 3 ? 1 : 2}
                loading={false}
                isDisabled={false}
                card={false}
                label={'Cancel'}
                onPress={() => props.onClose()}
              />
            </View>
            {type != 3 && (
              <View style={[Styles.flexTwo, Styles.marginLeft16]}>
                <PrimaryButton
                  type={1}
                  loading={false}
                  isDisabled={false}
                  card={false}
                  label={
                    type == 1 ? 'Create Account' : type == 5 ? 'Start Investing' : 'Complete KYC'
                  }
                  onPress={props.onProceed}
                />
              </View>
            )}
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default AccountStatus;
