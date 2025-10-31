import { View, Text, Image } from 'react-native';
import React from 'react';
import { Styles } from '../../../Theme';
import Images from '../../../Assets/Images';

// props
type EmptyListProps = {
  title: string;
};

const EmptyList: React.FC<EmptyListProps> = (props: EmptyListProps) => {
  return (
    <View style={[{ height: '90%' }, Styles.center]}>
      <View style={[Styles.center]}>
        <Image
          source={Images.lens}
          style={[Styles.resizeModeContain, Styles.Height144, Styles.Width226]}
        />
        <Text
          style={[
            Styles.poppinsMedium,
            Styles.fontSize16,
            Styles.lineHeight24,
            Styles.colorBlack,
            Styles.marginTop16,
            Styles.textAlignCenter,
          ]}
        >
          {props.title}
        </Text>
      </View>
    </View>
  );
};

export default EmptyList;
