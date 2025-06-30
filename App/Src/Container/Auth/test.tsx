import React from 'react';
import { View, Text, Image } from 'react-native';
import Images from '../../../Assets/Images';
import { Styles } from '../../../Theme';

const TestScreen: React.FC = () => {
  return (
    <View style={[Styles.flexOne, Styles.center, { backgroundColor: '#0F0F0F' }]}>
      <View style={[Styles.row, Styles.alignItemsCenter]}>
        <Image
          source={Images.logo}
          style={[Styles.Height29, Styles.Width25, Styles.marginRight4]}
        />
        <Image source={Images.textLogo} style={[Styles.Height12, Styles.Width82]} />
      </View>
      <Text style={{ color: 'white', marginTop: 10 }}>COMMING SOON</Text>
    </View>
  );
};

export default TestScreen;
