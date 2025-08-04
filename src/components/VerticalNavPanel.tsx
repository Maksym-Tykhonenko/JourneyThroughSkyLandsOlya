import React from 'react';
import {
  View,
  StyleSheet,
  Pressable,
  Image,
  Dimensions,
  Platform,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/RootNavigator';

const { width: D_WIDTH } = Dimensions.get('window');
const guidelineBaseWidth = 350;

const responsiveSize = (size: number) => {
  if (Platform.OS === 'ios') {
    return D_WIDTH <= 375 ? size * 0.8 : size * 1.1;
  } else {
    return (D_WIDTH / guidelineBaseWidth) * size;
  }
};

const navItems: {
  route: 'Home' | 'SavedLocations' | 'Facts' | 'About';
  icon: any;
  key: string;
}[] = [
  { route: 'Home', icon: require('../assets/nav_play.png'), key: 'play' },
  { route: 'SavedLocations', icon: require('../assets/nav_bookmark.png'), key: 'save' },
  { route: 'Facts', icon: require('../assets/nav_info.png'), key: 'info' },
  { route: 'About', icon: require('../assets/nav_guide.png'), key: 'guide' },
];

const PANEL_HEIGHT = responsiveSize(65);
const NAV_BUTTON_SIZE = responsiveSize(40);
const NAV_ICON_SIZE = responsiveSize(22);
const NAV_BUTTON_GAP = responsiveSize(22);

export default function VerticalNavPanel() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute();

  return (
    <View style={styles.panelWrapper}>
      <LinearGradient
        colors={['#FFF0B0', '#AD7942']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.panelGradientBackground}
      >
        <View style={styles.buttonRow}>
          {navItems.map((item) => {
            const isActive = route.name === item.route;
            return (
              <Pressable
                key={item.key}
                onPress={() => {
                  if (!isActive) {
                    navigation.navigate(item.route);
                  }
                }}
                style={[
                  styles.circleButton,
                  isActive ? styles.activeCircle : styles.inactiveCircle,
                ]}
              >
                <Image
                  source={item.icon}
                  style={[
                    styles.icon,
                    isActive ? styles.activeIcon : styles.inactiveIcon,
                  ]}
                  resizeMode="contain"
                />
              </Pressable>
            );
          })}
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  panelWrapper: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: PANEL_HEIGHT,
    zIndex: 999,
  },
  panelGradientBackground: {
    flex: 1,
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: NAV_BUTTON_GAP,
  },
  circleButton: {
    width: NAV_BUTTON_SIZE,
    height: NAV_BUTTON_SIZE,
    borderRadius: NAV_BUTTON_SIZE / 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  inactiveCircle: {
    backgroundColor: 'black',
  },
  activeCircle: {
    backgroundColor: 'white',
  },
  icon: {
    width: NAV_ICON_SIZE,
    height: NAV_ICON_SIZE,
  },
  inactiveIcon: {
    tintColor: 'white',
  },
  activeIcon: {
    tintColor: 'black',
  },
});
