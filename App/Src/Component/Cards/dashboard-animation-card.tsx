import React, { useEffect, useRef, useState } from 'react';
import { View, Animated } from 'react-native';
import Images from '../../../Assets/Images';
import { Styles } from '../../../Theme';

const IMAGES = [Images.fund_1, Images.hdfc_fund, Images.fund_2, Images.fund_3];

const AnimationBubble: React.FC = () => {
  const scaleAnimation = useRef(new Animated.Value(0.3)).current;
  const [currentIndex, setCurrentIndex] = useState(0);

  const runAnimation = () => {
    Animated.sequence([
      Animated.timing(scaleAnimation, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnimation, {
        toValue: 0.4,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % IMAGES.length);
      runAnimation();
    });
  };

  useEffect(() => {
    runAnimation();

    return () => {
      scaleAnimation.stopAnimation();
    };
  }, []);

  return (
    <View style={Styles.center}>
      <Animated.View
        style={[
          Styles.HeightWidth40,
          Styles.borderRadius40,
          { backgroundColor: 'white' },
          {
            transform: [{ scale: scaleAnimation }],
            shadowOpacity: scaleAnimation.interpolate({
              inputRange: [0.3, 1],
              outputRange: [0.8, 0.3],
            }),
          },
        ]}
      >
        <Animated.Image
          source={IMAGES[currentIndex]}
          style={[
            Styles.HeightWidth40,
            Styles.borderRadius40,
            {
              opacity: scaleAnimation.interpolate({
                inputRange: [0.3, 1],
                outputRange: [0.01, 1],
              }),
            },
          ]}
          resizeMode="contain"
        />
      </Animated.View>
    </View>
  );
};

export default AnimationBubble;
