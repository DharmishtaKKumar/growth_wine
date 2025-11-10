import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import { LineChart } from 'react-native-gifted-charts';
import { COLORS, Styles } from '../../../Theme';
import { scaleWidth } from '../../../Helper/responsive';

const portfolioData = [
  { value: 4000 },
  { value: 6700 },
  { value: 5200 },
  { value: 7000 },
  { value: 8500 },
  { value: 9233.5 },
  { value: 8000 },
  { value: 9000 },
  { value: 5000 },
  { value: 6000 },
  { value: 8000 },
];

// Define area chart props data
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
  const [selectedId, setSelectedId] = useState<number>(props.selectedId);
  // const [isApiLoading, setApiLoading] = useState<boolean>(props.apiLoading);
  // const [labels, setLabels] = useState<any>([]);
  // const [yaxis, setYaxisMax] = useState<number>(0);
  // const [minYAxis, setYaxisMin] = useState<number>(0);
  // const [chartData, setChartData] = useState<any>([]);
  // const [xLabel, setXLabel] = useState<any>([]);
  // const [yLabel, setYLabel] = useState<number>(0);
  const screenWidth = scaleWidth(328);
  const chartPadding = scaleWidth(32);
  const chartWidth = screenWidth - chartPadding;

  const initialSpacing = scaleWidth(4);
  const totalPoints = portfolioData.length;
  const spacing = totalPoints > 1 ? (chartWidth - initialSpacing) / (totalPoints - 1) : 0;

  // useEffect(() => {
  //   // setApiLoading(true);
  //   let data = [];
  //   if (props.chartData?.dataset) {
  //     data = props.chartData.dataset;
  //   } else if (props.chartData?.datasets) {
  //     data = props.chartData.datasets;
  //   } else {
  //     data = [];
  //   }
  //   // console.log('props.chartData?.datasets :::', data);
  //   let temp_array = [];
  //   if (data.length > 0) {
  //     for (let i = 0; i < data.length; i++) {
  //       temp_array.push({ x: i, y: data[i] });
  //     }
  //     // console.log('temp_array :::', temp_array);
  //     setChartData([...temp_array]);
  //     let max = Math.max(...data);
  //     // setYaxisMax(max);
  //     // setYaxisMin(Math.min(...data));
  //   } else {
  //     setChartData([]);
  //   }
  //   // setApiLoading(false);
  // }, [props.chartData.dataset, props.apiLoading]);

  // useEffect(() => {
  //   // console.log('data sets labels:::', props.yAxisValues);
  //   if (props.labels != undefined) {
  //     setLabels(props.labels);
  //     let total_x = props.labels.length;
  //     let x_label = [];
  //     x_label = [props.labels[0], props.labels[parseInt(total_x / 2)], props.labels[total_x - 1]];
  //     const formatted_dates = x_label.map((date) => date.slice(3));
  //     setXLabel(formatted_dates);
  //   }
  //   if (props.yAxisValues != undefined) {
  //     // let totay_y = props.yAxisValues.length;
  //     let y_label = Math.max(...props.yAxisValues);
  //     // y_label = [Math.max(...props.yAxisValues), Math.min(...props.yAxisValues)];
  //     setYLabel(y_label);
  //   }
  // }, [props.labels, props.yAxisValues]);

  // Function - handle tenure
  function _handleTenure(item: any) {
    if (item.filter_type != selectedId) {
      setSelectedId(item.filter_type);
      props.onChangeFilter(item);
    }
  }
  return (
    <View style={[Styles.paddingHorizontal16]}>
      <View style={[Styles.marginBottom24]}>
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
      </View>

      {props?.apiLoading == true ? (
        <View style={[Styles.flexOne, Styles.Height172, Styles.Width328, Styles.center]}>
          <ActivityIndicator color={COLORS.PRIMARY} size={'small'} />
        </View>
      ) : (
        <LineChart
          data={portfolioData}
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
          adjustToWidth={true}
          endSpacing={0}
          yAxisTextStyle={[
            Styles.poppinsRegular,
            Styles.fontSize10,
            Styles.lineHeight18,
            Styles.colorTextGrey,
          ]}
          showYAxisIndices={false}
          showXAxisIndices={false}
          noOfSections={5}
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
            radius: scaleWidth(5),
            pointer1Color: COLORS.PRIMARY,
            pointerLabelWidth: scaleWidth(100),
            pointerLabelHeight: scaleWidth(100),
            activatePointersOnLongPress: false,
            showPointerStrip: true,
            showPointer: true,
            showPointerInitially: true,
            persistPointer: true,
            initialPointerIndex: 2,
            pointerLabelComponent: (items: any, index: number) => {
              const [item1] = items;
              console.log(index);
              const maxValue = Math.max(...portfolioData.map((p) => p.value));

              const chartHeight = scaleWidth(180);

              const yValue1 = item1?.value ?? 0;

              const topOffset1 = chartHeight - (yValue1 / maxValue) * chartHeight;
              return (
                <View style={[Styles.positionAbsolute, Styles.marginTop60, Styles.column]}>
                  {/* Label for item1 */}
                  <View
                    style={[
                      Styles.positionAbsolute,
                      Styles.backgroundColorWhite,
                      Styles.borderRadius6,
                      Styles.paddingHorizontal4,
                      Styles.marginLeft20,
                      {
                        top: topOffset1 - scaleWidth(20),
                        shadowColor: '#000',
                        shadowOffset: { width: 0, height: 1 },
                        shadowOpacity: 0.2,
                        shadowRadius: 2,
                        elevation: 3,
                      },
                    ]}
                  >
                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize10, Styles.colorBlack]}>
                      <Text style={[Styles.interSemiBold]}>₹</Text>
                      {item1?.value ?? '--'}
                    </Text>
                  </View>
                </View>
              );
            },
          }}
        />
      )}

      {/* Period Selector */}

      <View style={[Styles.rowSpaceCenter, Styles.marginTop8]}>
        {props?.data?.map((item: any) => (
          <TouchableOpacity
            activeOpacity={0.8}
            key={item}
            onPress={() => _handleTenure(item)}
            style={[
              selectedId != item?.filter_type && Styles.borderWidth1,
              selectedId != item?.filter_type && Styles.borderColorLightPurple,
              Styles.Height24,
              Styles.flexOne,
              Styles.marginRight8,
              Styles.center,
              Styles.borderRadius4,
              selectedId === item?.filter_type && Styles.backgroundColorMacaroni,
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
              {item?.period}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

export default AreaChart;
