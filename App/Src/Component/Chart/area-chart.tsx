/* File : area-chart.tsx
 * Description :area chart component
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */

import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native';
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

const AreaChart: React.FC<AreaChartProps> = (props: AreaChartProps) => {
  const [selectedId, setSelectedId] = useState<number>(props?.selectedId);
  const [chartData, setChartData] = useState<any[]>([]);
  const [xLabel, setXLabel] = useState<any[]>([]);
  const [minY, setMinY] = useState<number>(0);
  const [maxY, setMaxY] = useState<number>();

  // 10% buffer below min, 5% buffer above max
  const range = Math.max(0, (maxY ?? 0) - minY);
  const paddingBelow = minY !== 0 ? 0.1 * Math.abs(minY) : range > 0 ? 0.1 * range : 1;
  const paddingAbove = (maxY ?? 0) !== 0 ? 0.05 * Math.abs(maxY) : range > 0 ? 0.05 * range : 1;
  const chartMin = minY - paddingBelow;
  const chartMax = (maxY ?? 0) + paddingAbove;
  // const displayRange = Math.max(chartMax - chartMin, paddingBelow + paddingAbove);
  const sections = 4;
  const rawRange = chartMax - chartMin;
  const step = Math.ceil(rawRange / sections);
  const adjustedMax = chartMin + step * sections;

  const displayRange = adjustedMax - chartMin;
  const displayChartData =
    chartData.length > 0 ? chartData.map((d) => ({ ...d, value: Number(d.value) - chartMin })) : [];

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
      const formatted_data = data?.map((value, index) => ({
        value: Number(value),
        index: index,
      }));
      setChartData(formatted_data);
    } else {
      setChartData([]);
    }
  }, [props?.chartData, props?.apiLoading]);

  // set y and x axis labels
  useEffect(() => {
    // x axis labels
    if (props?.labels && Array.isArray(props?.labels)) {
      const total = props?.labels.length;
      const x_label = [
        props?.labels[0],
        props?.labels[Math.floor(total / 2)],
        props?.labels[total - 1],
      ];
      const formattedDates = x_label.map((date) => date?.slice(3));
      setXLabel(formattedDates);
    }

    // y axis labels
    let yValues: number[] = [];
    if (props?.yAxisValues?.length) {
      yValues = props.yAxisValues;
    } else if (props?.chartData?.values) {
      yValues = props.chartData.values;
    }
    if (yValues.length > 0) {
      const min_value = Math.min(...yValues);
      const max_value = Math.max(...yValues);
      setMinY(min_value);
      setMaxY(max_value);
      console.log('max value::: => ', max_value, 'min value::: => ', min_value);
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
    <View>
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
          <>
            <LineChart
              data={displayChartData}
              areaChart
              color={COLORS.PRIMARY}
              startFillColor="#7940E733"
              endFillColor="#fff"
              startOpacity={0.3}
              endOpacity={0}
              width={scaleWidth(290)}
              height={scaleWidth(180)}
              dataPointsColor={COLORS.PRIMARY}
              spacing={spacing}
              initialSpacing={0}
              adjustToWidth={false}
              endSpacing={0}
              noOfSections={4}
              noOfVerticalLines={0}
              yAxisTextNumberOfLines={3}
              maxValue={displayRange}
              yAxisLabelWidth={scaleWidth(38)}
              yAxisLabelPrefix="₹"
              formatYLabel={(label: string) => {
                const num = Number(label);
                return isNaN(num) ? label : (num + chartMin).toFixed(0);
              }}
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
                pointerStripHeight: scaleWidth(180),
                pointerStripColor: '#7C3AED',
                pointerStripWidth: scaleWidth(1),
                radius: scaleWidth(4),
                activatePointersOnLongPress: false,
                pointerColor: '#7C3AED',
                showPointerStrip: true,
                persistPointer: true,
                // autoAdjustPointerLabelPosition: true,
                // pointerLabelWidth: scaleWidth(150),
                // pointerLabelHeight: scaleWidth(120),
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
                  const chart_height = scaleWidth(180);
                  const value = item1.value ?? 0;
                  const range = displayRange || 1;
                  const normalized = value / range;
                  const topOffset = chart_height - normalized * chart_height;

                  const index = item1.index ?? 0;
                  const x_position = initialSpacing + spacing * index;
                  const isRightHalf = x_position > chartWidth / 1.5;
                  const isBottom = normalized < 0.15;
                  console.log('bottom:::', isBottom);
                  return (
                    <View style={[Styles.positionAbsolute]}>
                      <View
                        style={[
                          Styles.positionAbsolute,
                          Styles.backgroundColorWhite,
                          Styles.borderRadius6,
                          Styles.paddingHorizontal4,
                          Styles.marginLeft20,
                          {
                            top: isBottom ? topOffset - scaleWidth(27) : topOffset - scaleWidth(1),
                            shadowColor: '#000',
                            shadowOffset: { width: 0, height: 1 },
                            shadowOpacity: 0.2,
                            shadowRadius: 2,
                            elevation: 3,
                            marginLeft: isRightHalf ? scaleWidth(-38) : scaleWidth(20),
                            left: isRightHalf ? scaleWidth(-30) : scaleWidth(1),
                          },
                        ]}
                      >
                        <View style={[Styles.alignItemsCenter]}>
                          <Text
                            style={[
                              Styles.poppinsSemiBold,
                              Styles.fontSize10,
                              Styles.lineHeight14,
                              Styles.colorBlack,
                            ]}
                          >
                            NAV: <Text style={[Styles.interSemiBold]}>₹</Text>
                            {Number(chartData[item1.index].value).toFixed(2) ??
                              Number(item1.value).toFixed(2) ??
                              '--'}
                          </Text>
                          <Text
                            style={[
                              Styles.poppinsRegular,
                              Styles.fontSize10,
                              Styles.lineHeight14,
                              Styles.colorBlack,
                            ]}
                          >
                            {props?.labels?.[item1?.index] ?? '--'}
                          </Text>
                        </View>
                      </View>
                    </View>
                  );
                },
              }}
            />
            <View
              style={[
                Styles.rowSpaceCenter,
                Styles.Height16,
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
          </>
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
