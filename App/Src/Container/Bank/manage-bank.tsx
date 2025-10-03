/*
 *   File : manage-bank.tsx
 *   Author URI : https://evoqins.com
 *   Description : manage bank screen
 *   Integrations :nil
 *   Version : v1.1
 */
import React from 'react';
import { View, Text, ScrollView, FlatList, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';

// manual import
import { COLORS, Styles } from '../../../Theme';
import { CustomNavBar } from '../../Component/Header';
import Images from '../../../Assets/Images';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { PrimaryButton } from '../../Component/Button';
import { Statusbar } from '../../Component/StatusBar';

// define types
type RootStackParamList = {
  'bank-detail': { data: any };
  'add-new-bank': undefined;
};

// define navigation type
type NavigationType = StackNavigationProp<RootStackParamList>;

const BANK_LIST = [
  {
    id: 1,
    name: 'Federal Bank - 6542',
    image: Images.federal,
    is_primary: true,
  },
  {
    id: 2,
    name: 'IDBI Bank - 4621',
    image: Images.idbi,
  },
  {
    id: 3,
    name: 'Federal Bank - 4448',
    image: Images.federal,
  },
];

const ManageBank: React.FC = () => {
  // useNavigation variable
  const navigation = useNavigation<NavigationType>();

  // Function - handle bank detail
  const _handleBankDetail = (item: any) => {
    navigation.navigate('bank-detail', { data: item });
  };

  // Function - handle add bank
  const _handleAddBank = () => {
    navigation.navigate('add-new-bank');
  };

  return (
    <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]} edges={['top']}>
      <Statusbar type={1} />
      <ScrollView
        style={[Styles.flexOne, Styles.paddingVertical16]}
        keyboardShouldPersistTaps={'always'}
        bounces={false}
        overScrollMode="never"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          //   Styles.flexGrowOne,
          Styles.paddingHorizontal16,
          Styles.paddingBottom50,
        ]}
      >
        <CustomNavBar type={1} navigationEnabled={true} title="Manage Bank" />
        <FlatList
          data={BANK_LIST}
          bounces={false}
          overScrollMode="never"
          keyboardShouldPersistTaps="always"
          showsVerticalScrollIndicator={false}
          keyExtractor={(item, index) => `key-${index}`}
          contentContainerStyle={[Styles.marginTop16, Styles.marginBottom8]}
          renderItem={({ item }) => {
            return (
              <View
                style={[
                  Styles.padding16,
                  Styles.paddingVertical18,
                  Styles.borderWidth1,
                  Styles.borderRadius16,
                  Styles.borderColorAmericanSilver,
                  Styles.marginBottom16,
                ]}
              >
                <TouchableOpacity
                  activeOpacity={0.8}
                  style={[Styles.rowSpaceCenter]}
                  onPress={() => _handleBankDetail(item)}
                >
                  <View style={[Styles.rowCenter]}>
                    <Image
                      source={item.image}
                      style={[Styles.HeightWidth28, Styles.borderRadius82, Styles.marginRight18]}
                    />
                    <Text
                      style={[
                        Styles.poppinsRegular,
                        Styles.fontSize12,
                        Styles.lineHeight16,
                        Styles.colorPureBlack,
                        Styles.marginRight8,
                      ]}
                    >
                      {item.name}
                    </Text>
                    {item.is_primary && (
                      <View
                        style={[
                          Styles.paddingHorizontal4,
                          Styles.backgroundColorMacaroni,
                          Styles.borderRadius4,
                        ]}
                      >
                        <Text
                          style={[
                            Styles.poppinsMedium,
                            Styles.fontSize10,
                            Styles.lineHeight16,
                            Styles.colorBlack,
                          ]}
                        >
                          Primary
                        </Text>
                      </View>
                    )}
                  </View>
                  <Icon name="right-arrow" size={scaleWidth(20)} color={COLORS.PRIMARY} />
                </TouchableOpacity>
              </View>
            );
          }}
        />

        <PrimaryButton
          type={1}
          isDisabled={false}
          loading={false}
          card={false}
          label="Add bank account"
          onPress={_handleAddBank}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default ManageBank;
