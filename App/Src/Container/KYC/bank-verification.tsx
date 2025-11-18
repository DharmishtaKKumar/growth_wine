/* File : bank-verification.tsx
 * Description :bank verification screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */
import React from 'react';
import { View, Text, Image, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';

// manual import
import { Styles } from '../../../Theme';
import { PrimaryButton } from '../../Component/Button';
import Images from '../../../Assets/Images';
import { Statusbar } from '../../Component/Statusbar';
import { CustomNavBar } from '../../Component/Header';

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  'kyc-summary': { step: number };
};

type NavigationType = StackNavigationProp<RootStackParamList>;

const BankVerification: React.FC = () => {
  // useNavigation variable
  const navigation = useNavigation<NavigationType>();

  // Function - handle next
  const _handleNext = () => {
    navigation.replace('kyc-summary', { step: 3 });
  };

  return (
    <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]} edges={['top']}>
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
        <View style={[Styles.marginBottom42]}>
          <Text
            style={[
              Styles.poppinsMedium,
              Styles.fontSize16,
              Styles.lineHeight20,
              Styles.colorBlack,
              Styles.marginBottom4,
            ]}
          >
            Bank account verified!
          </Text>
          <Text
            style={[
              Styles.poppinsRegular,
              Styles.fontSize14,
              Styles.lineHeight20,
              Styles.colorGraniteGray,
            ]}
          >
            ₹1 will be debited from the following account and refunded within 48 hours
          </Text>
        </View>
        <View style={[Styles.center, Styles.marginTop6, Styles.marginBottom32]}>
          <Image source={Images.success} style={[Styles.HeightWidth100]} />
        </View>
        <View
          style={[
            Styles.alignSelfCenter,
            Styles.FullWidth,
            Styles.backgroundColorIvoryBlue,
            Styles.borderRadius16,
            Styles.padding16,
            Styles.marginTop32,
          ]}
        >
          <View style={[Styles.row]}>
            <Image
              source={Images.axis}
              style={[Styles.Height32, Styles.Width32, Styles.marginRight12]}
            />
            <View>
              <Text
                style={[
                  Styles.poppinsRegular,
                  Styles.fontSize16,
                  Styles.lineHeight20,
                  Styles.colorBlack,
                ]}
              >
                Axis Bank
              </Text>
              <View style={[Styles.rowCenter, Styles.marginVertical2]}>
                <View
                  style={[
                    Styles.HeightWidth4,
                    Styles.backgroundColorGraniteGray,
                    Styles.borderRadius8,
                    Styles.marginRight2,
                  ]}
                />
                <View
                  style={[
                    Styles.HeightWidth4,
                    Styles.backgroundColorGraniteGray,
                    Styles.borderRadius8,
                    Styles.marginRight2,
                  ]}
                />
                <View
                  style={[
                    Styles.HeightWidth4,
                    Styles.backgroundColorGraniteGray,
                    Styles.borderRadius8,
                    Styles.marginRight2,
                  ]}
                />
                <View
                  style={[
                    Styles.HeightWidth4,
                    Styles.backgroundColorGraniteGray,
                    Styles.borderRadius8,
                    Styles.marginRight2,
                  ]}
                />
                <Text
                  style={[
                    Styles.poppinsRegular,
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.colorGraniteGray,
                  ]}
                >
                  9204
                </Text>
              </View>
              <View style={[Styles.rowCenter]}>
                <Text
                  style={[
                    Styles.poppinsRegular,
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.colorGraniteGray,
                    Styles.marginRight2,
                  ]}
                >
                  Aman Qureshi
                </Text>
                <View
                  style={[
                    Styles.HeightWidth4,
                    Styles.backgroundColorGraniteGray,
                    Styles.borderRadius8,
                    Styles.marginRight2,
                  ]}
                />
                <Text
                  style={[
                    Styles.poppinsRegular,
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.colorGraniteGray,
                  ]}
                >
                  IFSC:AXBK00001234
                </Text>
              </View>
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
          label="Next"
          onPress={_handleNext}
        />
      </View>
    </SafeAreaView>
  );
};

export default BankVerification;
