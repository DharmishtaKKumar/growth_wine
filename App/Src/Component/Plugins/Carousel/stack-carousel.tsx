import * as React from 'react';
import { View, StyleProp, ViewStyle } from 'react-native';
import type { ICarouselInstance } from 'react-native-reanimated-carousel';
import Carousel from 'react-native-reanimated-carousel';
import { scaleWidth } from '../../../../Helper/responsive';

interface StackCarouselProps {
  data: any[];
  renderItem: ({ item, index }: { item: any; index: number }) => React.ReactNode;
  itemWidth?: number;
  itemHeight?: number;
  itemContainerStyle?: StyleProp<ViewStyle>;
}

const StackCarousel: React.FC<StackCarouselProps> = ({
  data,
  renderItem,
  itemWidth = scaleWidth(328),
  itemHeight = scaleWidth(230),
  itemContainerStyle,
}) => {
  const ref = React.useRef<ICarouselInstance>(null);
  const itemCount = data.length;

  const getMode = () => {
    if (itemCount < 2) return undefined;
    return 'horizontal-stack';
  };

  // const getModeConfig = () => {
  //   if (itemCount < 2) return undefined;
  //   return { snapDirection: 'left', stackInterval: 18 };
  // };

  const getCustomConfig = () => {
    if (itemCount <= 3) return undefined;
    return () => ({
      type: 'positive' as const,
      viewCount: 2,
    });
  };

  if (itemCount === 1) {
    return (
      <View
        style={[{ width: itemWidth, height: itemHeight, alignSelf: 'center' }, itemContainerStyle]}
      >
        {renderItem({ item: data[0], index: 0 })}
      </View>
    );
  }

  return (
    <Carousel
      ref={ref}
      data={data}
      height={itemHeight}
      loop={itemCount > 1}
      pagingEnabled
      snapEnabled
      width={itemWidth}
      autoPlayInterval={2000}
      style={{ width: '100%', height: itemHeight }}
      mode={getMode()}
      // modeConfig={getModeConfig()}
      customConfig={getCustomConfig()}
      renderItem={({ item, index }) => (
        <View style={[{ width: itemWidth }, itemContainerStyle]}>
          {renderItem({ item, index })}
        </View>
      )}
    />
  );
};

export default StackCarousel;
