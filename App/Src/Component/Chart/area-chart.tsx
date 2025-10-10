import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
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

const niftyData = [
  { value: 1500 },
  { value: 3900 },
  { value: 7000 },
  { value: 5900 },
  { value: 7700 },
  { value: 8000 },
  { value: 8000 },
  { value: 5000 },
  { value: 5020 },
  { value: 6000 },
  { value: 7000 },
];

const DualLineChart: React.FC = () => {
  const [selectedRange, setSelectedRange] = useState('3Y');
  const screenWidth = scaleWidth(328);
  const chartPadding = scaleWidth(32);
  const chartWidth = screenWidth - chartPadding;

  const initialSpacing = scaleWidth(4);
  const totalPoints = portfolioData.length;
  const spacing = totalPoints > 1 ? (chartWidth - initialSpacing) / (totalPoints - 1) : 0;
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
        {/* <View style={[Styles.rowCenter]}>
          <View
            style={[
              Styles.HeightWidth7,
              Styles.borderRadius8,
              Styles.backgroundColorMacaroni,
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
            Nifty 50{' '}
            <Text style={[Styles.poppinsSemiBold]}>
              <Text style={[Styles.interMedium]}>₹</Text>10,900
            </Text>
          </Text>
        </View> */}
      </View>

      <LineChart
        data={portfolioData}
        data2={niftyData}
        areaChart
        curved={false}
        color={COLORS.PRIMARY}
        color2={COLORS.MACARONI}
        startFillColor="#7940E733"
        endFillColor="#fff"
        startOpacity={0.3}
        endOpacity={0}
        width={scaleWidth(328)}
        height={scaleWidth(180)}
        horizontalRulesStyle={{ padding: 30 }}
        // startFillColor2="#FDBA74"
        // endFillColor2="#FDBA74"
        startOpacity2={0}
        endOpacity2={0}
        dataPointsColor={COLORS.PRIMARY}
        dataPointsColor2={COLORS.MACARONI}
        //width={portfolioData.length * 55} // or your spacing * data.length
        spacing={spacing}
        initialSpacing={scaleWidth(4)}
        adjustToWidth={true}
        endSpacing={0}
        // adjustToWidth
        yAxisTextStyle={[
          Styles.poppinsRegular,
          Styles.fontSize10,
          Styles.lineHeight18,
          Styles.colorTextGrey,
        ]}
        showYAxisIndices={false}
        showXAxisIndices={false}
        rulesColor={COLORS.LIGHT_GREY}
        noOfSections={4}
        xAxisColor="transparent"
        yAxisColor="transparent"
        rulesType="dashed"
        showStripOnFocus
        showDataPointLabelOnFocus
        stripColor="#00CCAA"
        hideDataPoints1
        hideDataPoints2
        onDataPointClick={(item: any, index: any) => {
          console.log('Clicked:', item, index);
        }}
        pointerConfig={{
          pointerStripHeight: scaleWidth(180),
          pointerStripColor: '#04B488',
          pointerStripWidth: 1,
          pointerColor: '#7C3AED',
          radius: scaleWidth(5),
          pointer1Color: COLORS.PRIMARY,
          pointer2Color: COLORS.MACARONI,
          pointerLabelWidth: scaleWidth(100),
          // pointerLabelHeight: scaleWidth(100),
          activatePointersOnLongPress: false,
          showPointerStrip: true,
          showPointer: true,
          showPointerInitially: true,
          persistPointer: true,
          initialPointerIndex: 2,
          pointerLabelComponent: (items: any, index: number) => {
            const [item1, item2] = items;
            console.log(index);
            const maxValue = Math.max(
              ...portfolioData.map((p) => p.value),
              ...niftyData.map((n) => n.value),
            );

            const chartHeight = scaleWidth(180);

            const yValue1 = item1?.value ?? 0;
            const yValue2 = item2?.value ?? 0;

            const topOffset1 = chartHeight - (yValue1 / maxValue) * chartHeight;
            const topOffset2 = chartHeight - (yValue2 / maxValue) * chartHeight;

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

                {/* Label for item2 */}
                <View
                  style={[
                    Styles.positionAbsolute,
                    Styles.backgroundColorWhite,
                    Styles.borderRadius6,
                    Styles.paddingHorizontal4,
                    Styles.marginTop10,
                    Styles.marginLeft20,
                    {
                      top: topOffset2 - scaleWidth(10),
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
                    {item2?.value ?? '--'}
                  </Text>
                </View>
              </View>
            );
          },
        }}
      />

      {/* Period Selector */}
      <View style={[Styles.rowSpaceCenter, Styles.marginTop8]}>
        {['1Y', '3Y', '5Y'].map((period) => (
          <TouchableOpacity
            activeOpacity={0.8}
            key={period}
            onPress={() => setSelectedRange(period)}
            style={[
              selectedRange != period && Styles.borderWidth1,
              selectedRange != period && Styles.borderColorLightPurple,
              Styles.Height24,
              Styles.flexOne,
              Styles.marginRight8,
              Styles.center,
              Styles.borderRadius4,
              selectedRange === period && Styles.backgroundColorMacaroni,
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
              {period}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

export default DualLineChart;
