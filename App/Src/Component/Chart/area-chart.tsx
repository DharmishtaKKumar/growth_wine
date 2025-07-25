import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { LineChart } from 'react-native-gifted-charts';
import { COLORS, Styles } from '../../../Theme';
import { scaleWidth } from '../../../Helper/responsive';

// props
type AreaChartProps = {
  type: number;
};

const portfolioData = [
  { value: 4000 },
  { value: 6700 },
  { value: 5200 },
  { value: 7000 },
  { value: 8500 },
  { value: 9233.5 },
];

const niftyData = [
  { value: 1500 },
  { value: 3900 },
  { value: 7000 },
  { value: 5900 },
  { value: 7700 },
  { value: 8000 },
];

const DualLineChart: React.FC<AreaChartProps> = (props: AreaChartProps) => {
  const [selectedRange, setSelectedRange] = useState('3Y');

  return (
    <View style={[]}>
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
            <Text style={[Styles.colorGreen, Styles.poppinsSemiBold]}>₹13,233.50</Text>
          </Text>
        </View>
        <View style={[Styles.rowCenter]}>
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
            Nifty 50 <Text style={[Styles.poppinsSemiBold]}>₹10,900</Text>
          </Text>
        </View>
      </View>
      <LineChart
        data={portfolioData}
        data2={niftyData}
        height={scaleWidth(180)}
        areaChart
        curved={props.type == 1 ? true : false}
        color={COLORS.PRIMARY}
        color2={COLORS.MACARONI}
        startFillColor="#ded5f33b"
        endFillColor="#fff"
        startOpacity={0.5}
        endOpacity={0.1}
        // startFillColor2="#FDBA74"
        // endFillColor2="#FDBA74"
        startOpacity2={0.3}
        endOpacity2={0.1}
        dataPointsColor={COLORS.PRIMARY}
        dataPointsColor2={COLORS.MACARONI}
        spacing={55}
        pointerConfig={{
          pointerStripHeight: scaleWidth(200),
          pointerStripColor: props.type == 1 ? '#04B488' : '#D9D9D9',
          pointerStripWidth: props.type == 1 ? 2 : 1,
          pointerColor: COLORS.PRIMARY,
          radius: 6,
          pointer1Color: COLORS.PRIMARY,
          pointer2Color: COLORS.MACARONI,
          pointerLabelWidth: 100,
          pointerLabelHeight: 50,
          activatePointersOnLongPress: false,
          showPointerStrip: true,
          showPointer: true,
          showPointerInitially: true,
          persistPointer: true,
          initialPointerIndex: 2,
          pointerLabelComponent: (items: any) => {
            const [item1, item2] = items; // item1 for portfolioData, item2 for niftyData
            return (
              <View
                style={{
                  backgroundColor: '#fff',
                  borderRadius: 6,
                  padding: 6,
                  elevation: 4,
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 1 },
                  shadowOpacity: 0.2,
                  shadowRadius: 2,
                }}
              >
                <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.colorBlack]}>
                  Portfolio: ₹{item1?.value ?? '--'}
                </Text>
                <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.colorBlack]}>
                  Nifty 50: ₹{item2?.value ?? '--'}
                </Text>
              </View>
            );
          },
        }}
        initialSpacing={scaleWidth(4)}
        endSpacing={0}
        adjustToWidth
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
        renderTooltip={(item: any) => (
          <View style={{ alignItems: 'center' }}>
            <View
              style={{
                backgroundColor: '#7C3AED',
                paddingHorizontal: 8,
                paddingVertical: 4,
                borderRadius: 12,
              }}
            >
              <Text style={{ color: 'white', fontSize: 12 }}>₹{item.value}</Text>
            </View>
          </View>
        )}
        renderTooltip2={(item: any) => (
          <View style={{ alignItems: 'center' }}>
            <View
              style={{
                backgroundColor: '#F97316',
                paddingHorizontal: 8,
                paddingVertical: 4,
                borderRadius: 12,
              }}
            >
              <Text style={{ color: 'white', fontSize: 12 }}>₹{item.value}</Text>
            </View>
          </View>
        )}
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
