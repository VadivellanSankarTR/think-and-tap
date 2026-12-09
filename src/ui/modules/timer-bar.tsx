import { useEffect, useRef, useState } from "react";
import { Animated, StyleSheet, View } from "react-native";
import { colors } from "../../theme";
import { Stack, Text } from "../atoms";

export function TimerBar({ seconds, running, onTimeUp }: { seconds: number; running: boolean; onTimeUp: () => void }) {
  const progress = useRef(new Animated.Value(1)).current;
  const fired = useRef(false);
  const timeUp = useRef(onTimeUp);
  const [remaining, setRemaining] = useState(seconds);
  timeUp.current = onTimeUp;

  useEffect(() => {
    if (!running) return;
    progress.setValue(1);
    setRemaining(seconds);
    fired.current = false;
    const startedAt = Date.now();
    const tick = setInterval(() => {
      const left = Math.max(0, Math.ceil(seconds - (Date.now() - startedAt) / 1000));
      setRemaining((prev) => (prev === left ? prev : left));
    }, 250);
    const anim = Animated.timing(progress, { toValue: 0, duration: seconds * 1000, useNativeDriver: false });
    anim.start(({ finished }) => {
      if (finished && !fired.current) {
        fired.current = true;
        timeUp.current();
      }
    });
    return () => {
      clearInterval(tick);
      anim.stop();
    };
  }, [running, seconds, progress]);

  const width = progress.interpolate({ inputRange: [0, 1], outputRange: ["0%", "100%"] });
  return (
    <View style={styles.row}>
      <View style={styles.timerTrack}>
        <Animated.View style={{ height: 4, width, backgroundColor: colors.accent, borderRadius: 4 }} />
      </View>

      <Text size="sm" color="textMuted">
        {remaining}s
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 8 },
  timerTrack: { flex: 1, height: 4, backgroundColor: colors.border, overflow: "hidden", borderRadius: 4 },
});
