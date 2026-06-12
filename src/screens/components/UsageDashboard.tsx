import React from 'react';
import { View, ScrollView, Text, StyleSheet } from 'react-native';
import {
  LineChart,
} from 'react-native-gifted-charts';
import Theme from '../../assets/css/Theme';

const UsageDashboard = () => {
  const multiLineData = [
    {
      data: [
        { value: 4, label: 'W1' },
        { value: 6, label: 'W2' },
        { value: 5, label: 'W3' },
        { value: 7, label: 'W4' },
      ],
      color: '#1877F2',
      thickness: 2,
      hideDataPoints: false,
      label: 'Facebook',
    },
    {
      data: [
        { value: 2, label: 'W1' },
        { value: 3, label: 'W2' },
        { value: 4, label: 'W3' },
        { value: 3, label: 'W4' },
      ],
      color: '#E1306C',
      thickness: 2,
      hideDataPoints: false,
      label: 'Instagram',
    },
    {
      data: [
        { value: 6, label: 'W1' },
        { value: 5, label: 'W2' },
        { value: 7, label: 'W3' },
        { value: 8, label: 'W4' },
      ],
      color: '#FF0000',
      thickness: 2,
      hideDataPoints: false,
      label: 'YouTube',
    },
  ];

  return (
    <View style={styles.container}>
      {/* <Text style={styles.section}> Weekly Usage by Platform (Line)</Text> */}
      
      <LineChart
        isAnimated
        isMultipleLine
        data={multiLineData[0].data}
        data2={multiLineData[1].data}
        data3={multiLineData[2].data}
        color1={multiLineData[0].color}
        color2={multiLineData[1].color}
        color3={multiLineData[2].color}
        thickness1={multiLineData[0].thickness}
        thickness2={multiLineData[1].thickness}
        thickness3={multiLineData[2].thickness}
        hideDataPoints1={multiLineData[0].hideDataPoints}
        hideDataPoints2={multiLineData[1].hideDataPoints}
        hideDataPoints3={multiLineData[2].hideDataPoints}
        yAxisTextStyle={{ color: Theme.colors.lightWhite }}
        xAxisLabelTextStyle={{ color: Theme.colors.lightWhite}}
        showVerticalLines
        curved
      />
        
      {/* ✅ Legend for each line */}
      
    </View>
  );
};

export default UsageDashboard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // padding: 16,
    // backgroundColor: '#ffffff',
    // width:'100%',
  },
  section: {
    fontSize: 16,
    marginVertical: 14,
    fontWeight: '600',
  },
  legendRow: {
    flexDirection: 'row',
    gap:7,
    marginTop: 10,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 6,
  },
  legendLabel: {
    fontSize: 14,
    color: 'white',
  },
});
