/*
 *   File : progress-bar.tsx
 *   Author URI : https://evoqins.com
 *   Description : component for chart - progress bar
 *   Integrations : null
 *   Version : v1.1
 */
import React, { useEffect, useRef, useState } from 'react';
import { View, Animated, Text, Easing } from 'react-native';

//manual imports
import { CONSTANTS, Styles } from '../../../Theme';
import { scaleWidth } from '../../../Helper/responsive';
const TOTAL_BARS = 80;
const BAR_WIDTH = scaleWidth(4);
const BAR_SPACING = scaleWidth(2);
const ANIMATION_DURATION = 1500;
// const { width } = Dimensions.get('window');
const COLOR_GRADIENT = [
  '#D02F2F', // red
  '#F56200', // orange
  '#FECA2A', // yellow
  '#01CE34', // green
  '#FECA2A', // yellow
  '#F56200', // orange
  '#D02F2F', // red
];
// value between 1 and 10
type AnimatedPyramidBarGraphProps = {
  targetValue: number;
  title: string;
  value: number;
};

// Interpolate between two hex colors
const interpolateHexColor = (start: string, end: string, factor: number): string => {
  const r = Math.round(
    parseInt(start.slice(1, 3), 16) * (1 - factor) + parseInt(end.slice(1, 3), 16) * factor,
  );
  const g = Math.round(
    parseInt(start.slice(3, 5), 16) * (1 - factor) + parseInt(end.slice(3, 5), 16) * factor,
  );
  const b = Math.round(
    parseInt(start.slice(5, 7), 16) * (1 - factor) + parseInt(end.slice(5, 7), 16) * factor,
  );
  return `rgb(${r},${g},${b})`;
};

// Map 0–1 to a color from the gradient
const getColorFromGradient = (value: number): string => {
  const scaled = value * (COLOR_GRADIENT.length - 1);
  const index = Math.floor(scaled);
  const remainder = scaled - index;
  const start = COLOR_GRADIENT[index];
  const end = COLOR_GRADIENT[index + 1] ?? start;
  return interpolateHexColor(start, end, remainder);
};

// Normalize target value from 1–10 to 0.5–1
const mapValue = (input: number): number => {
  const clamped = Math.max(1, Math.min(10, input));
  return 0.5 + ((clamped - 1) / 9) * 0.5;
};

const generateHeights = (): number[] => {
  const CENTER_BARS = 5;
  const sideCount = Math.floor((TOTAL_BARS - CENTER_BARS) / 2);

  const left = Array(sideCount).fill(scaleWidth(40));
  const center = [scaleWidth(60), scaleWidth(70), scaleWidth(80), scaleWidth(70), scaleWidth(60)];
  const right = Array(sideCount).fill(scaleWidth(40));

  return [...left, ...center, ...right];
};

const getAnimatedGradientColor = (progress: number, index: number): string => {
  const centerIndex = Math.floor(TOTAL_BARS / 2);
  const distanceFactor = (index - centerIndex) / TOTAL_BARS;
  const animatedValue = (progress + distanceFactor + 1) % 1;
  return getColorFromGradient(animatedValue);
};

const AnimatedPyramidBarGraph: React.FC<AnimatedPyramidBarGraphProps> = ({ targetValue = 1 }) => {
  const animation = useRef(new Animated.Value(0)).current;
  const [isDone, setIsDone] = useState(false);
  const [progress, setProgress] = useState(0);
  const barHeights = generateHeights();
  const finalProgress = mapValue(targetValue);

  useEffect(() => {
    Animated.timing(animation, {
      toValue: 1,
      duration: ANIMATION_DURATION,
      easing: Easing.linear,
      useNativeDriver: false,
    }).start(() => {
      setIsDone(true);
    });
    const listener = animation.addListener(({ value }) => {
      setProgress(value);
    });
    return () => {
      animation.removeListener(listener);
    };
  }, []);

  return (
    <View style={[Styles.alignItemsCenter, { width: CONSTANTS.Width }]}>
      {/* Centered target value - full width container so text stays centered on all devices */}
      <View style={[Styles.center, { width: CONSTANTS.Width }]}>
        {isDone && (
          <Text
            style={[
              Styles.fontSize40,
              Styles.poppinsBold,
              Styles.lineHeight56,
              Styles.colorWhite,
              Styles.textAlignCenter,
            ]}
          >
            {targetValue}
          </Text>
        )}
      </View>

      {/* Graph container - centered bar row */}
      <View
        style={[
          Styles.row,
          Styles.justifyCenter,
          { width: CONSTANTS.Width },
          Styles.alignItemsFlexEnd,
        ]}
      >
        {barHeights.map((height, index) => (
          <View
            key={index}
            style={{
              width: BAR_WIDTH,
              height,
              marginHorizontal: BAR_SPACING / 2,
              backgroundColor: isDone
                ? getAnimatedGradientColor(finalProgress, index)
                : getAnimatedGradientColor(progress, index),
              borderRadius: 2,
            }}
          />
        ))}
      </View>
    </View>
  );
};
export default AnimatedPyramidBarGraph;
