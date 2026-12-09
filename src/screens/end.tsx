import { StyleSheet } from "react-native";
import type { SubmitResult } from "../api";
import { Button, Screen, Space, Stack, Text } from "../ui";
import { colors } from "../theme";

export function EndScreen({
  result,
  onAgain,
  onTopics,
}: {
  result: SubmitResult;
  onAgain: () => void;
  onTopics: () => void;
}) {
  const { categoryName } = result.category;
  const won = result.correctAnswer;
  const facts: [string, string][] = [
    ["Your best", String(result.highestScoreOfCurrUser)],
    [`Best in ${categoryName}`, String(result.highestScoreInCategory)],
  ];

  return (
    <Screen>
      <Text size="sm" color="textMuted">
        {categoryName}
      </Text>
      <Space vertical={24} />
      <Text size="3xl" weight="bold">
        {won ? "You cleared every level" : "Game over"}
      </Text>
      <Space vertical={24} />
      <Text size="5xl" weight="bold">
        {result.currentScore}
      </Text>
      <Space vertical={24} />
      <Stack style={styles.list}>
        {facts.map(([label, value]) => (
          <Stack key={label} style={styles.factRow}>
            <Space vertical={24} />
            <Stack direction="row" justify="space-between">
              <Text size="md" color="textMuted">
                {label}
              </Text>
              <Text size="md" weight="bold">
                {value}
              </Text>
            </Stack>
            <Space vertical={24} />
          </Stack>
        ))}
      </Stack>
      <Space vertical={24} />
      <Text size="sm" color="textMuted">
        {won ? "That was the whole set." : "The next game starts again at level 1."}
      </Text>
      <Stack flex={1} />
      <Stack gap={12}>
        <Button label={`Play ${categoryName} again`} onPress={onAgain} />
        <Button variant="secondary" label="Pick another topic" onPress={onTopics} />
      </Stack>
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: { borderTopWidth: 1, borderColor: colors.border },

  factRow: {
    borderBottomWidth: 1,
    borderColor: colors.border,
  },
});
