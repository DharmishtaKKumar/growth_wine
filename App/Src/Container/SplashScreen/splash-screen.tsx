import React, { useEffect, useRef, useState } from 'react';
import {
	View,
	Animated,
	StyleSheet,
	Easing,
	Text,
	Image
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

// Manual Import
import App from '../../../Navigator/router';
import { scaleWidth } from '../../../Helper/responsive';

const SplashScreen: React.FC = () => {
	const scaleAnim = useRef<Animated.Value>(new Animated.Value(16)).current;
	const moveToLeft = useRef<Animated.Value>(new Animated.Value(50)).current;
	const titleAnim = useRef<Animated.Value>(new Animated.Value(20)).current;
	const titleAnimY = useRef<Animated.Value>(new Animated.Value(-10)).current;
	const titleOpacity = useRef<Animated.Value>(new Animated.Value(0)).current;

	const [loading, setLoading] = useState<boolean>(true);

	useEffect(() => {
		Animated.timing(scaleAnim, {
			toValue: 1,
			duration: 2500,
			easing: Easing.out(Easing.exp),
			useNativeDriver: true,
		}).start();
	}, [scaleAnim]);

	useEffect(() => {
		const timeoutId = setTimeout(() => {
			Animated.parallel([
				Animated.timing(titleOpacity, {
					toValue: 1,
					duration: 100,
					easing: Easing.inOut(Easing.ease),
					useNativeDriver: true,
				}),
				Animated.timing(titleAnim, {
					toValue: 0,
					duration: 100,
					useNativeDriver: true,
				}),
				Animated.timing(titleAnimY, {
					toValue: 0,
					duration: 100,
					easing: Easing.inOut(Easing.ease),
					useNativeDriver: true,
				}),
			]).start(() => {
				Animated.timing(moveToLeft, {
					toValue: -5,
					duration: 1300,
					easing: Easing.out(Easing.poly(3)),
					useNativeDriver: true,
				}).start();
			});
		}, 1000);

		return () => clearTimeout(timeoutId);
	}, [titleOpacity, titleAnim, titleAnimY, moveToLeft]);

	useEffect(() => {
		const loader = setTimeout(() => {
			setLoading(false);
		}, 5000);

		return () => clearTimeout(loader);
	}, []);

	if (!loading) {
		return <App />;
	}

	return (
		<LinearGradient
			colors={['#0F0F0F', '#41237A']}
			start={{ x: 0.5, y: 0 }}
			end={{ x: 0.5, y: 1 }}
			style={styles.container}>
			<View style={styles.center}>
				<Animated.View
					style={[
						styles.logoWrapper,
						{
							transform: [{ translateX: moveToLeft }],
						},
					]}>
					<Animated.Image
						source={require('../../../Assets/Images/growthvine_logo.png')}
						style={[
							styles.logo,
							{
								transform: [
									{ scale: scaleAnim },
									{ translateX: scaleAnim },
								],
							},
						]}
						resizeMode='contain'
					/>
					<Animated.Image
						source={require('../../../Assets/Images/growthvine.png')}
						resizeMode='contain'
						style={[
							styles.logoText,
							{
								opacity: titleOpacity,
								transform: [{ translateX: titleAnim }, { translateY: titleAnimY }],
							},
						]}
					/>
				</Animated.View>
			</View>
		</LinearGradient>
	);
};
export default SplashScreen;

const styles = StyleSheet.create({
	container: {
		flex: 1,
		justifyContent: 'center',
		alignItems: 'center',
	},
	logo: {
		width: scaleWidth(55),
		height: scaleWidth(55),
	},
	logoText: {
		width: scaleWidth(175),
		height: scaleWidth(33),
		marginLeft: scaleWidth(20),
	},
	center: {
		justifyContent: 'center',
		alignItems: 'center',
	},
    logoWrapper: {
        justifyContent: 'center',
		alignItems: 'center',
        flexDirection: 'row'
    }
});
