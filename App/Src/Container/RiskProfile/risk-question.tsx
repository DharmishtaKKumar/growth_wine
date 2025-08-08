import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CONSTANTS, Styles } from '../../../Theme';
import { CustomNavBar } from '../../Component/Header';
import { PrimaryButton } from '../../Component/Button';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Statusbar } from '../../Component/StatusBar';

const QUESTION_DATA = [
  {
    step: 0,
    screen: 'question1',
    question: 'How experienced are you with investing?',
    subContent: 'This helps us to know your risk level',
    options: [
      {
        id: 1,
        option: 'New to investing',
      },
      {
        id: 2,
        option: 'Some experience (1 to 3 years)',
      },
      {
        id: 3,
        option: 'Moderate experience (3 years)',
      },
      {
        id: 4,
        option: 'Seasoned investor (5+ years)',
      },
    ],
  },
  {
    step: 1,
    screen: 'question2',
    question: 'What is your main source of income?',
    subContent: 'To see how consistent your income flow is',
    options: [
      {
        id: 1,
        option: 'I’m a salaried employee',
      },
      {
        id: 2,
        option: 'Business income',
      },
      {
        id: 3,
        option: 'Pension/Retirement funds',
      },
      {
        id: 4,
        option: 'Other',
      },
    ],
  },
  {
    step: 2,
    screen: 'question3',
    question: 'How many people rely on you for financial support?',
    subContent: 'Lorem ipsum dolor sit amet.',
    options: [
      {
        id: 1,
        option: 'No dependents',
      },
      {
        id: 2,
        option: '1 person',
      },
      {
        id: 3,
        option: '2 to 4 person',
      },
      {
        id: 4,
        option: 'More than 5',
      },
    ],
  },
  {
    step: 3,
    screen: 'question4',
    question: `How much of a temporary drop in your portfolio's value can you tolerate?`,
    subContent: 'Lorem ipsum dolor sit amet.',
    options: [
      {
        id: 1,
        option: 'I prefer stability in my portfolio',
      },
      {
        id: 2,
        option: 'Up to 10%',
      },
      {
        id: 3,
        option: 'Up to 11% to 20%',
      },
      {
        id: 4,
        option: 'Up to 20%',
      },
    ],
  },
];

// Define the parameter types for each screen in the stack
type RootStackParamList = Record<string, undefined>;

// Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

const RiskQuestion: React.FC = () => {
  // navigation declaration
  const navigation = useNavigation<NavigationType>();

  const [currentStep, setCurrentStep] = useState<number>(QUESTION_DATA[0].step); // Index for QUESTION_DATA
  const [answers, setAnswers] = useState<{ [key: number]: number }>({}); // step -> option.id
  const currentQuestion = QUESTION_DATA[currentStep];

  const _handleOptionSelect = (optionId: number) => {
    setAnswers({ ...answers, [currentQuestion.step]: optionId });
  };

  const _handleContinue = () => {
    console.log('button pressed');

    if (currentStep < QUESTION_DATA.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      navigation.navigate('risk-build-portfolio');
    }
  };

  return (
    <SafeAreaView
      style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
      forceInset={CONSTANTS.forceInset}
    >
      <Statusbar type={1} />

      <View style={[Styles.flexOne, Styles.paddingHorizontal16]}>
        <ScrollView
          keyboardShouldPersistTaps={'always'}
          overScrollMode="never"
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          {/* navigation bar */}
          <View style={[Styles.paddingTop16, Styles.paddingBottom12]}>
            <CustomNavBar navigationEnabled={true} type={1} />
          </View>

          <Text
            style={[
              Styles.colorBlack,
              Styles.poppinsMedium,
              Styles.fontSize16,
              Styles.lineHeight20,
            ]}
          >
            Risk Profiling
          </Text>
          <View style={[Styles.marginTop16]}>
            <Text
              style={[
                Styles.poppinsMedium,
                Styles.colorBlack,
                Styles.fontSize14,
                Styles.lineHeight20,
              ]}
            >
              {currentStep + 1} of 4
            </Text>
          </View>
          <View style={[Styles.rowSpaceCenter, Styles.marginTop8]}>
            {QUESTION_DATA.map((item, index) => {
              return (
                <View
                  key={index}
                  style={[
                    Styles.Height3,
                    Styles.flexOne,
                    Styles.Width78,
                    Styles.borderRadius6,
                    index < 3 && Styles.marginRight4,
                    currentStep < item.step
                      ? Styles.backgroundColorLavenderBlue
                      : Styles.backgroundPrimaryColor,
                  ]}
                />
              );
            })}
          </View>

          <View style={[Styles.paddingTop32]}>
            <Text
              style={[
                Styles.fontSize22,
                Styles.lineHeight30,
                Styles.poppinsSemiBold,
                Styles.colorLightBlack,
              ]}
            >
              {currentQuestion.question}
            </Text>
            <View style={[Styles.paddingTop8]}>
              <Text>{currentQuestion.subContent}</Text>
            </View>
          </View>

          <View style={[Styles.marginTop24]}>
            {currentQuestion.options.map((option) => (
              <TouchableOpacity
                key={option.id}
                activeOpacity={0.9}
                style={[
                  Styles.rowCenter,
                  Styles.Height56,
                  Styles.borderWidth1,
                  Styles.borderRadius8,
                  answers[currentQuestion.step] === option.id
                    ? Styles.backgroundColorLavender
                    : Styles.backgroundColorGhostWhite,
                  Styles.marginTop8,
                  Styles.paddingHorizontal16,
                  answers[currentQuestion.step] === option.id
                    ? Styles.borderColorLavender
                    : Styles.borderColorPrimary,
                ]}
                onPress={() => _handleOptionSelect(option.id)}
              >
                <View style={[Styles.alignItemsCenter, Styles.row]}>
                  <View
                    style={[
                      Styles.HeightWidth20,
                      Styles.borderRadius20,
                      Styles.backgroundColorGhostWhite,
                      Styles.center,
                      Styles.borderWidth1,
                      answers[currentQuestion.step] === option.id
                        ? Styles.borderColorLavender
                        : Styles.borderColorLightGreyish,
                    ]}
                  >
                    <View
                      style={[
                        Styles.Width10,
                        Styles.Height10,
                        Styles.borderRadius10,
                        answers[currentQuestion.step] === option.id
                          ? Styles.backgroundColorLavender
                          : Styles.backgroundColorGhostWhite,
                      ]}
                    />
                  </View>
                  <Text
                    style={[
                      Styles.marginLeft8,
                      Styles.fontSize14,
                      Styles.lineHeight24,
                      Styles.poppinsMedium,
                      answers[currentQuestion.step] === option.id
                        ? Styles.colorWhite
                        : Styles.colorLightBlack,
                    ]}
                  >
                    {option.option}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>
      <View
        style={[
          Styles.positionAbsolute,
          {
            bottom: 24,
            left: 16,
            right: 16,
          },
        ]}
      >
        <View style={[Styles.paddingBottom10]}>
          <PrimaryButton
            label={'Continue'}
            type={1}
            // label={currentStep === QUESTION_DATA.length - 1 ? 'Finish' : 'Continue'}
            isDisabled={answers[currentStep] === undefined}
            loading={false}
            card={false}
            onPress={_handleContinue}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default RiskQuestion;
