/*
 *   File : basket-info.jsx
 *   Author URI : https://evoqins.com
 *   Description : basket info modal
 *   Integrations : nil
 *   Version : v1.1
 */
import React from 'react';
import { Modal, Text, TouchableOpacity, View } from 'react-native';
import { COLORS, Styles } from '../../../Theme';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { _formatToRupees } from '../../../Helper/converter';
import { PrimaryButton } from '../Button';

// props
type SetBasketInfoProp = {
  show: boolean;
  onClose?: () => void;
  description: string;
  features: any;
};

const BasketInfoModal: React.FC<SetBasketInfoProp> = (props: SetBasketInfoProp) => {
  // handle onClose
  const _onClose = () => {
    props.onClose?.();
  };

  //Function to handle the primary button
  const _handleContinue = () => {
    props.onClose();
  };

  return (
    <Modal statusBarTranslucent animationType="fade" transparent visible={props.show}>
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
            Styles.Width352,
            Styles.padding16,
            Styles.borderTopRightRadius24,
            Styles.borderTopLeftRadius24,
            Styles.backgroundColorWhite,
            Styles.paddingBottom32,
          ]}
        >
          <View style={[Styles.row, Styles.rowCenter, Styles.spaceBetween]}>
            <Text
              style={[
                Styles.fontSize14,
                Styles.lineHeight28,
                Styles.poppinsSemiBold,
                Styles.colorBlack,
              ]}
            >
              Why choose this basket?
            </Text>
            <TouchableOpacity activeOpacity={0.7} onPress={() => _onClose()}>
              <Icon name={'close'} size={scaleWidth(16)} color={COLORS.DAVY_GREY} />
            </TouchableOpacity>
          </View>

          <View style={[Styles.paddingTop16]}>
            <Text
              style={[
                Styles.fontSize14,
                Styles.lineHeight22,
                Styles.poppinsRegular,
                Styles.colorBlack,
                Styles.textAlignLeft,
                Styles.paddingRight8,
              ]}
            >
              {props.description}
            </Text>
            {props.features?.map((item: any, index: number) => {
              return (
                <View key={index} style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop8]}>
                  <Icon
                    name={'selected'}
                    size={scaleWidth(16)}
                    style={[Styles.paddingRight8, Styles.colorSuccessGreen]}
                  />
                  <Text
                    style={[
                      Styles.fontSize14,
                      Styles.lineHeight24,
                      Styles.poppinsMedium,
                      Styles.colorBlack,
                    ]}
                  >
                    {item}
                  </Text>
                </View>
              );
            })}
            {/* <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop8]}>
              <Icon
                name={'selected'}
                size={scaleWidth(16)}
                style={[Styles.paddingRight8, Styles.colorSuccessGreen]}
              />
              <Text
                style={[
                  Styles.fontSize14,
                  Styles.lineHeight24,
                  Styles.poppinsMedium,
                  Styles.colorBlack,
                ]}
              >
                Risk-aligned strategy
              </Text>
            </View> */}

            {/* <View style={[Styles.row, Styles.alignItemsCenter]}>
              <Icon
                name={'selected'}
                size={scaleWidth(16)}
                style={[Styles.paddingRight8, Styles.colorSuccessGreen]}
              />
              <Text
                style={[
                  Styles.fontSize14,
                  Styles.lineHeight24,
                  Styles.poppinsMedium,
                  Styles.colorBlack,
                ]}
              >
                Tailored to your goal
              </Text>
            </View>

            <View style={[Styles.row, Styles.alignItemsCenter]}>
              <Icon
                name={'selected'}
                size={scaleWidth(16)}
                style={[Styles.paddingRight8, Styles.colorSuccessGreen]}
              />
              <Text
                style={[
                  Styles.fontSize14,
                  Styles.lineHeight24,
                  Styles.poppinsMedium,
                  Styles.colorBlack,
                ]}
              >
                Expert-curated funds
              </Text>
            </View> */}
          </View>
          <View style={[Styles.marginTop16, Styles.paddingBottom8, Styles.backgroundColorWhite]}>
            <PrimaryButton
              label="Got it"
              type={1}
              isDisabled={false}
              loading={false}
              card={false}
              onPress={_handleContinue}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default BasketInfoModal;
