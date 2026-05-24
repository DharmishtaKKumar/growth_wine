import * as React from 'react';
import { Dimensions, View } from 'react-native';
import Carousel, { ICarouselInstance } from 'react-native-reanimated-carousel';
import { Styles } from '../../../../Theme';

// const data = [...new Array(3).keys()];
const width = Dimensions.get('window').width;

interface CarouselComponentProps {
  data: any[];
  renderItem: ({ item, index }: any) => React.ReactNode;
  height?: number;
}

const CarouselComponent: React.FC<CarouselComponentProps> = (props) => {
  const ref = React.useRef<ICarouselInstance>(null);

  // use state variable
  const [currentIndex, setCurrentIndex] = React.useState<number>(0);

  return (
    <View style={[Styles.flexOne]}>
      <Carousel
        ref={ref}
        width={width}
        loop={false}
        overscrollEnabled={false}
        enabled={props.data?.length > 1}
        data={props?.data}
        onProgressChange={(_, absoluteProgress) => {
          setCurrentIndex(Math.round(absoluteProgress));
        }}
        renderItem={() => <View style={[Styles.justifyCenter]}>{props?.children}</View>}
        {...props}
      />
      {props?.data?.length > 1 && (
        <View style={[Styles.row, Styles.justifyCenter, Styles.marginTop16]}>
          {props?.data.map((item, index) => {
            const isActive = index === currentIndex;
            return (
              <View
                key={index}
                style={[
                  Styles.Height4,
                  Styles.borderRadius16,
                  Styles.marginRight4,
                  isActive
                    ? [Styles.Width12, Styles.backgroundColorBlack]
                    : [Styles.Width4, Styles.backgroundColorSmokeWhite],
                ]}
              />
            );
          })}
        </View>
      )}
    </View>
  );
};

export default CarouselComponent;
