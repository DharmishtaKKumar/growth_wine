/*
 *   File : payment-method.jsx
 *   Author URI : https://evoqins.com
 *   Description : payment method modal
 *   Integrations : nil
 *   Version : v1.1
 */
import React, { useEffect, useState } from 'react';
import { Image, Modal, Text, TouchableOpacity, View } from 'react-native';
import { COLORS, Styles } from '../../../Theme';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import COLOUR from '../../../Theme/colors';
import { PrimaryButton } from '../Button';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// props
type SetPaymentProp = {
  show: boolean;
  payment_data: any;
  onPrimaryButtonHandle?: (id: any) => void;
  onPress?: (id: any) => void;
  onClose?: () => void;
  loading: boolean;
};

const PaymentMethodModal: React.FC<SetPaymentProp> = (props: SetPaymentProp) => {
  const insets = useSafeAreaInsets();
  const [data, setData] = useState<any>(props.payment_data);
  const [selectedPaymentId, setSelectedPaymentId] = useState<number>(data[0]?.id);

  useEffect(() => {
    setData(props.payment_data);
  }, [props.payment_data]);

  // handle onClose
  const _onClose = () => {
    props.onClose?.();
  };

  //Function to select the payment type
  const _handleSelectPayment = (id: number) => {
    setSelectedPaymentId(id);
    props.onPress?.(id);
  };

  const _handlePrimary = () => {
    props.onPrimaryButtonHandle?.(selectedPaymentId);
  };

  return (
    <Modal statusBarTranslucent animationType="fade" transparent visible={props.show}>
      <View
        style={[
          Styles.flexOne,
          Styles.alignItemsCenter,
          Styles.justifyFlexEnd,
          Styles.backgroundColorModal,
          { paddingBottom: insets.bottom },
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
          <View
            style={[
              Styles.row,
              Styles.spaceBetween,
              Styles.alignItemsCenter,
              Styles.marginBottom16,
            ]}
          >
            <Text
              style={[
                Styles.fontSize14,
                Styles.lineHeight28,
                Styles.poppinsSemiBold,
                Styles.colorBlack,
              ]}
            >
              Select payment method
            </Text>

            <TouchableOpacity activeOpacity={0.7} onPress={() => _onClose()}>
              <Icon name={'close'} size={scaleWidth(16)} color={COLORS.DAVY_GREY} />
            </TouchableOpacity>
          </View>

          <View
            style={[
              Styles.backgroundColorGhostWhite,
              Styles.borderWidth1,
              Styles.borderColorLightishPurple,
              Styles.borderRadius16,
              Styles.paddingVertical8,
              Styles.paddingHorizontal4,
            ]}
          >
            <View>
              {data?.map((item, index) => {
                return (
                  <>
                    <TouchableOpacity
                      activeOpacity={0.8}
                      onPress={() => _handleSelectPayment(item.id)}
                      style={[
                        Styles.row,
                        Styles.spaceBetween,
                        Styles.alignItemsCenter,
                        Styles.marginHorizontal4,
                      ]}
                    >
                      <View style={[Styles.row, Styles.alignItemsCenter]}>
                        <Image
                          source={{ uri: item.image }}
                          style={[
                            Styles.Height32,
                            Styles.Width47,
                            Styles.borderRadius6,
                            Styles.marginRight4,
                          ]}
                        />
                        <Text
                          style={[
                            Styles.fontSize12,
                            Styles.lineHeight24,
                            Styles.colorBlack,
                            Styles.poppinsRegular,
                          ]}
                        >
                          {item.label}
                        </Text>
                      </View>
                      <View>
                        <Icon
                          name={
                            selectedPaymentId == item.id ? 'selected-circle' : 'unselected-radio'
                          }
                          size={scaleWidth(16)}
                          color={
                            selectedPaymentId == item.id ? COLOUR.PRIMARY : COLOUR.LIGHT_GREYISH
                          }
                        />
                      </View>
                    </TouchableOpacity>
                    {index != data.length - 1 && (
                      <View
                        style={[
                          Styles.Height1,
                          Styles.paddingHorizontal16,
                          Styles.backgroundColorLightPurple,
                          Styles.borderTopLeftRadius2,
                          Styles.borderTopRightRadius2,
                          Styles.marginVertical8,
                        ]}
                      />
                    )}
                  </>
                );
              })}
            </View>
          </View>

          <View style={[Styles.marginTop20]}>
            <PrimaryButton
              label={'Continue'}
              type={1}
              isDisabled={props.loading}
              loading={props.loading}
              card={false}
              onPress={() => _handlePrimary()}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default PaymentMethodModal;
