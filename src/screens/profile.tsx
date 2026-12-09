import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { getCategories, getUser, type Category, type Session, type User } from "../api";
import { Button, Space, Stack, Text } from "../ui";
import { colors } from "../theme";

function fastestAnswer(seconds: number | null) {
  return seconds == null ? "None yet" : `${seconds}s`;
}

function lastCategoryName(categories: Category[], categoryId: number | null) {
  if (categoryId == null) return "None yet";

  const category = categories.find((item) => item.categoryId === categoryId);
  return category ? category.categoryName : `#${categoryId}`;
}

export function ProfileScreen({
  session,
  onBack,
  onSignOut,
}: {
  session: Session;
  onBack: () => void;
  onSignOut: () => void;
}) {
  const [user, setUser] = useState<User>(session.user);
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    getUser(session)
      .then(setUser)
      .catch(() => {});
    getCategories()
      .then(setCategories)
      .catch(() => {});
  }, [session]);

  const rows: [string, string][] = [
    ["Name", `${user.firstName} ${user.lastName}`.trim()],
    ["Email", user.email],
    ["Best score", String(user.highestScoreOverall)],
    ["Current score", String(user.currentScore)],
    ["Level", String(user.currentDifficultyLevel)],
    ["Correct this level", `${user.levelCorrectCount} of 10`],
    ["Fastest answer", fastestAnswer(user.lowestSuccessTime)],
    ["Last question", user.lastQuestionAttempted == null ? "None yet" : `#${user.lastQuestionAttempted}`],
    ["Last level", user.lastDifficultyLevelAttempted == null ? "None yet" : String(user.lastDifficultyLevelAttempted)],
    ["Last category", lastCategoryName(categories, user.lastCategoryAttempted)],
  ];

  return (
    <View style={styles.page}>
      <View style={styles.frame}>
        <View style={styles.header}>
          <Button variant="link" label="Back to topics" onPress={onBack} />
          <Space vertical={24} />
          <Text size="3xl" weight="bold">
            Profile
          </Text>
        </View>
        <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
          <View style={styles.list}>
            {rows.map(([key, value]) => (
              <View key={key} style={styles.row}>
                <Space vertical={24} />
                <Stack direction="row" justify="space-between" align="center" gap={16}>
                  <Text size="md" color="textMuted">
                    {key}
                  </Text>
                  <Text size="md" weight="bold" style={styles.value} numberOfLines={1}>
                    {value}
                  </Text>
                </Stack>
                <Space vertical={24} />
              </View>
            ))}
          </View>
        </ScrollView>
        <View style={styles.footer}>
          <Button variant="secondary" label="Sign out" onPress={onSignOut} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: colors.background,
  },
  frame: {
    flex: 1,
    width: "100%",
    maxWidth: 420,
    alignSelf: "center",
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
  },
  header: {
    paddingTop: 20,
    paddingBottom: 12,
  },
  scroll: { flex: 1 },
  content: { paddingBottom: 16 },
  footer: {
    paddingTop: 12,
    paddingBottom: 24,
    borderTopWidth: 1,
    borderColor: colors.border,
  },
  list: { borderTopWidth: 1, borderColor: colors.border },
  row: {
    borderBottomWidth: 1,
    borderColor: colors.border,
  },
  value: { flexShrink: 1, textAlign: "right" },
});
