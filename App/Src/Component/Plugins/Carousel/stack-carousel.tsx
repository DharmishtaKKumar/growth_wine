import * as React from 'react';
import { View } from 'react-native';
import type { ICarouselInstance } from 'react-native-reanimated-carousel';
import Carousel from 'react-native-reanimated-carousel';
import { scaleWidth } from '../../../../Helper/responsive';

const defaultDataWith6Colors = ['#B0604D', '#899F9C', '#B3C680', '#5C6265', '#F5D399', '#F1F1F1'];

interface CarouselComponentProps {
  children: React.ReactNode;
}

const StackCarousel: React.FC<CarouselComponentProps> = (props) => {
  const ref = React.useRef<ICarouselInstance>(null);

  return (
    <View id="carousel-component" dataSet={{ kind: 'basic-layouts', name: 'stack' }}>
      <Carousel
        ref={ref}
        autoPlayInterval={2000}
        data={defaultDataWith6Colors}
        height={scaleWidth(230)}
        loop={true}
        pagingEnabled={true}
        snapEnabled={true}
        width={scaleWidth(328)}
        style={{
          // alignItems: "center",
          // justifyContent: "center",
          width: '100%',
          height: scaleWidth(230),
        }}
        mode={'horizontal-stack'}
        modeConfig={{
          snapDirection: 'left',
          stackInterval: 18,
        }}
        customConfig={() => ({ type: 'positive', viewCount: 6 })}
        renderItem={() => (
          <View
            style={{
              justifyContent: 'center',
            }}
          >
            {props.children}
          </View>
        )}
      />
    </View>
  );
};

export default StackCarousel;
