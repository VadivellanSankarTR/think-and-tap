import { useEffect, useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { errorMessage, getCategories, type Category, type User } from "../api";
import { Button, Screen, Space, Stack, Text } from "../ui";
import { colors } from "../theme";

export function CategoryScreen({
  user,
  onPick,
  onOpenProfile,
}: {
  user: User;
  onPick: (category: Category) => void;
  onOpenProfile: () => void;
}) {
  const [categories, setCategories] = useState<Category[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getCategories()
      .then(setCategories)
      .catch((err) => setError(errorMessage(err)));
  }, []);

  return (
    <Screen>
      <Stack direction="row" justify="space-between" align="center">
        <Text size="sm" color="textMuted">
          Hi {user.firstName} {user.lastName}
        </Text>
        <Button variant="link" label="Profile" onPress={onOpenProfile} />
      </Stack>

      <Space vertical={24} />
      <Text size="4xl" weight="bold" color="accent">
        Pick a category
      </Text>

      <Stack gap={24}>
        {error ? (
          <Text size="sm" color="danger">
            {error}
          </Text>
        ) : null}
        {!categories && !error && (
          <Text size="sm" color="textMuted">
            Loading categories.
          </Text>
        )}
        {categories && (
          <View style={styles.list}>
            {categories.map((category) => (
              <Pressable key={category.categoryId} onPress={() => onPick(category)} style={styles.topicRow}>
                <Space vertical={32} />
                <Stack direction="row" justify="space-between" align="center" gap={16}>
                  <Text size="xl" weight="bold">
                    {category.categoryName} ({category.maxDifficultyLevel} levels)
                  </Text>
                  <Text size="sm" color="textMuted" style={styles.meta}>
                    Your best: {category.highestScore}
                  </Text>
                </Stack>
                <Space vertical={32} />
              </Pressable>
            ))}
          </View>
        )}
      </Stack>

      <Space vertical={24} />
      <Stack direction="row" justify="center" flex={1}>
        <Text size="md" color="textMuted">
          Your best so far: {user.highestScoreOverall ?? 0}
        </Text>
      </Stack>
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: { borderTopWidth: 1, borderColor: colors.border },

  topicRow: {
    borderBottomWidth: 1,
    borderColor: colors.border,
  },

  meta: { textAlign: "right" },
});
