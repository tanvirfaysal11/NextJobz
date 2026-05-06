import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export const SIZES = {
  width,
  height,
};

export const FONT_SIZES = {
  xxs: 8, // extra extra small
  xs: 10, // extra small
  sm: 12, // small
  md: 14, // medium
  semiMd: 16, // semi medium
  lg: 18, // large
  xl: 20, // extra large
  xxl: 24, // 2x extra large
  xxxl: 32, // 3x extra large
};
