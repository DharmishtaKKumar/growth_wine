/* File : area-chart.tsx
 * Description :area chart component
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */

import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import { LineChart } from 'react-native-gifted-charts';

// manual import
import { COLORS, Styles } from '../../../Theme';
import { scaleWidth } from '../../../Helper/responsive';

type AreaChartProps = {
  apiLoading: boolean;
  selectedId: number;
  data: any;
  labels: any;
  chartData: any;
  type: number;
  showNav: boolean;
  yAxisValues: any;
  onChangeFilter: (item: any) => void;
};

const AreaChart: React.FC<AreaChartProps> = (props) => {
  const [selectedId, setSelectedId] = useState<number>(props?.selectedId);
  // const [labels, setLabels] = useState<any[]>([]);
  const [chartData, setChartData] = useState<any[]>([]);
  const [xLabel, setXLabel] = useState<any[]>([]);
  const [yLabel, setYLabel] = useState<string[]>([]);
  const [minY, setMinY] = useState<number>();
  const [maxY, setMaxY] = useState<number>();
  const [minYAxis, setYaxisMin] = useState(0);

  const screenWidth = scaleWidth(318);
  const chartPadding = scaleWidth(32);
  const chartWidth = screenWidth - chartPadding;

  const initialSpacing = scaleWidth(4);
  const totalPoints = chartData.length;
  const spacing = totalPoints > 1 ? (chartWidth - initialSpacing) / (totalPoints - 1) : 0;

  useEffect(() => {
    let data: number[] = [];

    if (props?.chartData?.values) {
      data = props?.chartData.values;
    } else if (props?.chartData?.datasets) {
      data = props?.chartData.datasets;
    }

    if (Array.isArray(data) && data.length > 0) {
      const formattedData = data.map((value, i) => ({
        value: Number(value),
        index: i,
      }));
      setChartData(formattedData);
    } else {
      setChartData([]);
    }
  }, [props?.chartData, props?.apiLoading]);

  // Set X & Y axis labels
  useEffect(() => {
    if (props?.labels && Array.isArray(props?.labels)) {
      // setLabels(props?.labels);
      const total = props?.labels.length;
      const x_label = [
        props?.labels[0],
        props?.labels[Math.floor(total / 2)],
        props?.labels[total - 1],
      ];
      const formattedDates = x_label.map((date) => date.slice(3));
      setXLabel(formattedDates);
    }

    let yValues: number[] = [];
    if (props?.yAxisValues?.length) {
      yValues = props.yAxisValues;
    } else if (props?.chartData?.values) {
      yValues = props.chartData.values;
    }

    if (!yValues.length) return;

    if (yValues.length > 0) {
      const minValue = Math.min(...yValues);
      const maxValue = Math.max(...yValues);
      setMinY(minValue);
      setMaxY(maxValue);
      setYaxisMin(Math.min(...yValues));
      console.log('max value::: => ', maxValue, 'min value::: => ', minValue);
      const step = (maxValue - minValue) / 4;
      const axisValues = Array.from(
        { length: 5 },
        (_, i) => `₹${(minValue + i * step).toFixed(2)}`,
      );
      console.log('final values:::=>', JSON.stringify(axisValues));
      setYLabel(axisValues);
    }
  }, [props?.labels, props?.yAxisValues, props?.chartData]);

  // Function - handle tenure
  const _handleTenure = (item: any) => {
    const id = item?.filter_type ? item?.filter_type : item?.value;
    if (id !== selectedId) {
      setSelectedId(id);
      props?.onChangeFilter(item);
    }
  };

  return (
    <View style={[]}>
      {/* Chart Section */}
      {props?.apiLoading ? (
        <View
          style={[Styles.Height230, Styles.Width329, Styles.center, Styles.paddingHorizontal16]}
        >
          <ActivityIndicator color={COLORS.PRIMARY} size="small" />
        </View>
      ) : chartData.length === 0 ? (
        <View style={[Styles.Height230, Styles.Width329, Styles.center]}>
          <Text style={[Styles.colorTextGrey, Styles.fontSize12]}>No data available</Text>
        </View>
      ) : (
        <View style={[Styles.Height230]}>
          <View
            style={[
              {
                width: '100%',
                paddingHorizontal: 0,
                overflow: 'hidden',
                height: scaleWidth(194),
              },
            ]}
          >
            <LineChart
              data={chartData}
              areaChart
              curved={false}
              color={COLORS.PRIMARY}
              startFillColor="#7940E733"
              endFillColor="#fff"
              startOpacity={0.3}
              endOpacity={0}
              width={scaleWidth(320)}
              height={scaleWidth(180)}
              dataPointsColor={COLORS.PRIMARY}
              spacing={spacing}
              initialSpacing={0}
              adjustToWidth={false}
              endSpacing={0}
              noOfSections={4}
              noOfVerticalLines={0}
              yAxisOffset={minYAxis}
              yAxisTextNumberOfLines={3}
              yAxisMinValue={minY}
              yAxisMaxValue={maxY}
              yAxisLabelWidth={scaleWidth(38)}
              yAxisLabelTexts={yLabel}
              yAxisTextStyle={[
                Styles.poppinsRegular,
                Styles.fontSize10,
                Styles.lineHeight18,
                Styles.colorTextGrey,
              ]}
              showYAxisIndices={false}
              showXAxisIndices={false}
              xAxisColor="transparent"
              yAxisColor="transparent"
              showDataPointLabelOnFocus
              hideDataPoints1
              pointerConfig={{
                marginLeft: -scaleWidth(6),
                pointerStripHeight: scaleWidth(180),
                pointerStripColor: '#7C3AED',
                pointerStripWidth: scaleWidth(1),
                radius: scaleWidth(4),
                activatePointersOnLongPress: false,
                // autoAdjustPointerLabelPosition: true,
                pointerColor: '#7C3AED',
                // pointer1Color: COLORS.PRIMARY,
                pointerLabelWidth: scaleWidth(100),
                pointerLabelHeight: scaleWidth(100),
                showPointerStrip: true,
                showPointerInitially: true,
                persistPointer: true,
                initialPointerIndex: chartData.length > 2 ? 2 : chartData.length - 1,
                pointerComponent: () => {
                  const innerColor = COLORS.WHITE;
                  return (
                    <View
                      style={[
                        {
                          backgroundColor: COLORS.PRIMARY,
                          height: scaleWidth(12),
                          width: scaleWidth(12),
                          borderRadius: scaleWidth(10),
                          shadowColor: '#000',
                          shadowOffset: { width: 0, height: 1 },
                          shadowOpacity: 0.2,
                          shadowRadius: 2,
                          elevation: 3,
                          transform: [
                            { translateX: scaleWidth(-1) },
                            { translateY: scaleWidth(-1) },
                          ],
                        },
                        Styles.center,
                        Styles.alignSelfCenter,
                      ]}
                    >
                      <View
                        style={[
                          {
                            height: 8,
                            width: 8,
                            backgroundColor: innerColor,
                            borderRadius: 6,
                          },
                        ]}
                      />
                    </View>
                  );
                },
                pointerLabelComponent: (items: any) => {
                  const [item1] = items;
                  const chartHeight = scaleWidth(180);
                  const minValue = minY ?? 0;
                  const maxValue = maxY ?? 0;
                  const range = maxValue - minValue || 1;

                  const value = item1.value ?? 0;

                  const normalized = (value - minValue) / range;
                  const topOffset = chartHeight - normalized * chartHeight;

                  const index = item1.index ?? 0;
                  const xPos = initialSpacing + spacing * index;
                  const isRightHalf = xPos > chartWidth / 1.5;
                  const isBottom = normalized < 0.15;

                  return (
                    <View style={[Styles.positionAbsolute, Styles.marginTop60, Styles.column]}>
                      <View
                        style={[
                          Styles.positionAbsolute,
                          Styles.backgroundColorWhite,
                          Styles.borderRadius6,
                          Styles.paddingHorizontal4,
                          Styles.marginLeft20,
                          {
                            top: isBottom ? topOffset - scaleWidth(28) : topOffset - scaleWidth(10),
                            shadowColor: '#000',
                            shadowOffset: { width: 0, height: 1 },
                            shadowOpacity: 0.2,
                            shadowRadius: 2,
                            elevation: 3,
                            marginLeft: isRightHalf ? scaleWidth(-38) : scaleWidth(20),
                            left: isRightHalf ? scaleWidth(-4) : scaleWidth(1),
                          },
                        ]}
                      >
                        <Text
                          style={[Styles.poppinsSemiBold, Styles.fontSize10, Styles.colorBlack]}
                        >
                          <Text style={[Styles.interSemiBold]}>₹</Text>
                          {item1?.value ?? '--'}
                        </Text>
                      </View>
                    </View>
                  );
                },
              }}
            />
          </View>
          <View
            style={[
              Styles.rowSpaceCenter,
              Styles.Height16,
              Styles.marginTop4,
              { width: chartWidth },
              Styles.alignSelfFlexEnd,
            ]}
          >
            {props?.apiLoading == false &&
              xLabel.map((item, index) => {
                return (
                  <Text
                    style={[
                      Styles.poppinsRegular,
                      Styles.fontSize10,
                      Styles.lineHeight16,
                      Styles.colorGraniteGray,
                    ]}
                    key={index}
                  >
                    {item}
                  </Text>
                );
              })}
          </View>
        </View>
      )}

      {/* Period Selector */}
      <View style={[Styles.rowSpaceCenter, Styles.marginTop16]}>
        {props?.data?.map((item: any) => {
          const id = item?.filter_type ? item?.filter_type : item?.value;
          return (
            <TouchableOpacity
              activeOpacity={0.8}
              key={id}
              onPress={() => _handleTenure(item)}
              style={[
                selectedId !== id && Styles.borderWidth1,
                selectedId !== id && Styles.borderColorLightPurple,
                Styles.Height24,
                Styles.flexOne,
                Styles.marginRight8,
                Styles.center,
                Styles.borderRadius4,
                selectedId === id && Styles.backgroundColorMacaroni,
              ]}
            >
              <Text
                style={[
                  Styles.poppinsSemiBold,
                  Styles.fontSize10,
                  Styles.lineHeight16,
                  Styles.colorPureBlack,
                ]}
              >
                {item?.period ? item?.period : item?.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

export default AreaChart;
