/*
 *   File : mandate-list.tsx
 *   Author URI : https://evoqins.com
 *   Description : mandate list screen
 *   Integrations :nil
 *   Version : v1.1
 */
import React from 'react';
import { View, Text, ScrollView, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual import
import { COLORS, Styles } from '../../../Theme';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { PrimaryButton } from '../../Component/Button';
import { CustomNavBar } from '../../Component/Header';
import { Statusbar } from '../../Component/Statusbar';

const ACTIVE_MANDATES = [
  {
    id: 1,
    mandate_id: 'FDHLO123456',
    mandate_limit: '₹15,000',
    start_date: '12 May 2025',
    end_date: '30 April 2035',
  },
];

const MandateList: React.FC = () => {
  // COMPONENT - active Mandate Card
  const ActiveMandateCard = (props: any) => {
    return (
      <View
        style={[
          Styles.padding16,
          Styles.borderWidth1,
          Styles.borderColorAmericanSilver,
          Styles.borderRadius16,
        ]}
      >
        <View style={[Styles.rowSpaceCenter]}>
          <View>
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.fontSize12,
                Styles.lineHeight16,
                Styles.colorGraniteGray,
                Styles.marginBottom8,
              ]}
            >
              Mandate ID
            </Text>
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.fontSize14,
                Styles.lineHeight16,
                Styles.colorBlack,
              ]}
            >
              {props.data.mandate_id}
            </Text>
          </View>
          <View style={[Styles.alignItemsFlexEnd]}>
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.fontSize12,
                Styles.lineHeight16,
                Styles.colorGraniteGray,
                Styles.marginBottom8,
              ]}
            >
              Mandate amount
            </Text>
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.fontSize8,
                Styles.lineHeight16,
                Styles.colorBlack,
              ]}
            >
              Up to{' '}
              <Text style={[Styles.fontSize14, Styles.poppinsMedium]}>
                {props.data.mandate_limit}
              </Text>
            </Text>
          </View>
        </View>
        <View style={[Styles.rowSpaceCenter, Styles.marginVertical16]}>
          <Text
            style={[
              Styles.poppinsRegular,
              Styles.fontSize12,
              Styles.lineHeight16,
              Styles.colorGraniteGray,
            ]}
          >
            Start Date
          </Text>
          <Text
            style={[
              Styles.poppinsRegular,
              Styles.fontSize14,
              Styles.lineHeight16,
              Styles.colorBlack,
            ]}
          >
            {props.data.start_date}
          </Text>
        </View>
        <View style={[Styles.rowSpaceCenter, Styles.marginBottom16]}>
          <Text
            style={[
              Styles.poppinsRegular,
              Styles.fontSize12,
              Styles.lineHeight16,
              Styles.colorGraniteGray,
            ]}
          >
            End Date
          </Text>
          <Text
            style={[
              Styles.poppinsRegular,
              Styles.fontSize14,
              Styles.lineHeight16,
              Styles.colorBlack,
            ]}
          >
            {props.data.end_date}
          </Text>
        </View>
        <View style={[Styles.rowSpaceCenter]}>
          <View style={[Styles.rowCenter]}>
            <TouchableOpacity
              activeOpacity={0.8}
              hitSlop={{ right: 10, left: 10, top: 10, bottom: 10 }}
              style={[
                Styles.marginRight16,
                Styles.backgroundColorPowderPink,
                Styles.Height26,
                Styles.Width40,
                Styles.center,
                Styles.borderRadius12,
              ]}
              onPress={() => props.onPauseAutopay()}
            >
              <Icon name="pause" size={scaleWidth(14)} color={COLORS.PRIMARY} />
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={0.8}
              hitSlop={{ right: 10, left: 10, top: 10, bottom: 10 }}
              style={[
                Styles.backgroundColorLightishRed,
                Styles.Height26,
                Styles.Width40,
                Styles.center,
                Styles.borderRadius12,
              ]}
              onPress={() => props.onDelete()}
            >
              <Icon name="delete" size={scaleWidth(12)} color={COLORS.ERROR_RED} />
            </TouchableOpacity>
          </View>
          <TouchableOpacity
            activeOpacity={0.8}
            style={[
              Styles.backgroundColorPowderPink,
              Styles.paddingVertical4,
              Styles.paddingHorizontal16,
              Styles.center,
              Styles.borderRadius12,
            ]}
            onPress={() => props.increaseLimit}
          >
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.fontSize14,
                Styles.lineHeight18,
                Styles.colorPrimary,
              ]}
            >
              Increase limit
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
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
        contentContainerStyle={[Styles.paddingHorizontal16, Styles.paddingBottom50]}
      >
        <CustomNavBar type={1} navigationEnabled={true} title="Active Mandates" />

        <FlatList
          data={ACTIVE_MANDATES}
          showsVerticalScrollIndicator={false}
          bounces={false}
          keyExtractor={(item, i) => `key-${i}`}
          contentContainerStyle={[Styles.marginTop16]}
          renderItem={({ item }) => {
            return (
              <View style={[Styles.marginBottom16]}>
                <ActiveMandateCard
                  data={item}
                  //   onDelete={() => _handleDelete(2)}
                  //   onPauseAutopay={_handlePauseAutoPay}
                  //   increaseLimit={_handleIncreaseLimit}
                />
              </View>
            );
          }}
        />
        <View style={[Styles.marginTop8]}>
          <PrimaryButton type={1} isDisabled={false} loading={false} label="Add new mandate" />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default MandateList;
