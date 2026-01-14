import {View} from 'react-native';
import styles from '../styles';
import {LineChart} from 'react-native-gifted-charts';
import COLOR from '../../../config/colors';
const Chart = (props: any) => {
  return !props?.isLoading && props?.chartData?.length ? (
    <View style={styles.Box1}>
      <LineChart
        curved
        areaChart
        isAnimated
        spacing={50}
        thickness={2}
        textShiftY={-8}
        textColor="#000"
        endOpacity={0.1}
        textFontSize={10}
        startOpacity={0.5}
        yAxisThickness={0}
        xAxisThickness={0}
        data={props?.chartData}
        animationDuration={1800}
        hideRules={props?.chartData}
        initialSpacing={!props?.chartData?.length ? 5 : 20}
        color1="rgb(119,198,127)"
        dataPointsColor="#1aa11f"
        xAxisTextNumberOfLines={2}
        xAxisIndicesColor={COLOR.grey5}
        endFillColor={'rgb(84, 234, 89)'}
        yAxisTextStyle={props?.textStyle}
        startFillColor={'rgb(92, 234, 84)'}
        maxValue={props?.top ? Number(props?.top) + 5 : 25}
      />
    </View>
  ) : null;
};
export default Chart;
