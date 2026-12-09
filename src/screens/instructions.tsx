import { Button, Screen, Space, Stack, Text } from "../ui";

export function InstructionsScreen({ onContinue }: { onContinue: () => void }) {
  return (
    <Screen>
      <Text size="4xl" weight="bold" color="accent">
        How to play
      </Text>
      <Space vertical={24} />
      <Stack gap={16}>
        <Text size="md">
          Each question has four events. Select the event that occurred first. Select the next two events in sequence.
          The game puts the remaining event in the last position.
        </Text>
        <Text size="md">
          Make sure that the sequence of the four events is correct. Select Submit. If there is no more time, the game
          uses the sequence on the screen.
        </Text>
        <Text size="md">
          If you give a correct answer in less time, you get more points. One incorrect answer stops the game.
        </Text>
        <Text size="md">
          Give three correct answers to go to the next level. At each new level, you have less time for each question.
        </Text>
      </Stack>
      <Stack flex={1} />
      <Button label="Got it" onPress={onContinue} />
    </Screen>
  );
}
