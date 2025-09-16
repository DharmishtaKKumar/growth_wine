import * as React from 'react';
import { Dimensions, View } from 'react-native';
import { useSharedValue } from 'react-native-reanimated';
import Carousel, { ICarouselInstance, Pagination } from 'react-native-reanimated-carousel';
import { Styles } from '../../../../Theme';

const width = Dimensions.get('window').width;

interface CarouselComponentProps {
  children: React.ReactNode;
  pageCount: number;
}

const CarouselComponent: React.FC<CarouselComponentProps> = (props) => {
  const ref = React.useRef<ICarouselInstance>(null);
  const progress = useSharedValue<number>(0);

  const childrenArray = React.Children.toArray(props.children);
  // const data = [...new Array(props.pageCount ?? childrenArray.length ?? 1).keys()];
  const data = [...new Array(props.pageCount ?? 1).keys()];

  const onPressPagination = (index: number) => {
    ref.current?.scrollTo({
      /**
       * Calculate the difference between the current index and the target index
       * to ensure that the carousel scrolls to the nearest index
       */
      count: index - progress.value,
      animated: true,
    });
  };

  return (
    <View style={[Styles.flexOne]}>
      <Carousel
        ref={ref}
        width={width}
        data={data}
        onProgressChange={progress}
        renderItem={({ index }) => (
          <View style={[Styles.justifyCenter]}>{childrenArray[index]}</View>
        )}
        enabled={data.length > 1}
        {...props}
      />
      {data.length > 1 && (
        <Pagination.Basic
          progress={progress}
          data={data}
          dotStyle={{
            width: 6,
            height: 6,
            borderRadius: 4,
            backgroundColor: '#E4E4E3',
          }}
          activeDotStyle={{
            width: 20,
            height: 6,
            borderRadius: 4,
            backgroundColor: '#1D1D1B', // or any color for active dot
          }}
          containerStyle={{ gap: 8, marginTop: 10 }}
          onPress={onPressPagination}
        />
      )}
    </View>
  );
};

export default CarouselComponent;
