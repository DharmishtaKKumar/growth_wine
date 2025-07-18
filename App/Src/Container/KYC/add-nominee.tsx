/* File : add-nominee.tsx
 * Description :add nominee screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';

// manual import
import { COLORS, Styles } from '../../../Theme';
import { PrimaryButton } from '../../Component/Button';
import { Statusbar } from '../../Component/StatusBar';
import { CustomNavBar } from '../../Component/Header';
import { scaleWidth } from '../../../Helper/responsive';
import Icon from '../../../Assets/icon';

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  'kyc-summary': { step: number };
  'add-nominee-details': undefined;
};

type NavigationType = StackNavigationProp<RootStackParamList>;

const AddNominee: React.FC = () => {
  // useNavigation variable
  const navigation = useNavigation<NavigationType>();
  // useState variables
  const [addNominee, setAddNominee] = useState<boolean | null>(null);

  // Function - handle on press items
  const _handleOnPressItem = (id: number) => {
    if (id == 1) {
      setAddNominee(true);
    } else {
      setAddNominee(false);
    }
  };

  // Function - handle next
  const _handleNext = () => {
    if (addNominee == true) {
      navigation.navigate('add-nominee-details');
    } else {
      navigation.navigate('kyc-summary', { step: 4 });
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
        <CustomNavBar navigationEnabled={true} type={1} title="Account setup" />
        <View style={[Styles.marginBottom24]}>
          <Text
            style={[
              Styles.poppinsMedium,
              Styles.fontSize16,
              Styles.lineHeight20,
              Styles.colorBlack,
              Styles.marginBottom4,
            ]}
          >
            Do you want to add a nominee?
          </Text>
          <Text
            style={[
              Styles.poppinsRegular,
              Styles.fontSize14,
              Styles.lineHeight20,
              Styles.colorGraniteGray,
            ]}
          >
            Your portfolio passed to nominee if needed
          </Text>
        </View>
        <View
          style={[
            Styles.FullWidth,
            Styles.alignSelfCenter,
            Styles.backgroundColorIvoryBlue,
            Styles.padding16,
            Styles.borderRadius16,
          ]}
        >
          <View
            style={[
              Styles.paddingBottom16,
              Styles.borderBottomWidth1,
              Styles.borderBottomColorGrey,
              { borderStyle: 'dashed' },
            ]}
          >
            <TouchableOpacity
              activeOpacity={0.8}
              style={[Styles.rowSpaceCenter]}
              onPress={() => _handleOnPressItem(1)}
            >
              <Text
                style={[
                  Styles.poppinsRegular,
                  Styles.fontSize14,
                  Styles.lineHeight20,
                  Styles.colorBlack,
                ]}
              >
                Yes, add nominee
              </Text>
              <Icon
                name={addNominee == true ? 'radio-checked' : 'unselected-radio'}
                size={scaleWidth(24)}
                color={addNominee == true ? COLORS.PRIMARY : '#CAC9CB'}
              />
            </TouchableOpacity>
          </View>
          <View style={[Styles.paddingBottom8, Styles.marginTop12]}>
            <TouchableOpacity
              activeOpacity={0.8}
              style={[Styles.rowSpaceCenter]}
              onPress={() => _handleOnPressItem(2)}
            >
              <Text
                style={[
                  Styles.poppinsRegular,
                  Styles.fontSize14,
                  Styles.lineHeight20,
                  Styles.colorBlack,
                ]}
              >
                No, I will do this later
              </Text>
              <Icon
                name={addNominee == false ? 'radio-checked' : 'unselected-radio'}
                size={scaleWidth(24)}
                color={addNominee == false ? COLORS.PRIMARY : '#CAC9CB'}
              />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
      {addNominee != null && (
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
      )}
    </SafeAreaView>
  );
};

export default AddNominee;
