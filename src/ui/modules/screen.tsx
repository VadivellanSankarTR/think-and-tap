import type { ReactNode } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { colors } from "../../theme";

export function Screen({ children }: { children: ReactNode }) {
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={styles.scroll}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.screen}>{children}</View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flexGrow: 1, alignItems: "center" },
  screen: {
    width: "100%",
    maxWidth: 420,
    flexGrow: 1,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 16,
    paddingVertical: 24,
    borderRadius:8
  },
});
