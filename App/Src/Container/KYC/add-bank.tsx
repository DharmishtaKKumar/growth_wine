/* File : add-bank.tsx
 * Description :add bank screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */
import React, { useState } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';

// manual import
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import { Statusbar } from '../../Component/Statusbar';
import { CustomNavBar } from '../../Component/Header';
import { PrimaryButton } from '../../Component/Button';
import Images from '../../../Assets/Images';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  'link-bank-upi': undefined;
  'link-bank-manual': undefined;
};

type NavigationType = StackNavigationProp<RootStackParamList>;

const AddBank: React.FC = () => {
  // useNavigation variable
  const navigation = useNavigation<NavigationType>();
  // useState variables
  const [verifyWithUPI, setVerifyWithUPI] = useState<boolean | null>(null);

  // handle on press items
  const _handleOnPressItem = (id: number) => {
    if (id == 1) {
      setVerifyWithUPI(true);
    } else {
      setVerifyWithUPI(false);
    }
  };

  // Function - handle add bank
  const _handleBank = () => {
    if (verifyWithUPI == true) {
      navigation.navigate('link-bank-upi');
    } else {
      navigation.navigate('link-bank-manual');
    }
  };

  return (
    <SafeAreaView
      style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
      forceInsets={CONSTANTS.forceInset}
    >
      <Statusbar type={1} />
      <View style={[Styles.paddingHorizontal16, Styles.paddingTop8]}>
        <CustomNavBar navigationEnabled={true} type={1} title="Account Setup" />
      </View>
      <ScrollView
        keyboardShouldPersistTaps={'always'}
        bounces={false}
        overScrollMode="never"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[Styles.paddingHorizontal16, Styles.paddingBottom16]}
      >
        {/* <CustomNavBar navigationEnabled={true} type={1} title="Account setup" /> */}
        <View style={[Styles.marginBottom16]}>
          <Text
            style={[
              Styles.poppinsMedium,
              Styles.fontSize16,
              Styles.lineHeight20,
              Styles.colorBlack,
              Styles.marginBottom4,
            ]}
          >
            Link your bank account
          </Text>
          <Text
            style={[
              Styles.poppinsRegular,
              Styles.fontSize14,
              Styles.lineHeight20,
              Styles.colorGraniteGray,
            ]}
          >
            We will deposit ₹1 to verify your account
          </Text>
        </View>
        <View style={[Styles.flexOne, Styles.alignItemsCenter]}>
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => _handleOnPressItem(1)}
            style={[
              Styles.FullWidth,
              Styles.padding16,
              Styles.borderWidth1,
              Styles.borderColorGray,
              Styles.borderRadius16,
              Styles.marginBottom16,
            ]}
          >
            <View style={[Styles.rowSpaceCenter, Styles.marginBottom4]}>
              <View style={[Styles.rowCenter]}>
                <Text
                  style={[
                    Styles.poppinsMedium,
                    Styles.fontSize14,
                    Styles.lineHeight20,
                    Styles.colorBlack,
                    Styles.marginRight6,
                  ]}
                >
                  Verify bank with UPI
                </Text>
                <View style={[Styles.rowCenter]}>
                  <Image
                    source={Images.flash}
                    style={[Styles.HeightWidth16, Styles.marginRight4]}
                  />
                  <Text
                    style={[
                      Styles.poppinsRegular,
                      Styles.fontSize10,
                      Styles.lineHeight14,
                      Styles.colorPrimary,
                    ]}
                  >
                    10x faster
                  </Text>
                </View>
              </View>
              <Icon
                name={verifyWithUPI == true ? 'radio-checked' : 'unselected-radio'}
                size={scaleWidth(24)}
                color={verifyWithUPI == true ? COLORS.PRIMARY : '#CAC9CB'}
              />
            </View>
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.fontSize12,
                Styles.lineHeight18,
                Styles.colorGraniteGray,
                Styles.marginBottom8,
              ]}
            >
              ₹1 for verification, instant refund
            </Text>
            <View style={[Styles.rowCenter]}>
              <Image
                source={Images.phonepe}
                style={[Styles.Height24, Styles.Width24, Styles.marginRight8]}
              />
              <Image
                source={Images.googlepay}
                style={[Styles.Height24, Styles.Width24, Styles.marginRight8]}
              />
              <Image
                source={Images.paytm}
                style={[Styles.Height24, Styles.Width24, Styles.marginRight8]}
              />
              <Image
                source={Images.amazonpay}
                style={[Styles.Height24, Styles.Width24, Styles.marginRight6]}
              />
              <Text
                style={[
                  Styles.poppinsRegular,
                  Styles.fontSize10,
                  Styles.lineHeight18,
                  Styles.colorGraniteGray,
                ]}
              >
                +5 more
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => _handleOnPressItem(2)}
            style={[
              Styles.FullWidth,
              Styles.padding16,
              Styles.borderWidth1,
              Styles.borderColorGray,
              Styles.borderRadius16,
            ]}
          >
            <View style={[Styles.rowSpaceCenter, Styles.marginBottom4]}>
              <Text
                style={[
                  Styles.poppinsMedium,
                  Styles.fontSize14,
                  Styles.lineHeight20,
                  Styles.colorBlack,
                  Styles.marginRight6,
                ]}
              >
                Add bank details manually
              </Text>

              <Icon
                name={verifyWithUPI == false ? 'radio-checked' : 'unselected-radio'}
                size={scaleWidth(24)}
                color={verifyWithUPI == false ? COLORS.PRIMARY : '#CAC9CB'}
              />
            </View>
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.fontSize12,
                Styles.lineHeight18,
                Styles.colorGraniteGray,
                Styles.marginBottom8,
              ]}
            >
              Provide bank account details
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
      <View style={[Styles.margin16]}>
        <PrimaryButton
          type={1}
          loading={false}
          isDisabled={verifyWithUPI == null}
          card={false}
          label="Add bank account"
          onPress={_handleBank}
        />
      </View>
    </SafeAreaView>
  );
};

export default AddBank;
