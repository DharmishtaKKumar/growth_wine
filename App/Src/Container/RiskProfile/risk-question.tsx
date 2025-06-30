import React, { useState } from 'react';
import { View, Text, StatusBar, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import { CustomNavBar } from '../../Component/Header';
import { scaleHeight, scaleWidth } from '../../../Helper/responsive';
import { PrimaryButton } from '../../Component/Button';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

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
    step: 2,
    screen: 'question3',
    question: 'How many people rely on you for financial support?',
    subContent: 'Lorem ipsum dolor sit amet.',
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
    step: 3,
    screen: 'question4',
    question: `How much of a temporary drop in your portfolio's value can you tolerate?`,
    subContent: 'Lorem ipsum dolor sit amet.',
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
      style={[Styles.flexGrowOne, Styles.paddingHorizontal16, Styles.backgroundColorWhite]}
      forceInset={CONSTANTS.forceInset}
    >
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.PRIMARY_COLOR} />

      <View style={[Styles.flexOne, Styles.paddingHorizontal16]}>
        <ScrollView
          keyboardShouldPersistTaps={'always'}
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          {/* navigation bar */}
          <View style={[Styles.paddingVertical16]}>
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
                    Styles.Height4,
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

          <View style={[{ paddingTop: 32 }]}>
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
                  {
                    flexDirection: 'row',
                    alignItems: 'center',
                    height: scaleHeight(56),
                    borderWidth: scaleWidth(1),
                    borderRadius: scaleWidth(8),
                    backgroundColor:
                      answers[currentQuestion.step] === option.id ? '#9B81F5' : '#FBFAFF',
                    borderColor:
                      answers[currentQuestion.step] === option.id
                        ? '#9B81F5'
                        : COLORS.PRIMARY_COLOR,
                    marginTop: scaleWidth(8),
                    paddingHorizontal: scaleWidth(16),
                  },
                ]}
                //   style={[
                //   Styles.flexOne,
                //   Styles.row,
                //   Styles.alignItemsCenter,
                //   Styles.Height56,
                //   Styles.borderWidth1,
                //   Styles.borderRadius8,
                //   Styles.marginTop8,
                //   Styles.paddingHorizontal16,
                //   answers[currentQuestion.step] === option.id
                //     ? Styles.backgroundColorLavender
                //     : Styles.backgroundColorGhostWHITE,
                //   answers[currentQuestion.step] === option.id
                //     ? Styles.borderColorLavender
                //     : Styles.borderColorPrimary,
                // ]}
                onPress={() => _handleOptionSelect(option.id)}
              >
                <View style={[Styles.alignItemsCenter, Styles.row]}>
                  <View
                    style={[
                      {
                        width: 20,
                        height: 20,
                        borderRadius: 20,
                        backgroundColor: '#FBFAFF',
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderWidth: 1,
                        borderColor:
                          answers[currentQuestion.step] === option.id ? '#9B81F5' : '#888888',
                      },
                    ]}

                    //   style={[
                    //   Styles.Width20,
                    //   Styles.Height20,
                    //   Styles.borderRadius20,
                    //   Styles.backgroundColorGhostWHITE,
                    //   Styles.alignItemsCenter,
                    //   Styles.justifyCenter,
                    //   Styles.borderWidth1,

                    //   answers[currentQuestion.step] === option.id
                    //     ? Styles.borderColorLavender
                    //     : Styles.borderColorLightGreyish,
                    // ]}
                  >
                    <View
                      style={{
                        width: 10,
                        height: 10,
                        borderRadius: 10,
                        backgroundColor:
                          answers[currentQuestion.step] === option.id ? '#9B81F5' : '#FBFAFF',
                      }}
                    />
                  </View>
                  <Text
                    style={[
                      Styles.marginLeft4,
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
        style={{
          position: 'absolute',
          bottom: 24,
          left: 16,
          right: 16,
        }}
      >
        {/* <View style={[Styles.positionAlbsolute, Styles.paddingBottom16]}> */}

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
    </SafeAreaView>
  );
};

export default RiskQuestion;
