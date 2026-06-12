import React from 'react';
import { View, Dimensions, Text } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import LineChart from 'react-native-simple-line-chart';

const LineChartGraph = () => {
  const usageData = [
    {
      platform: 'Facebook',
      color: '#4267B2',
      data: [
        { x: new Date('2025-08-01').getTime(), y: 120, extraData: { formattedValue: '120 min', formattedTime: 'Aug 1' } },
        { x: new Date('2025-08-02').getTime(), y: 90, extraData: { formattedValue: '90 min', formattedTime: 'Aug 2' } },
        { x: new Date('2025-08-03').getTime(), y: 100, extraData: { formattedValue: '100 min', formattedTime: 'Aug 3' } },
        { x: new Date('2025-08-04').getTime(), y: 80, extraData: { formattedValue: '80 min', formattedTime: 'Aug 4' } },
      ],
    },
    {
      platform: 'Instagram',
      color: '#C13584',
      data: [
        { x: new Date('2025-08-01').getTime(), y: 60, extraData: { formattedValue: '60 min', formattedTime: 'Aug 1' } },
        { x: new Date('2025-08-02').getTime(), y: 70, extraData: { formattedValue: '70 min', formattedTime: 'Aug 2' } },
        { x: new Date('2025-08-03').getTime(), y: 75, extraData: { formattedValue: '75 min', formattedTime: 'Aug 3' } },
        { x: new Date('2025-08-04').getTime(), y: 90, extraData: { formattedValue: '90 min', formattedTime: 'Aug 4' } },
      ],
    },
    {
      platform: 'YouTube',
      color: '#FF0000',
      data: [
        { x: new Date('2025-08-01').getTime(), y: 150, extraData: { formattedValue: '150 min', formattedTime: 'Aug 1' } },
        { x: new Date('2025-08-02').getTime(), y: 160, extraData: { formattedValue: '160 min', formattedTime: 'Aug 2' } },
        { x: new Date('2025-08-03').getTime(), y: 130, extraData: { formattedValue: '130 min', formattedTime: 'Aug 3' } },
        { x: new Date('2025-08-04').getTime(), y: 140, extraData: { formattedValue: '140 min', formattedTime: 'Aug 4' } },
      ],
    },
  ];

  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: '#fff' }}>
      <View style={{ flex: 1, paddingTop: 60 }}>
        <Text style={{ textAlign: 'center', fontSize: 18, marginBottom: 10 }}>
          Social Media Usage (Daily)
        </Text>

        <LineChart
          lines={usageData.map((platform) => ({
            data: platform.data,
            lineColor: platform.color,
            curve: 'linear',
            endPointConfig: {
              color: platform.color,
              radius: 5,
              animated: true,
            },
            activePointConfig: {
              color: platform.color,
              showVerticalLine: true,
            },
            activePointComponent: (point) => (
              <View
                style={{
                  backgroundColor: platform.color,
                  padding: 10,
                  borderRadius: 10,
                }}
              >
                <Text style={{ color: 'white' }}>{point?.extraData?.formattedValue}</Text>
                <Text style={{ color: 'white' }}>{point?.extraData?.formattedTime}</Text>
                <Text style={{ color: 'white' }}>{platform.platform}</Text>
              </View>
            ),
          }))}
          height={250}
          width={Dimensions.get('screen').width}
        />
      </View>
    </GestureHandlerRootView>
  );
};

export default LineChartGraph;
