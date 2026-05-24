import React, { useEffect, useRef, useState, useCallback } from 'react';
import { View, Animated, AppState } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Styles } from '../../../Theme';

type AnimationBubbleProps = {
  images: any[];
};

const AnimationBubble: React.FC<AnimationBubbleProps> = ({ images: propImages }) => {
  const scaleAnimation = useRef(new Animated.Value(0.3)).current;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [images, setImages] = useState<any[]>([]);
  const animationRef = useRef<Animated.CompositeAnimation | null>(null);
  const isActiveRef = useRef(true);
  const appState = useRef(AppState.currentState);

  useEffect(() => {
    if (propImages && propImages.length > 0) {
      setImages(propImages);
    }
  }, [propImages]);

  const runAnimation = useCallback(() => {
    if (!isActiveRef.current || images.length === 0) return;

    animationRef.current = Animated.sequence([
      Animated.timing(scaleAnimation, {
        toValue: 1,
        duration: 1400,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnimation, {
        toValue: 0.4,
        duration: 1200,
        useNativeDriver: true,
      }),
    ]);

    animationRef.current.start(({ finished }) => {
      if (finished && isActiveRef.current) {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
        runAnimation();
      }
    });
  }, [images, scaleAnimation]);

  // Stop animation when screen is not in-focus
  useFocusEffect(
    useCallback(() => {
      isActiveRef.current = true;
      if (images.length > 0) {
        runAnimation();
      }

      return () => {
        isActiveRef.current = false;
        if (animationRef.current) {
          animationRef.current.stop();
        }
      };
    }, [images, runAnimation]),
  );

  // Handle background/foreground state changes
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState) => {
      if (appState.current.match(/active/) && nextAppState === 'background') {
        isActiveRef.current = false;
        if (animationRef.current) {
          animationRef.current.stop();
        }
      } else if (appState.current.match(/background/) && nextAppState === 'active') {
        isActiveRef.current = true;
        if (images.length > 0) {
          runAnimation();
        }
      }
      appState.current = nextAppState;
    });

    return () => {
      subscription.remove();
    };
  }, [images, runAnimation]);

  // Clean up
  useEffect(() => {
    return () => {
      isActiveRef.current = false;
      if (animationRef.current) {
        animationRef.current.stop();
      }
      scaleAnimation.stopAnimation();
    };
  }, [scaleAnimation]);

  if (images.length === 0) {
    return null;
  }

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

export default React.memo(AnimationBubble);
