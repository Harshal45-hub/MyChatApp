
import React from 'react';
import Svg, {
  Defs,
  LinearGradient,
  Stop,
  Rect,
  Path,
} from 'react-native-svg';

interface LogoProps {
  size?: number;
}

const AppLogo = ({ size = 64 }: LogoProps) => {
  return (
    <Svg width={size} height={size} viewBox="0 0 60 60">
      <Defs>
        <LinearGradient id="leftGradient" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0%" stopColor="#83E7FF" />
          <Stop offset="45%" stopColor="#28B9F5" />
          <Stop offset="100%" stopColor="#3278EE" />
        </LinearGradient>

        <LinearGradient id="rightGradient" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0%" stopColor="#42C8FA" />
          <Stop offset="50%" stopColor="#348EF2" />
          <Stop offset="100%" stopColor="#365CE5" />
        </LinearGradient>
      </Defs>

      {/* White rounded square */}
      <Rect
        x="1"
        y="1"
        width="58"
        height="58"
        rx="15"
        fill="#FFFFFF"
      />

      {/* First blob - upper left */}
      <Path
        d="
          M 10.5 24
          C 10.5 18, 14.5 11.5, 21 10.5
          C 27.5 9.5, 34 12.5, 36.5 18
          C 39.5 24, 37 31, 32 34.5
          C 27 38, 19.5 37.5, 14.5 34
          C 10 31, 8.5 27.5, 10.5 24
          Z
        "
        fill="url(#leftGradient)"
      />

      {/* Second blob - lower right, same size */}
      <Path
        d="
          M 25 31
          C 25 25, 29 18.5, 35.5 17.5
          C 42 16.5, 48.5 19.5, 51 25
          C 54 31, 51.5 38, 46.5 41.5
          C 41.5 45, 34 44.5, 29 41
          C 24.5 38, 23 34.5, 25 31
          Z
        "
        fill="url(#rightGradient)"
      />
    </Svg>
  );
};

export default AppLogo;
