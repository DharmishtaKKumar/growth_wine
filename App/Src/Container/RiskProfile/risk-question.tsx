import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import { CustomNavBar } from '../../Component/Header';
import { PrimaryButton } from '../../Component/Button';
import { RouteProp, StackActions, useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Statusbar } from '../../Component/Statusbar';
import { Service } from '../../../Service';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import Toast from 'react-native-toast-message';
import { ScreenLoader } from '../../Component/Others';
import { BackHandler } from 'react-native';

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  'risk-build-portfolio': { data: any };
};

// Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

// Define the type for navigation props
type RiskQuestionProp = RouteProp<any, any>; // Adjust according to your navigation setup

// Define the type for component props
type RiskQuestionProps = {
  route: RiskQuestionProp;
};

const RiskQuestion: React.FC<RiskQuestionProps> = (props: RiskQuestionProps) => {
  // navigation declaration
  const navigation = useNavigation<NavigationType>();

  // useState variables
  const [questions, setQuestions] = useState<any[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0); // start from first question
  const currentQuestion = questions[currentIndex];
  const [answers, setAnswers] = useState<
    { answer_id: string; answer: string; question_id: string }[]
  >([]);
  const [accessToken, setAccessToken] = useState<string>('');
  const [type, setType] = useState<number>(0);
  const [screenLoader, setScreenLoader] = useState<boolean>(true);
  const [apiLoading, setApiLoading] = useState<boolean>(false);

  useEffect(() => {
    if (type !== 1) return;
    const backAction = () => {
      return true;
    };
    const backHandler = BackHandler.addEventListener('hardwareBackPress', backAction);
    return () => backHandler.remove();
  }, [type]);

  useEffect(() => {
    if (props.route.params?.access_token) {
      setAccessToken(props.route.params?.access_token);
    }
  }, [props.route.params?.access_token]);

  useEffect(() => {
    if (props.route.params?.type) {
      setType(props.route.params?.type);
      console.log('props.route.params?.type', props.route.params?.type);
    }
  }, [props.route.params?.type]);

  useEffect(() => {
    _getRiskQuestions();
  }, []);

  const _handleOptionSelect = (selectedAnswer: any) => {
    if (!currentQuestion) return;
    const newAnswer = {
      answer_id: String(selectedAnswer.answer_id),
      answer: selectedAnswer.answer,
      question_id: String(currentQuestion.question_id),
    };

    setAnswers((prev) => {
      const filtered = prev.filter((a) => a.question_id !== newAnswer.question_id);
      return [...filtered, newAnswer];
    });
    console.log('selected answers::', newAnswer);
  };

  const _handleContinue = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setApiLoading(true);
      _saveAnswers();
    }
  };

  // API Function - get risk questions and answers
  async function _getRiskQuestions() {
    const get = true;
    const api = 'risk-profile/list-questions';
    const token = type == 2 ? null : accessToken;
    const params = null;
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), params);
      if (response.status_code == 200) {
        setQuestions(response?.data);
      } else {
        setQuestions([]);
      }
      setScreenLoader(false);
    } catch (err) {
      console.log('Something went wrong while fetching data.', err);
      setScreenLoader(false);
    }
  }

  // API Function - save risk q/a
  async function _saveAnswers() {
    const get = false;
    const api = 'risk-profile/save-answers';
    const token = type == 2 ? null : accessToken;
    const params = {
      answers: answers,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), JSON.stringify(params));
      if (response.status_code == 200) {
        // navigation.navigate('risk-build-portfolio', { data: response.data, type: type });
        if (type == 1) {
          navigation.dispatch(StackActions.popToTop());
          navigation.navigate('risk-growth', { data: response?.data, type: type });
        } else {
          navigation.replace('risk-growth', { data: response?.data, type: type });
        }
      } else {
        Toast.show({ type: 'failure', text1: response?.message });
      }
      setApiLoading(false);
    } catch (err) {
      console.log('Something went wrong.', err);
      setApiLoading(false);
    }
  }

  return (
    <SafeAreaView
      style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
      forceInset={CONSTANTS.forceInset}
    >
      <Statusbar type={1} />
      {screenLoader == true ? (
        <ScreenLoader type={2} />
      ) : (
        <>
          <View style={[Styles.flexOne, Styles.paddingHorizontal16]}>
            <ScrollView
              keyboardShouldPersistTaps={'always'}
              overScrollMode="never"
              bounces={false}
              showsVerticalScrollIndicator={false}
            >
              {/* navigation bar */}
              {type != 1 && (
                <View style={[Styles.paddingTop16, Styles.paddingBottom12]}>
                  <CustomNavBar navigationEnabled={true} type={1} />
                </View>
              )}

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
                  {currentIndex + 1} of {questions.length}
                </Text>
              </View>
              <View style={[Styles.rowSpaceCenter, Styles.marginTop8]}>
                {questions?.map((item, index) => {
                  return (
                    <View
                      key={index}
                      style={[
                        Styles.Height3,
                        Styles.flexOne,
                        Styles.Width78,
                        Styles.borderRadius6,
                        index < questions.length - 1 && Styles.marginRight4,
                        index <= currentIndex
                          ? Styles.backgroundPrimaryColor
                          : Styles.backgroundColorLavenderBlue,
                        // currentStep < item.step
                        //   ? Styles.backgroundColorLavenderBlue
                        //   : Styles.backgroundPrimaryColor,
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
                  {currentQuestion?.question}
                </Text>
                {/* <View style={[Styles.paddingTop8]}>
              <Text style={[
                Styles.fontSize12,
                Styles.lineHeight16,
                Styles.poppinsRegular,
                Styles.colorLightBlack,
              ]}>{currentQuestion.subContent}</Text>
            </View> */}
              </View>

              <View style={[Styles.marginTop24]}>
                {currentQuestion?.answers.map((ans: any) => {
                  const isSelected = answers.some(
                    (a) =>
                      a.question_id === String(currentQuestion.question_id) &&
                      a.answer_id === String(ans.answer_id),
                  );
                  return (
                    <TouchableOpacity
                      key={ans.answer_id}
                      activeOpacity={0.9}
                      style={[
                        Styles.rowCenter,
                        Styles.Height56,
                        Styles.borderWidth1,
                        Styles.borderRadius8,

                        Styles.marginTop8,
                        Styles.paddingHorizontal16,
                        isSelected
                          ? Styles.backgroundColorLavender
                          : Styles.backgroundColorGhostWhite,
                        isSelected ? Styles.borderColorLavender : Styles.borderColorPrimary,
                      ]}
                      onPress={() => _handleOptionSelect(ans)}
                    >
                      <View style={[Styles.rowCenter]}>
                        <Icon
                          name={isSelected ? 'selected-circle' : 'unselected-radio'}
                          size={isSelected ? scaleWidth(20) : scaleWidth(18)}
                          color={isSelected ? COLORS.GHOST_WHITE : COLORS.LIGHT_GREYISH}
                        />
                        <Text
                          style={[
                            Styles.marginLeft8,
                            Styles.fontSize14,
                            Styles.lineHeight24,
                            Styles.poppinsMedium,
                            Styles.flexOne,
                            isSelected ? Styles.colorWhite : Styles.colorLightBlack,
                          ]}
                        >
                          {ans.answer}
                        </Text>
                      </View>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </ScrollView>
          </View>
          <View style={[Styles.margin16]}>
            <PrimaryButton
              label={'Continue'}
              type={1}
              isDisabled={
                !answers.some((a) => a.question_id === String(currentQuestion?.question_id)) ||
                apiLoading
              }
              loading={apiLoading}
              card={false}
              onPress={_handleContinue}
            />
          </View>
        </>
      )}
    </SafeAreaView>
  );
};

export default RiskQuestion;
