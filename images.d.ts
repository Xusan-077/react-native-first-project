declare module "*.png" {
  const content: any;
  export default content;
}

declare module "*.svg" {
  import React from 'react';
  import { SvgProps } from 'react-native-svg';
  const content: any;
  export default content;
}