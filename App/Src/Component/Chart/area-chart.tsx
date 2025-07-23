import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { LineChart } from 'react-native-gifted-charts';

const portfolioData = [
  { value: 4000 },
  { value: 6000 },
  { value: 5000 },
  { value: 9000 },
  { value: 10900 },
  { value: 13000 },
];
const niftyData = [
  { value: 3000 },
  { value: 7000 },
  { value: 4500 },
  { value: 8500 },
  { value: 7585 },
  { value: 9000 },
];

const DualLineChart: React.FC = () => {
  const [selectedRange, setSelectedRange] = useState('3Y');

  return (
    <View style={{ backgroundColor: 'white', padding: 16, borderRadius: 12 }}>
      {/* Legend */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <View
            style={{
              width: 10,
              height: 10,
              borderRadius: 5,
              backgroundColor: '#7C3AED',
              marginRight: 8,
            }}
          />
          <Text>
            Growthvine portfolio <Text style={{ color: '#00AA55' }}>₹13,233.50</Text>
          </Text>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <View
            style={{
              width: 10,
              height: 10,
              borderRadius: 5,
              backgroundColor: '#F97316',
              marginRight: 8,
            }}
          />
          <Text>
            Nifty 50 <Text style={{ fontWeight: 'bold' }}>₹10,900</Text>
          </Text>
        </View>
      </View>

      {/* Chart */}
      <LineChart
        data={portfolioData}
        data2={niftyData}
        areaChart
        curved
        data2Color="#F97316"
        color="#7C3AED"
        startFillColor="green"
        endFillColor="yellow"
        startOpacity={0.6}
        endOpacity={0.1}
        data2StartFillColor="red"
        data2EndFillColor="red"
        data2StartOpacity={0.4}
        data2EndOpacity={0.1}
        showStripOnPress
        showDataPointOnPress
        stripColor="#00CCAA"
        dataPointsColor="#7C3AED"
        dataPointsColor2="#F97316"
        showYAxis={false}
        showXAxis={false}
        rulesColor="#eee"
        rulesType="dashed"
        height={200}
        spacing={40}
        onDataPointClick={(item, index) => {
          console.log('Clicked:', item, index);
        }}
        renderTooltip={(item) => (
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
        renderTooltip2={(item) => (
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

      {/* Period selector */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginTop: 20 }}>
        {['1Y', '3Y', '5Y'].map((period) => (
          <TouchableOpacity
            key={period}
            onPress={() => setSelectedRange(period)}
            style={{
              backgroundColor: selectedRange === period ? '#FED7AA' : '#F3F4F6',
              paddingVertical: 6,
              paddingHorizontal: 20,
              borderRadius: 8,
            }}
          >
            <Text style={{ color: '#111' }}>{period}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

export default DualLineChart;
