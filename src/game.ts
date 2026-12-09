import type { Question } from "./api";

export const FEEDBACK_MS = 2000;

const firstLevelSeconds = 12;
const lastLevelSeconds = 7;
const lastLevel = 10;

function answerSeconds(level: number) {
  const current = Math.min(Math.max(level, 1), lastLevel);
  const step = (firstLevelSeconds - lastLevelSeconds) / (lastLevel - 1);

  return Math.round((firstLevelSeconds - (current - 1) * step) * 10) / 10;
}

export function timerSeconds(question: Question) {
  const text = [question.headline, ...question.options].join(" ");
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const readingSeconds = Math.ceil(words / 3);

  return Math.round((readingSeconds + answerSeconds(question.difficultyLevel)) * 10) / 10;
}

export function nextPicks(question: Question, picked: string[], tapped: string) {
  if (picked.includes(tapped)) {
    return picked.filter((option) => option !== tapped);
  }

  const next = [...picked, tapped];
  if (next.length !== question.options.length - 1) {
    return next;
  }

  // only one option is left, so fill it in
  const missing = question.options.find((option) => !next.includes(option));

  return missing ? [...next, missing] : next;
}

export function isAnswerComplete(question: Question, picked: string[]) {
  return picked.length === question.options.length;
}

export function timeoutAnswer(question: Question, picked: string[]) {
  return [...picked, ...question.options.filter((option) => !picked.includes(option))];
}
