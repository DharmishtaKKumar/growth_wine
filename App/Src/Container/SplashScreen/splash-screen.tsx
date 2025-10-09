import React, { useEffect, useRef, useState } from 'react';
import { View, Animated, StyleSheet, Easing, StatusBar } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

// Manual Import
import App from '../../../Navigator/router';
import Images from '../../../Assets/Images';
import { Styles } from '../../../Theme';

const SplashScreen: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const scaleAnimation = useRef(new Animated.Value(16)).current;
  const moveToLeft = useRef(new Animated.Value(50)).current;
  const titleAnimation = useRef(new Animated.Value(20)).current;
  const titleAnimationY = useRef(new Animated.Value(-10)).current;
  const titleOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    StatusBar.setBarStyle('light-content', true);
    // StatusBar.setBackgroundColor('#0F0F0F');
  }, []);

  useEffect(() => {
    Animated.timing(scaleAnimation, {
      toValue: 1,
      duration: 2500,
      easing: Easing.out(Easing.exp),
      useNativeDriver: true,
    }).start();

    const timeout = setTimeout(() => {
      Animated.parallel([
        Animated.timing(titleOpacity, {
          toValue: 1,
          duration: 100,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(titleAnimation, {
          toValue: 0,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(titleAnimationY, {
          toValue: 0,
          duration: 100,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]).start(() => {
        Animated.timing(moveToLeft, {
          toValue: -15,
          duration: 1300,
          easing: Easing.out(Easing.poly(3)),
          useNativeDriver: true,
        }).start(() => {
          Animated.parallel([
            Animated.timing(moveToLeft, {
              toValue: 8,
              duration: 500,
              useNativeDriver: true,
            }),
            Animated.timing(scaleAnimation, {
              toValue: 0.85,
              duration: 500,
              easing: Easing.inOut(Easing.ease),
              useNativeDriver: true,
            }),
          ]).start(() => {
            StatusBar.setBarStyle('dark-content', true);
            // StatusBar.setBackgroundColor('#0F0F0F');
            setLoading(false);
          });
        });
      });
    }, 1000);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <View style={Styles.flexOne}>
      {/* Main app mounted in background */}
      <App />

      {/* Splash overlay */}
      {loading && (
        <LinearGradient
          colors={['#0F0F0F', '#41237A']}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
          style={[StyleSheet.absoluteFill, Styles.justifyCenter, Styles.alignItemsCenter]}
        >
          <Animated.View
            style={[
              Styles.justifyCenter,
              Styles.alignItemsCenter,
              Styles.row,
              { transform: [{ translateX: moveToLeft }] },
            ]}
          >
            <Animated.Image
              source={Images.logo}
              style={[
                Styles.Height55,
                Styles.Width55,
                { transform: [{ scale: scaleAnimation }, { translateX: scaleAnimation }] },
              ]}
              resizeMode="contain"
            />
            <Animated.Image
              source={Images.textLogo}
              style={[
                Styles.Width175,
                Styles.Height33,
                Styles.marginLeft8,
                {
                  opacity: titleOpacity,
                  transform: [{ translateX: titleAnimation }, { translateY: titleAnimationY }],
                },
              ]}
              resizeMode="contain"
            />
          </Animated.View>
        </LinearGradient>
      )}
    </View>
  );
};

export default SplashScreen;
