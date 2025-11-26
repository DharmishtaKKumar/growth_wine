import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import { LineChart } from 'react-native-gifted-charts';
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

  const screenWidth = scaleWidth(328);
  const chartPadding = scaleWidth(32);
  const chartWidth = screenWidth - chartPadding;

  const initialSpacing = scaleWidth(4);
  const totalPoints = chartData.length;
  const spacing = totalPoints > 1 ? (chartWidth - initialSpacing) / (totalPoints - 1) : 0;

  // Parse chartData dynamically
  useEffect(() => {
    let data: number[] = [];

    if (props?.chartData?.values) {
      data = props?.chartData.values;
    } else if (props?.chartData?.datasets) {
      data = props?.chartData.datasets;
    }

    if (Array.isArray(data) && data.length > 0) {
      const formattedData = data.map((value, i) => ({ value, index: i }));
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
    if (props?.yAxisValues && Array.isArray(props?.yAxisValues) && props?.yAxisValues.length > 0) {
      yValues = props?.yAxisValues;
    } else if (props?.chartData?.dataset || props?.chartData?.datasets) {
      yValues = props?.chartData?.dataset || props?.chartData?.datasets || [];
    }

    if (yValues.length > 0) {
      const minValue = Math.min(...yValues);
      const maxValue = Math.max(...yValues);

      const step = (maxValue - minValue) / 5;

      const axisValues = Array.from(
        { length: 6 },
        (_, i) => `₹${(maxValue - i * step).toFixed(2)}`,
      );

      console.log('y axis values :::', axisValues);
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
  // console.log('AREA_CHART____:', props?.data, props?.selectedId, {selectedId} );

  return (
    <View style={[]}>
      {/* Header */}
      {/* <View style={[Styles.marginBottom24, Styles.alignSelfFlexStart]}>
        <View style={[Styles.rowCenter, Styles.marginBottom8]}>
          <View
            style={[
              Styles.HeightWidth7,
              Styles.borderRadius8,
              Styles.backgroundColorLavender,
              Styles.marginRight8,
            ]}
          />
          <Text
            style={[
              Styles.poppinsRegular,
              Styles.fontSize12,
              Styles.lineHeight16,
              Styles.colorBlack,
            ]}
          >
            Growthvine portfolio{' '}
            <Text style={[Styles.colorSuccessGreen, Styles.poppinsSemiBold]}>
              <Text style={[Styles.interMedium]}>₹</Text>13,233.50
            </Text>
          </Text>
        </View>
      </View> */}

      {/* Chart Section */}
      {props?.apiLoading ? (
        <View
          style={[
            // Styles.flexOne,
            Styles.Height230,
            Styles.Width329,
            Styles.center,
            Styles.paddingHorizontal16,
          ]}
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
                paddingHorizontal: scaleWidth(0),
                overflow: 'hidden',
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
              width={scaleWidth(328)}
              height={scaleWidth(180)}
              dataPointsColor={COLORS.PRIMARY}
              spacing={spacing}
              initialSpacing={scaleWidth(4)}
              adjustToWidth
              endSpacing={0}
              noOfSections={4}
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
              onDataPointClick={(item: any, index: any) => {
                console.log('Clicked:', item, index);
              }}
              pointerConfig={{
                pointerStripHeight: scaleWidth(180),
                pointerStripColor: '#7C3AED',
                pointerStripWidth: 1,
                pointerColor: '#7C3AED',
                radius: scaleWidth(4),
                pointer1Color: COLORS.PRIMARY,
                pointerLabelWidth: scaleWidth(100),
                pointerLabelHeight: scaleWidth(100),
                activatePointersOnLongPress: false,
                showPointerStrip: true,
                showPointer: true,
                showPointerInitially: true,
                persistPointer: true,
                initialPointerIndex: 2,
                pointerLabelComponent: (items: any) => {
                  const [item1] = items;
                  const maxValue = Math.max(...chartData.map((p) => p.value));
                  const chartHeight = scaleWidth(180);
                  const yValue1 = item1?.value ?? 0;
                  const topOffset1 = chartHeight - (yValue1 / maxValue) * chartHeight;

                  const index = item1.index ?? 0;
                  const total = chartData.length;
                  const xPos = initialSpacing + spacing * index;
                  const isRightHalf = xPos > chartWidth / 1.5;

                  console.log('iindex:::', index);
                  console.log('total:::', total);
                  console.log('xpos:::', xPos);
                  console.log('is right:::', isRightHalf);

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
                            top: topOffset1 + scaleWidth(8),
                            shadowColor: '#000',
                            shadowOffset: { width: 0, height: 1 },
                            shadowOpacity: 0.2,
                            shadowRadius: 2,
                            elevation: 3,
                            marginLeft: isRightHalf ? scaleWidth(-38) : scaleWidth(20),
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
