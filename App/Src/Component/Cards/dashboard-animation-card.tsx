import React, { useEffect, useRef, useState } from 'react';
import { View, Animated } from 'react-native';
import { Styles } from '../../../Theme';

type AnimationBubbleProps = {
  images: any[];
};

const AnimationBubble: React.FC<AnimationBubbleProps> = ({ images: propImages }) => {
  const scaleAnimation = useRef(new Animated.Value(0.3)).current;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [images, setImages] = useState<any[]>([]);

  useEffect(() => {
    if (propImages && propImages.length > 0) {
      setImages(propImages);
    }
  }, [propImages]);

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
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
      runAnimation();
    });
  };

  useEffect(() => {
    if (images.length > 0) {
      runAnimation();
    }

    return () => {
      scaleAnimation.stopAnimation();
    };
  }, [images]);

  return (
    <View style={Styles.center}>
      <Animated.View
        style={[
          Styles.HeightWidth40,
          Styles.borderRadius40,
          Styles.backgroundColorWhite,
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
          source={{ uri: images[currentIndex] }}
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
