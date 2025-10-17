/* File : resume-kyc.tsx
 * Description : Drop Down modal component
 * Author URI : https://evoqins.com
 * Integrations : NA
 * Version : v1.1
 */
import React, { useEffect, useState } from 'react';
import { Modal, Text, TouchableOpacity, View } from 'react-native';

// manual import
import { COLORS, Styles } from '../../../Theme';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';

type ResumeKycModalProps = {
  show: boolean;
  step: number;
  onResume: () => void;
  onClose: () => void;
};

const ResumeKycModal: React.FC<ResumeKycModalProps> = (props: ResumeKycModalProps) => {
  // useState variable
  // const [visible, setVisible] = useState<boolean>(props.show);
  const [step, setStep] = useState<number>(3);

  useEffect(() => {
    if (props.step) {
      setStep(props.step);
    }
  }, [props.step]);

  const _handleClose = () => {
    props.onClose();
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
            <View style={[Styles.marginBottom16]}>
              <Text
                style={[
                  Styles.poppinsRegular,
                  Styles.fontSize10,
                  Styles.lineHeight14,
                  step > 1 ? Styles.colorSuccessGreen : Styles.colorLavender,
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
                      Styles.lineHeight22,
                      Styles.colorBlack,
                    ]}
                  >
                    Enter personal details
                  </Text>
                </View>
              </View>
            </View>
            <View style={[Styles.marginBottom16]}>
              <Text
                style={[
                  Styles.poppinsRegular,
                  Styles.fontSize10,
                  Styles.lineHeight14,
                  step > 2 ? Styles.colorSuccessGreen : Styles.colorLavender,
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
                      Styles.lineHeight22,
                      Styles.colorBlack,
                    ]}
                  >
                    Verify & link your bank
                  </Text>
                </View>
              </View>
            </View>
            <View style={[Styles.marginBottom16]}>
              <Text
                style={[
                  Styles.poppinsRegular,
                  Styles.fontSize10,
                  Styles.lineHeight14,
                  step > 3 ? Styles.colorSuccessGreen : Styles.colorLavender,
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
                      Styles.lineHeight22,
                      Styles.colorBlack,
                    ]}
                  >
                    Link nominee
                  </Text>
                </View>
              </View>
            </View>
            <View style={[Styles.marginBottom16]}>
              <Text
                style={[
                  Styles.poppinsRegular,
                  Styles.fontSize10,
                  Styles.lineHeight14,
                  step > 4 ? Styles.colorSuccessGreen : Styles.colorLavender,
                ]}
              >
                Step 4
              </Text>
              <View style={[Styles.rowSpace, Styles.alignItemsFlexEnd]}>
                <View style={[Styles.marginTop8, Styles.rowCenter]}>
                  <Icon
                    name={step > 4 ? 'check-filled' : 'document'}
                    size={scaleWidth(24)}
                    color={step > 3 ? COLORS.SUCCESS_GREEN : COLORS.PURE_BLACK}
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
                    Link address with aadhaar
                  </Text>
                </View>
              </View>
            </View>
            <View style={[Styles.marginBottom16]}>
              <Text
                style={[
                  Styles.poppinsRegular,
                  Styles.fontSize10,
                  Styles.lineHeight14,
                  step > 5 ? Styles.colorSuccessGreen : Styles.colorLavender,
                ]}
              >
                Step 5
              </Text>
              <View style={[Styles.rowSpace, Styles.alignItemsFlexEnd]}>
                <View style={[Styles.marginTop8, Styles.rowCenter]}>
                  <Icon
                    name={step > 5 ? 'check-filled' : 'document'}
                    size={scaleWidth(24)}
                    color={step > 3 ? COLORS.SUCCESS_GREEN : COLORS.PURE_BLACK}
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
                    E-sign document
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default ResumeKycModal;
