/* File : import-card.tsx
 * Description : import card component for home
 * Author URI : https://evoqins.com
 * Integrations : NA
 * Version : v1.1
 */

import React, { memo } from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { Styles } from '../../../Theme';
import LinearGradient from 'react-native-linear-gradient';
import FastImage from 'react-native-fast-image';
import Images from '../../../Assets/Images';

// props
type ImportCardProps = {
  isKycUser: boolean;
  onPress?: () => void;
};

const ImportCard: React.FC<ImportCardProps> = ({ isKycUser, onPress }) => {
  // Function - handle on press
  const _handleOnPress = () => {
    onPress?.();
  };

  return (
    <View
      style={[
        Styles.marginHorizontal16,
        Styles.borderRadius16,
        Styles.marginBottom20,
        Styles.marginTop20,
        { backgroundColor: '#1B1B1B' },
      ]}
    >
      <LinearGradient
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 0.35 }}
        colors={['#1B1B1B', '#20201f']}
        style={[Styles.borderRadius16]}
      >
        <View style={[Styles.paddingHorizontal16, Styles.center, Styles.marginTop16]}>
          {isKycUser ? (
            <KycUserContent onPress={_handleOnPress} />
          ) : (
            <NonKycUserContent onPress={_handleOnPress} />
          )}
        </View>
        {isKycUser && (
          <View style={[Styles.center]}>
            <FastImage
              source={Images.rupee_gif}
              style={[Styles.Width360, Styles.Height168]}
              resizeMode={FastImage.resizeMode.contain}
            />
          </View>
        )}
      </LinearGradient>
    </View>
  );
};

// Memo- JSX for KYC users
const KycUserContent = memo(({ onPress }: { onPress: () => void }) => (
  <>
    <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight20, Styles.colorWhite]}>
      Let Experts Decode Your Portfolio
    </Text>
    <Text
      style={[
        Styles.poppinsRegular,
        Styles.fontSize12,
        Styles.lineHeight16,
        Styles.colorWhite,
        Styles.marginVertical6,
        Styles.textAlignCenter,
      ]}
    >
      Import your external investments for an expert review & smarter alignment.
    </Text>
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={[
        Styles.center,
        Styles.borderRadius36,
        Styles.backgroundPrimaryColor,
        Styles.Height32,
        Styles.paddingHorizontal12,
        Styles.paddingVertical4,
        Styles.marginTop8,
      ]}
    >
      <Text
        style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight24, Styles.colorWhite]}
      >
        Import now
      </Text>
    </TouchableOpacity>
  </>
));

// Memo - JSX non-KYC users
const NonKycUserContent = memo(({ onPress }: { onPress: () => void }) => (
  <>
    <Image
      source={Images.verification}
      style={[Styles.Width120, Styles.Height116, Styles.marginTop8]}
    />
    <Text
      style={[
        Styles.poppinsMedium,
        Styles.fontSize14,
        Styles.lineHeight20,
        Styles.colorWhite,
        Styles.marginTop16,
      ]}
    >
      Are you investment ready?
    </Text>
    <Text
      style={[
        Styles.poppinsRegular,
        Styles.fontSize12,
        Styles.lineHeight16,
        Styles.colorWhite,
        Styles.marginVertical6,
        Styles.textAlignCenter,
      ]}
    >
      Know your KYC status in 10 seconds
    </Text>
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={[
        Styles.center,
        Styles.borderRadius36,
        Styles.backgroundPrimaryColor,
        Styles.Height32,
        Styles.paddingHorizontal12,
        Styles.paddingVertical4,
        Styles.marginTop8,
        Styles.marginBottom24,
      ]}
    >
      <Text
        style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight24, Styles.colorWhite]}
      >
        Check KYC status
      </Text>
    </TouchableOpacity>
  </>
));

// display names for debugging in React DevTools
KycUserContent.displayName = 'KycUserContent';
NonKycUserContent.displayName = 'NonKycUserContent';

export default memo(ImportCard);
