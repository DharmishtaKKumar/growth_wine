/* File : goal-listing.tsx
 * Description : goal listing screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */

import React, { useState } from 'react';
import { View, Text, ScrollView, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Styles } from '../../../Theme';
import { Statusbar } from '../../Component/StatusBar';

//manual imports
import Images from '../../../Assets/Images';
import { InvestGoalCard } from '../../Component/Cards';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';
import { CreateGoal } from '../../Component/Modal';

const GOAL_CARD = [
  {
    id: 1,
    name: 'Retirement goal',
    invested_number: '5M',
    content: 'people invested here',
    icon: Images.goal_image,
    recommended: true,
  },
  {
    id: 2,
    name: 'Dream Home',
    invested_number: '5M',
    content: 'people invested here',
    icon: Images.house,
    recommended: false,
  },
  {
    id: 3,
    name: 'Kids Education',
    invested_number: '5M',
    content: 'people invested here',
    icon: Images.education,
    recommended: false,
  },
  {
    id: 4,
    name: 'Dream Car',
    invested_number: '5M',
    content: 'people invested here',
    icon: Images.car,
    recommended: false,
  },
  {
    id: 5,
    name: 'Big-fat Wedding',
    invested_number: '5M',
    content: 'people invested here',
    icon: Images.wedding,
    recommended: false,
  },
  {
    id: 6,
    name: 'Custom goal',
    invested_number: '5M',
    content: 'people invested here',
    icon: Images.custom,
    recommended: false,
  },
];

const numColumns = 2;

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  'goal-detail': { data: any };
  house: { data: any };
  retirement: { data: any };
  child: { data: any };
  car: { data: any };
  wedding: { data: any };
  custom: { name: string; data: any };
};

// Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

const GoalListing: React.FC = () => {
  // navigation declaration
  const navigation = useNavigation<NavigationType>();

  // useState variables
  const [showCustomModal, setShowCustomModal] = useState<boolean>(false);
  const [customGoalName, setCustomGoalName] = useState<string>('');

  // handling goal press
  const _handleGoalDetail = async (id: number) => {
    const goal_data = GOAL_CARD.filter((item) => item.id == id);
    if (id == 1) {
      navigation.navigate('retirement', { data: goal_data });
    } else if (id == 2) {
      navigation.navigate('house', { data: goal_data });
    } else if (id == 3) {
      navigation.navigate('child', { data: goal_data });
    } else if (id == 4) {
      navigation.navigate('car', { data: goal_data });
    } else if (id == 5) {
      navigation.navigate('wedding', { data: goal_data });
    } else {
      setShowCustomModal(true);
    }
    // navigation.navigate('goal-detail', { data: goal_data });
  };

  // Function - handle continue
  const _handleContinue = () => {
    const goal_data = GOAL_CARD.filter((item) => item.id == 6);
    setShowCustomModal(false);
    navigation.navigate('custom', { name: customGoalName, data: goal_data });
  };

  // Function - handle close modal
  const _handleClose = () => {
    setShowCustomModal(false);
  };

  return (
    <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorDark]} edges={['top']}>
      <View
        style={[
          Styles.flexGrowOne,
          Styles.backgroundColorWhite,
          Styles.paddingTop24,
          Styles.paddingHorizontal16,
        ]}
      >
        {/* status bar */}
        <Statusbar type={1} />
        <ScrollView
          keyboardShouldPersistTaps={'always'}
          bounces={false}
          overScrollMode="never"
          showsVerticalScrollIndicator={false}
        >
          <View>
            <Text
              style={[
                Styles.fontSize16,
                Styles.lineHeight20,
                Styles.poppinsSemiBold,
                Styles.colorBlack,
              ]}
            >
              Invest in goals
            </Text>

            <FlatList
              data={GOAL_CARD}
              bounces={false}
              overScrollMode="never"
              horizontal={false}
              numColumns={numColumns}
              keyboardShouldPersistTaps="always"
              showsVerticalScrollIndicator={false}
              keyExtractor={(item, index) => `key-${index}`}
              contentContainerStyle={[Styles.marginVertical16]}
              renderItem={({ item }) => {
                return (
                  <View>
                    <InvestGoalCard
                      id={item.id}
                      name={item.name}
                      content={item.content}
                      icon={item.icon}
                      invested_number={item.invested_number}
                      recommended={item.recommended}
                      type={1}
                      onPress={() => _handleGoalDetail(item.id)}
                    />
                  </View>
                );
              }}
            />
          </View>
        </ScrollView>
      </View>
      {showCustomModal && (
        <CreateGoal
          show={showCustomModal}
          name={customGoalName}
          onChangeName={(val: string) => setCustomGoalName(val)}
          onClose={_handleClose}
          onContinue={_handleContinue}
        />
      )}
    </SafeAreaView>
  );
};

export default GoalListing;
