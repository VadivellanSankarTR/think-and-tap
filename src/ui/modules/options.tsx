import { Pressable, StyleSheet, View } from "react-native";
import type { Question, SubmitResult } from "../../api";
import { colors } from "../../theme";
import { Space, Stack, Text, type TextColor } from "../atoms";

interface OptionsProps {
  question: Question;
  picked: string[];
  result: SubmitResult | null;
  onTap: (option: string) => void;
}

export function OrderOptions({ question, picked, result, onTap }: OptionsProps) {
  const total = question.options.length;

  return (
    <View style={styles.list}>
      {question.options.map((option) => {
        const position = picked.indexOf(option);
        const autoFilled = position === total - 1;
        const isCorrect = !!result && result.correctOptions[position] === option;

        let numberColor: TextColor = "text";
        if (result) {
          numberColor = isCorrect ? "success" : "danger";
        } else if (autoFilled) {
          numberColor = "textMuted";
        } else if (position === -1) {
          numberColor = "disabled";
        }

        return (
          <Pressable
            key={option}
            disabled={!!result}
            onPress={() => onTap(option)}
            style={({ pressed }) => [styles.eventRow, pressed && !result && { backgroundColor: colors.surface }]}
          >
            <Space vertical={24} />
            <Stack direction="row" align="center" gap={12}>
              <Text size="xl" weight="bold" color={numberColor} style={styles.eventNum}>
                {position === -1 ? "-" : position + 1}
              </Text>
              <Text size="lg" style={styles.eventText}>
                {option}
              </Text>
            </Stack>
            <Space vertical={24} />
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { borderTopWidth: 1, borderColor: colors.border },
  eventRow: {
    minHeight: 60,
    borderBottomWidth: 1,
    borderColor: colors.border,
  },
  eventNum: { width: 32, textAlign: "center" },
  eventText: { flex: 1 },
});
