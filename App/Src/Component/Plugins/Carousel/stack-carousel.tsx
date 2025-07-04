import * as React from 'react';
import { View } from 'react-native';
import type { ICarouselInstance } from 'react-native-reanimated-carousel';
import Carousel from 'react-native-reanimated-carousel';
import { scaleWidth } from '../../../../Helper/responsive';

interface StackCarouselProps {
  data: [];
  renderItem: ({ item, index }: { item: any; index: number }) => React.ReactNode;
}

const StackCarousel: React.FC<StackCarouselProps> = ({ data, renderItem }) => {
  const ref = React.useRef<ICarouselInstance>(null);

  return (
    <Carousel
      ref={ref}
      data={data}
      height={scaleWidth(230)}
      loop={true}
      pagingEnabled={true}
      snapEnabled={true}
      width={scaleWidth(328)}
      autoPlayInterval={2000}
      style={{
        // alignItems: "center",
        // justifyContent: "center",
        width: '100%',
        height: scaleWidth(230),
      }}
      mode="horizontal-stack"
      modeConfig={{
        snapDirection: 'left',
        stackInterval: 18,
      }}
      customConfig={() => ({ type: 'positive', viewCount: 4 })}
      renderItem={({ item, index }) => (
        <View style={{ width: scaleWidth(328) }}>{renderItem({ item, index })}</View>
      )}
    />
  );
};

export default StackCarousel;
