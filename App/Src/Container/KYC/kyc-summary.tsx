/* File : kyc-summary.tsx
 * Description :kyc summary screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */
import React from 'react';
import { View, Text, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
// import { StackNavigationProp } from '@react-navigation/stack';
// import { useNavigation } from '@react-navigation/native';

// manual import
import { COLORS, Styles } from '../../../Theme';
import { Statusbar } from '../../Component/StatusBar';
import { CustomNavBar } from '../../Component/Header';
import { PrimaryButton } from '../../Component/Button';
import Images from '../../../Assets/Images';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';

// // Define the parameter types for each screen in the stack
// type RootStackParamList = {
//   'add-personal-details': undefined;
// };

// type NavigationType = StackNavigationProp<RootStackParamList>;

const KycSummary: React.FC = () => {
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
        <CustomNavBar navigationEnabled={true} type={1} />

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
              Styles.borderColorLight,
              Styles.marginVertical12,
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
            <View style={[Styles.marginTop8, Styles.rowCenter]}>
              <Icon
                name="user-id"
                size={scaleWidth(24)}
                color={COLORS.PURE_BLACK}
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
          </View>
          <View
            style={[
              Styles.borderWidth1,
              Styles.padding12,
              Styles.borderRadius16,
              Styles.borderColorLight,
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
            <View style={[Styles.marginTop8, Styles.rowCenter]}>
              <Icon
                name="bank"
                size={scaleWidth(24)}
                color={COLORS.PURE_BLACK}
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
          </View>
          <View
            style={[
              Styles.borderWidth1,
              Styles.padding12,
              Styles.borderRadius16,
              Styles.borderColorLight,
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
            <View style={[Styles.marginTop8, Styles.rowCenter]}>
              <Icon
                name="user-fav"
                size={scaleWidth(24)}
                color={COLORS.PURE_BLACK}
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
          </View>
          <View
            style={[
              Styles.borderWidth1,
              Styles.padding12,
              Styles.borderRadius16,
              Styles.borderColorLight,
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
            <View style={[Styles.marginTop8, Styles.rowCenter]}>
              <Icon
                name="document"
                size={scaleWidth(24)}
                color={COLORS.PURE_BLACK}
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
          </View>
        </View>
      </ScrollView>
      <View style={[Styles.margin16]}>
        <PrimaryButton
          type={1}
          loading={false}
          isDisabled={false}
          card={false}
          label="Proceed to add personal details"
        />
      </View>
    </SafeAreaView>
  );
};

export default KycSummary;
