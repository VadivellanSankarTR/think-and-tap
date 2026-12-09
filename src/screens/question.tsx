import { useCallback, useEffect, useRef, useState } from "react";
import { StyleSheet } from "react-native";
import { errorMessage, getQuestion, submitAnswer } from "../api";
import type { Category, Question, Session, SubmitResult } from "../api";
import { FEEDBACK_MS, isAnswerComplete, nextPicks, timeoutAnswer, timerSeconds } from "../game";
import { Button, OrderOptions, Screen, Space, Stack, Text, TimerBar } from "../ui";

function feedbackText(result: SubmitResult, timedOut: boolean) {
  if (result.correctAnswer) {
    const levelUp = result.difficultyLevelCleared && !result.gameFinished;
    return levelUp ? `Nice, +${result.pointsEarned}. That's the level done.` : `Nice, +${result.pointsEarned} points.`;
  }

  const lead = timedOut ? "Time's up." : "Not quite.";
  return `${lead} The right order was \n ${result.correctOptions.join(" → ")}.`;
}

export function QuestionScreen({
  session,
  category,
  score,
  onAnswered,
  onQuit,
}: {
  session: Session;
  category: Category;
  score: number;
  onAnswered: (result: SubmitResult) => void;
  onQuit: () => void;
}) {
  const [question, setQuestion] = useState<Question | null>(null);
  const [picked, setPicked] = useState<string[]>([]);
  const [result, setResult] = useState<SubmitResult | null>(null);
  const [timedOut, setTimedOut] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const startedAt = useRef(0);
  const answeredAt = useRef(0);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const q = await getQuestion(session, category.categoryId);
        if (cancelled) return;

        setQuestion(q);
        startedAt.current = Date.now();
        answeredAt.current = 0;
      } catch (err) {
        if (!cancelled) setError(errorMessage(err));
      }
    }

    load();

    return () => {
      cancelled = true;
    };
  }, [session, category.categoryId]);

  const send = useCallback(
    async (selectedOptions: string[], wasTimeout: boolean) => {
      if (!question || sending) return;

      setSending(true);
      setPicked(selectedOptions);
      setTimedOut(wasTimeout);

      const answeredAtMs = wasTimeout ? Date.now() : answeredAt.current || Date.now();
      const timeSpent = Math.round((answeredAtMs - startedAt.current) / 100) / 10;

      try {
        const res = await submitAnswer(session, question.articleId, selectedOptions, timeSpent);
        setResult(res);
        if (res.correctAnswer) {
          setTimeout(() => onAnswered(res), FEEDBACK_MS);
        }
      } catch (err) {
        setError(errorMessage(err));
      }
    },
    [question, sending, session, onAnswered],
  );

  const tap = (option: string) => {
    if (!question || sending) return;

    const next = nextPicks(question, picked, option);
    answeredAt.current = isAnswerComplete(question, next) ? Date.now() : 0;
    setPicked(next);
  };

  const onTimeUp = () => {
    if (question) send(timeoutAnswer(question, picked), true);
  };

  const canSubmit = question ? isAnswerComplete(question, picked) : false;

  return (
    <Screen>
      <Stack direction="row" justify="space-between" align="center">
        <Text size="sm" color="textMuted">
          {question ? `${category.categoryName} · Level ${question.difficultyLevel}` : category.categoryName}
        </Text>
        <Text size="xl" weight="bold">
          {score}
        </Text>
      </Stack>

      {error ? (
        <>
          <Space vertical={24} />
          <Text size="sm" color="danger">
            {error}
          </Text>
          <Space vertical={24} />
          <Button variant="secondary" label="Back to topics" onPress={onQuit} />
        </>
      ) : null}

      {!question && !error ? (
        <>
          <Space vertical={24} />
          <Text size="sm" color="textMuted">
            Loading a question.
          </Text>
        </>
      ) : null}

      {question && (
        <>
          <Space vertical={24} />
          <TimerBar key={question.articleId} seconds={timerSeconds(question)} running={!sending} onTimeUp={onTimeUp} />

          <Space vertical={24} />
          <Text size="xl" weight="bold">
            {question.headline}
          </Text>

          <Space vertical={24} />
          <Text size="sm" color="textMuted">
            Tap them oldest to newest. Last one fills itself in. Submit when you're ready.
          </Text>

          <Space vertical={24} />
          <OrderOptions question={question} picked={picked} result={result} onTap={tap} />

          {!result ? (
            <>
              <Space vertical={24} />
              <Button label="Submit" onPress={() => send(picked, false)} disabled={sending || !canSubmit} />
            </>
          ) : (
            <>
              <Space vertical={24} />
              <Text
                size="md"
                color={result?.correctAnswer ? "success" : result ? "danger" : "text"}
                style={styles.feedback}
              >
                {result ? feedbackText(result, timedOut) : ""}
              </Text>
              <Space vertical={24} />
              {!result.correctAnswer && <Button label="Proceed" onPress={() => onAnswered(result)} />}
            </>
          )}
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  feedback: { minHeight: 48 },
});
