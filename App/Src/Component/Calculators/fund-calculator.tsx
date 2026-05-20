/*
 *   File : fund-calculator.tsx
 *   Author URI : https://evoqins.com
 *   Description : fund calculator component
 *   Integrations : NA
 *   Version : v1.1
 */

import React, { useEffect, useRef, useState } from 'react';
import { View, Text, KeyboardAvoidingView, Platform } from 'react-native';
import { TextInput } from 'react-native';
import Toast from 'react-native-toast-message';

// manual import
import constants from '../../../Theme/constants';
import { Tabs } from '../Tabs';
import { Styles } from '../../../Theme';
import { _formatToRupees } from '../../../Helper/converter';
import { AmountInput, Slider } from '../FormElements';
import { scaleWidth } from '../../../Helper/responsive';
import { ScreenLoader } from '../Others';

type CalculatorProps = {
  type: number;
  minYear: number;
  maxYear: number;
  defaultYear: number;
  minSip: number;
  minLumpsum: number;
  calculationData: any;
  onChangeCalculatedAmount?: (amount: number | null) => void;
  onChangeTenure?: (year: number) => void;
  onTabChange?: (id: number) => void;
};

const TAB = [
  {
    id: 1,
    name: 'SIP',
  },
  {
    id: 2,
    name: 'Lumpsum',
  },
];

// const CHART_DATA = [
//   {
//     id: 1,
//     invest_amount: 20000,
//     return_amount: 20000,
//     name: 'Savings A/c',
//   },
//   {
//     id: 2,
//     invest_amount: 20000,
//     return_amount: 30000,
//     name: 'Fixed Deposit',
//   },
//   {
//     id: 3,
//     invest_amount: 20000,
//     return_amount: 40000,
//     name: 'This Fund',
//   },
// ];

const FundCalculator: React.FC<CalculatorProps> = (props: CalculatorProps) => {
  // useRef variable

  const sipAmountRef = useRef<TextInput>(null);
  const lumpsumAmountRef = useRef<TextInput>(null);
  // useState variable
  const [selectedTab, setSelectedTab] = useState<number>(1);
  const [sipAmount, setSipAmount] = useState<number>(1000);
  const [sipAmountError, setSipAmountError] = useState<string>('');
  const [lumpsumAmount, setLumpsumAmount] = useState<number>(50000);
  const [lumpsumError, setLumpsumAmountError] = useState<string>('');
  const [tenure, setTenure] = useState<number>(props.type == 1 ? 1 : props.defaultYear);
  const [focusId, setFocusId] = useState<string>('');
  const [investedAmount, setInvestedAmount] = useState<number | null>(null);
  const [chartData, setChartData] = useState<any[]>([]);
  const [returns, setReturns] = useState<any>();
  const [isChartLoading, setIsChartLoading] = useState(true);

  const CHART_HEIGHT = 180;

  const maxChartValue = React.useMemo(() => {
    if (!chartData?.length) return 1;
    return Math.max(...chartData.map((item) => item.invest_amount + item.return_amount));
  }, [chartData]);

  const getInvestedHeight = (item: any) => {
    return (item.invest_amount / maxChartValue) * CHART_HEIGHT;
  };

  const getReturnHeight = (item: any) => {
    return (item.return_amount / maxChartValue) * CHART_HEIGHT;
  };

  useEffect(() => {
    if (props?.calculationData) {
      const formattedReturns = props?.calculationData
        ?.map((item: any) => ({
          year: Number(item.period.replace('Y', '')),
          fund: item.fund,
          fd: item.fd,
          savings: item.savings,
        }))
        .sort((a: any, b: any) => b.year - a.year);
      setReturns(formattedReturns);
    }
  }, [props?.calculationData]);

  useEffect(() => {
    props.onChangeTenure?.(tenure);
    const initialAmount = selectedTab == 1 ? sipAmount * tenure * 12 : lumpsumAmount;
    setInvestedAmount(initialAmount);
    props.onChangeCalculatedAmount?.(initialAmount);
  }, []);

  useEffect(() => {
    if (selectedTab == 1) {
      const invested_amount = sipAmount * tenure * 12;
      setInvestedAmount(invested_amount);
      props.onChangeCalculatedAmount?.(invested_amount);
    } else {
      setInvestedAmount(lumpsumAmount);
      props.onChangeCalculatedAmount?.(lumpsumAmount);
    }
  }, [selectedTab]);

  useEffect(() => {
    Toast.hide();
    _validation();
  }, [tenure]);

  useEffect(() => {
    if (investedAmount && returns?.length && tenure) {
      _calculateChartData();
    }
  }, [tenure, investedAmount, returns]);

  useEffect(() => {
    setSipAmountError('');
  }, [sipAmount]);

  useEffect(() => {
    setLumpsumAmountError('');
  }, [lumpsumAmount]);

  // Function - focus
  const _onFocusAnimation = (val: string) => {
    setFocusId(val);
  };

  // Function - handle blur
  const _onBlurAnimation = () => {
    setFocusId('');
  };

  // Function - handle Tabs
  const _handleTabs = (id: number) => {
    setSelectedTab(id);
    props.onTabChange?.(id);
  };

  const _getReturns = (selected_year: number) => {
    if (!returns?.length) return null;

    const index = returns.findIndex((item: any) => item.year <= selected_year);

    return index !== -1 ? returns[index] : null;
  };

  const _calculateChartData = () => {
    if (!investedAmount || !returns?.length) return;
    setIsChartLoading(true);
    const selectedReturn = _getReturns(tenure);
    if (!selectedReturn) return;

    const years = selectedReturn.year;
    const baseAmount = investedAmount;

    console.log('selected year:::', years);

    const round2 = (value: number) => Number(value.toFixed(2));

    const savingsReturn = round2(
      baseAmount * (Math.pow(1 + selectedReturn.savings / 100, years) - 1),
    );

    const fdReturn = round2(baseAmount * (Math.pow(1 + selectedReturn.fd / 100, years) - 1));

    const fundReturn = round2(baseAmount * selectedReturn.fund);

    const calculatedChartData = [
      {
        id: 1,
        invest_amount: baseAmount,
        return_amount: Math.max(0, savingsReturn),
        name: 'Savings A/c',
      },
      {
        id: 2,
        invest_amount: baseAmount,
        return_amount: Math.max(0, fdReturn),
        name: 'Fixed Deposit',
      },
      {
        id: 3,
        invest_amount: baseAmount,
        return_amount: Math.max(0, fundReturn),
        name: 'This Fund',
      },
    ];
    console.log('Chart Data Calculated =>', JSON.stringify(calculatedChartData));

    setChartData(calculatedChartData);
    setIsChartLoading(false);
  };

  // handling tenure slider
  const _handleSipSlider = (value: number) => {
    setTenure(value);
    props.onChangeTenure?.(value);
    if (selectedTab == 1) {
      const invested_amount = sipAmount * value * 12;
      props.onChangeCalculatedAmount?.(invested_amount);
      setInvestedAmount(invested_amount);
    } else {
      setInvestedAmount(lumpsumAmount);
      props.onChangeCalculatedAmount?.(lumpsumAmount);
    }
  };

  const _handleOnChangeText = (val: string) => {
    if (selectedTab == 1) {
      setSipAmount(Number(val));
      const invested_amount = Number(val) * tenure * 12;
      setInvestedAmount(invested_amount);
      props.onChangeCalculatedAmount?.(invested_amount);
    } else {
      setLumpsumAmount(Number(val));
      setInvestedAmount(Number(val));
      props.onChangeCalculatedAmount?.(Number(val));
    }
  };

  // Function - validation
  const _validation = () => {
    if (tenure > props.maxYear) {
      Toast.show({
        type: 'failure',
        text1: `Time period should not be greater than ${props.maxYear} years`,
      });
    } else if (tenure < props.minYear) {
      Toast.show({
        type: 'failure',
        text1: `Time period should not be less than ${props.minYear} ${
          props.minYear > 1 ? 'years' : 'year'
        }`,
      });
    }
  };

  return (
    <View style={[Styles.flexOne, Styles.Width360, Styles.paddingHorizontal16]}>
      <Tabs type={5} data={TAB} selectedId={selectedTab} onSelect={_handleTabs} />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <View style={[Styles.marginVertical16]}>
          <AmountInput
            type={2}
            id="amount"
            label={'Enter an amount'}
            value={_formatToRupees(selectedTab == 1 ? sipAmount : lumpsumAmount)}
            placeHolder="0"
            autoCapitalize="none"
            focusId={focusId}
            isMandatory={true}
            frequency={selectedTab == 1 ? 'Monthly' : 'One-time'}
            editable={true}
            inputRef={selectedTab == 1 ? sipAmountRef : lumpsumAmountRef}
            returnKeyType="done"
            secureTextEntry={false}
            maxLength={15}
            error={selectedTab == 1 ? sipAmountError : lumpsumError}
            onFocus={() => _onFocusAnimation('phone')}
            onBlur={() => _onBlurAnimation()}
            onSubmitEditing={() =>
              selectedTab == 1 ? sipAmountRef.current?.focus() : lumpsumAmountRef.current?.focus()
            }
            onChangeText={(val: string) => _handleOnChangeText(val)}
            autoCompleteType="off"
          />
          <View style={[Styles.alignItemsFlexEnd]}>
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.fontSize10,
                Styles.lineHeight16,
                Styles.colorGraniteGray,
                Styles.marginTop8,
              ]}
            >
              {selectedTab == 1
                ? `Min. SIP amount: ₹${_formatToRupees(props?.minSip)}`
                : `Min. Lumpsum amount: ₹${_formatToRupees(props?.minLumpsum)}`}
            </Text>
          </View>
          <View style={[Styles.marginVertical16]}>
            <Slider
              min={props.type == 1 ? 1 : props.minYear}
              max={props.maxYear}
              values={[tenure]}
              title={'Time period'}
              step={1}
              valueType={'year'}
              type={1}
              isMandatory={true}
              sliderLength={constants.Width328}
              onValuesChange={(value: number) => _handleSipSlider(value)}
            />
          </View>
          <View style={[props.type == 1 && Styles.marginBottom16]}>
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.fontSize12,
                Styles.lineHeight24,
                Styles.colorBlack,
              ]}
            >
              If you had invested{' '}
              <Text style={[Styles.poppinsBold, Styles.fontSize14]}>
                ₹{_formatToRupees(investedAmount)}
              </Text>{' '}
              it would have turned into
            </Text>
          </View>
          {props.type == 1 && (
            <>
              <View
                style={[
                  Styles.backgroundColorWhitishBlue,
                  Styles.padding8,
                  Styles.borderRadius8,
                  Styles.rowSpaceCenter,
                  Styles.marginBottom16,
                ]}
              >
                <View style={[Styles.rowCenter]}>
                  <View
                    style={[
                      Styles.HeightWidth7,
                      Styles.backgroundColorSmokeLavender,
                      Styles.borderRadius8,
                      Styles.marginRight8,
                    ]}
                  />
                  <Text
                    style={[
                      Styles.poppinsRegular,
                      Styles.fontSize12,
                      Styles.lineHeight14,
                      Styles.colorBlack,
                    ]}
                  >
                    Invested Amount
                  </Text>
                </View>
                <View style={[Styles.rowCenter]}>
                  <View
                    style={[
                      Styles.HeightWidth7,
                      Styles.backgroundPrimaryColor,
                      Styles.borderRadius8,
                      Styles.marginRight8,
                    ]}
                  />
                  <Text
                    style={[
                      Styles.poppinsRegular,
                      Styles.fontSize12,
                      Styles.lineHeight14,
                      Styles.colorBlack,
                    ]}
                  >
                    Profit Amount
                  </Text>
                </View>
              </View>
              {isChartLoading == true ? (
                <View>
                  <ScreenLoader type={1} />
                </View>
              ) : (
                <View style={[Styles.flexOne, Styles.marginBottom16]}>
                  <View
                    style={[Styles.rowSpaceCenter, Styles.Height204, Styles.paddingHorizontal16]}
                  >
                    {chartData?.map((item, index) => {
                      return (
                        <View key={index}>
                          <View
                            style={[Styles.Width47, Styles.flexOne, Styles.backgroundColorWhite]}
                          >
                            <View style={[Styles.flexOne, Styles.justifyFlexEnd]}>
                              <Text
                                style={[
                                  Styles.fontSize10,
                                  Styles.lineHeight20,
                                  Styles.poppinsMedium,
                                  Styles.marginBottom8,
                                  Styles.textAlignCenter,
                                  Styles.colorBlack,
                                ]}
                              >
                                ₹{item?.invest_amount}L
                              </Text>
                            </View>
                            <View
                              style={[
                                { height: getReturnHeight(item) },
                                Styles.borderTopRightRadius8,
                                Styles.borderTopLeftRadius8,
                                Styles.backgroundPrimaryColor,
                                Styles.flexWrap,
                                Styles.overFlow,
                              ]}
                            >
                              <View style={[Styles.FullHeight, Styles.marginTopMinus60]}>
                                {[1, 2, 3, 4, 5, 6].map((index) => {
                                  return (
                                    <View
                                      key={index}
                                      style={[
                                        Styles.backgroundColorPaleLilac,
                                        Styles.Width1,
                                        Styles.marginLeft20,
                                        Styles.transForm45,
                                        Styles.Height80,
                                        Styles.marginBottomMinus60,
                                      ]}
                                    />
                                  );
                                })}
                              </View>
                            </View>
                            <View
                              style={[
                                Styles.backgroundColorSmokeLavender,
                                {
                                  height: getInvestedHeight(item),
                                },
                              ]}
                            />
                            <View
                              style={[
                                Styles.position,
                                Styles.Width65,
                                Styles.marginTop30,
                                Styles.justifyCenter,
                                Styles.bottom0,
                                Styles.marginBottomMinus40,
                                Styles.alignItemsCenter,
                                { marginLeft: scaleWidth(-8) },
                              ]}
                            >
                              <Text
                                style={[Styles.colorBlack, Styles.poppinsMedium, Styles.fontSize8]}
                              >
                                {item?.name}
                              </Text>
                              <Text
                                style={[
                                  Styles.poppinsSemiBold,
                                  Styles.fontSize10,
                                  Styles.colorSuccessGreen,
                                ]}
                              >
                                +{item?.return_amount}L
                              </Text>
                            </View>
                          </View>
                        </View>
                      );
                    })}
                  </View>
                  <View style={[Styles.backgroundColorOsloGrey, Styles.Height2]} />
                  <View
                    style={[
                      Styles.borderBottomColorPaleLilac,
                      Styles.position,
                      Styles.borderBottomWidth2,
                      Styles.left16,
                      Styles.right16,
                      {
                        bottom: getInvestedHeight(chartData[0]),
                        borderStyle: 'dashed',
                      },
                    ]}
                  />
                </View>
              )}
            </>
          )}
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};

export default FundCalculator;
