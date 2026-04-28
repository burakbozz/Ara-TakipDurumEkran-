import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

function SkeletonBlock({ width, height, borderRadius = 6 }: { width: number | string; height: number; borderRadius?: number }) {
  const opacity = useSharedValue(1);

  useEffect(() => {
    opacity.value = withRepeat(
      withSequence(
        withTiming(0.35, { duration: 750 }),
        withTiming(1, { duration: 750 }),
      ),
      -1,
      false,
    );
  }, [opacity]);

  const style = useAnimatedStyle(() => ({
    opacity: opacity.value,
    width: width as number,
    height,
    borderRadius,
    backgroundColor: '#E2E8F0',
  }));

  return <Animated.View style={style} />;
}

export function SkeletonCard() {
  return (
    <View style={styles.card}>
      <SkeletonBlock width={72} height={72} borderRadius={12} />
      <View style={styles.info}>
        <View style={styles.row}>
          <SkeletonBlock width={140} height={16} />
          <SkeletonBlock width={60} height={20} borderRadius={99} />
        </View>
        <SkeletonBlock width={80} height={13} />
        <View style={styles.row}>
          <SkeletonBlock width={90} height={13} />
          <SkeletonBlock width={100} height={13} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 12,
    gap: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  info: {
    flex: 1,
    gap: 8,
    justifyContent: 'center',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
