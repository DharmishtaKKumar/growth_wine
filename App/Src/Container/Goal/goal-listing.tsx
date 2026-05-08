/* File : goal-listing.tsx
 * Description : goal listing screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */

import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Styles } from '../../../Theme';
import { Statusbar } from '../../Component/Statusbar';
import Toast from 'react-native-toast-message';
import { StackNavigationProp } from '@react-navigation/stack';
import { useIsFocused, useNavigation } from '@react-navigation/native';

//manual imports
import { InvestGoalCard } from '../../Component/Cards';
import { CreateGoal } from '../../Component/Modal';
import { Service } from '../../../Service';
import { _getGoalDetail, _handleGoalNavigation } from '../../../Helper';
import { EmptyList, ScreenLoader } from '../../Component/Others';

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

  const isFocused = useIsFocused();

  // useState variables
  const [goalList, setGoalList] = useState<any>([]);
  const [goalId, setGoalId] = useState<number>(0);
  const [showCustomModal, setShowCustomModal] = useState<boolean>(false);
  const [customGoalName, setCustomGoalName] = useState<string>('');
  const [screenLoader, setScreenLoader] = useState<boolean>(true);

  useEffect(() => {
    _getGoalList();
  }, [isFocused]);

  // Function - handle navigation
  async function _handleNavigation(item: any) {
    const navigation_goal = await _handleGoalNavigation(item.short_name);
    console.log('short name is::::', navigation_goal);
    if (item.short_name === 'Custom') {
      setGoalId(item.investment_type_id);
      console.log('goal it::', item.investment_type_id);
      setShowCustomModal(true);
    } else if (navigation_goal != null) {
      navigation.navigate(navigation_goal, { goal_type_id: item.investment_type_id });
    }
  }

  // Function - handle continue
  const _handleContinue = (goal: string) => {
    setShowCustomModal(false);
    _goalDetail(goalId, goal);
  };

  // Function - handle close modal
  const _handleClose = () => {
    setShowCustomModal(false);
  };

  // API - get goal detail for custom goal
  async function _goalDetail(investment_type_id: number, name: string) {
    try {
      const params = {
        investment_type_id: investment_type_id,
        is_invested: false,
        custom_goal_name: name,
      };
      const response = await _getGoalDetail(params);
      // console.log('response :: ', JSON.stringify(response), params);
      if (response.status_code == 200) {
        setShowCustomModal(false);
        navigation.navigate('custom-goal', { goal_name: name, goal_type_id: goalId });
      } else {
        Toast.show({ type: 'failure', text1: response?.message });
      }
    } catch (err) {
      console.log('Something went wrong while fetching data. ', err);
    }
  }

  // API Function - get goal list
  async function _getGoalList() {
    const get = true;
    const api = 'goal/list';
    const token = null;
    const params = null;
    try {
      const response = await Service(get, api, params, token);
      console.log('Get Goal List Response:', JSON.stringify(response));
      if (response.status_code == 200) {
        if (response?.data?.is_custom_goal_set == true) {
          setCustomGoalName(response?.data?.custom_goal_name);
        }
        setGoalList(response?.data?.goal);
      }
      // else if (response.status_code == 401) {
      //     // signOut();
      // }
      else {
        console.log('Something went wrong');
      }
      setScreenLoader(false);
    } catch (err) {
      console.log('Something went wrong while fetching data. ', err);
      setScreenLoader(false);
    }
  }
  return (
    <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]} edges={['top']}>
      {/* status bar */}
      <Statusbar type={1} />
      <View
        style={[
          Styles.flexGrowOne,
          Styles.backgroundColorWhite,
          // Styles.paddingTop24,
          Styles.paddingHorizontal16,
        ]}
      >
        {screenLoader == true ? (
          <ScreenLoader type={2} />
        ) : (
          <ScrollView
            keyboardShouldPersistTaps={'always'}
            bounces={false}
            overScrollMode="never"
            showsVerticalScrollIndicator={false}
            style={[]}
          >
            <Text
              style={[
                Styles.paddingTop24,
                Styles.fontSize16,
                Styles.lineHeight20,
                Styles.poppinsSemiBold,
                Styles.colorBlack,
              ]}
            >
              Invest in goals
            </Text>
            <View>
              {goalList?.length > 0 ? (
                <FlatList
                  data={goalList}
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
                          id={item.investment_type_id}
                          name={item.name}
                          content={item.description}
                          icon={item.icon}
                          invested_number={item.invested_users}
                          tag={item.tag}
                          recommended={item.is_recommended}
                          type={1}
                          onPress={() => _handleNavigation(item)}
                        />
                      </View>
                    );
                  }}
                />
              ) : (
                <View style={[Styles.FullHeight]}>
                  <EmptyList title="No data found" />
                </View>
              )}
            </View>
          </ScrollView>
        )}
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
