export type QuestionType = "order" | "select";

export interface User {
  userId: number;
  email: string;
  firstName: string;
  lastName: string;
  highestScoreOverall: number;
  currentDifficultyLevel: number;
  lowestSuccessTime: number | null;
  lastQuestionAttempted: number | null;
  lastDifficultyLevelAttempted: number | null;
  lastCategoryAttempted: number | null;
  currentScore: number;
  levelCorrectCount: number;
  createdAt: string;
}

export interface Session {
  token: string;
  user: User;
}

export interface Category {
  categoryId: number;
  categoryName: string;
  maxDifficultyLevel: number;
  highestScore: number;
  highestScoreUserId: number | null;
}

export interface Question {
  articleId: number;
  categoryId: number;
  categoryName: string;
  difficultyLevel: number;
  questionType: QuestionType;
  headline: string;
  options: string[];
}

export interface SubmitResult {
  correctAnswer: boolean;
  difficultyLevelCleared: boolean;
  category: Pick<Category, "categoryId" | "categoryName">;
  highestScoreInCategory: number;
  highestScoreInCategoryUserId: number | null;
  highestScoreOfCurrUser: number;
  gameFinished: boolean;
  pointsEarned: number;
  currentScore: number;
  currentDifficultyLevel: number;
  correctOptions: string[];
}

const isLocal = false;

export const API_BASE = isLocal
  ? "http://localhost:3000"
  : "https://demo-team-2.lift-portal.09566.aws-int.thomsonreuters.com/";

export function errorMessage(err: unknown) {
  if (err instanceof TypeError) return `Can't reach the game server at ${API_BASE}. Is it running?`;

  return err instanceof Error ? err.message : "That didn't work.";
}

export interface Credentials {
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
}

export async function login(credentials: Credentials) {
  const res = await fetch(`${API_BASE}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });
  const data = await res.json().catch(() => ({}));

  if (!res.ok) throw new Error(data?.error || `Server error ${res.status}.`);

  return data as Session;
}

export async function register(credentials: Credentials) {
  const res = await fetch(`${API_BASE}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });
  const data = await res.json().catch(() => ({}));

  if (!res.ok) throw new Error(data?.error || `Server error ${res.status}.`);

  return data as Session;
}

export async function getCategories() {
  const res = await fetch(`${API_BASE}/api/categories`);
  const data = await res.json().catch(() => ({}));

  if (!res.ok) throw new Error(data?.error || `Server error ${res.status}.`);

  return data as Category[];
}

export async function getUser(session: Session) {
  const res = await fetch(`${API_BASE}/api/users/${session.user.userId}`, {
    headers: { Authorization: `Bearer ${session.token}` },
  });
  const data = await res.json().catch(() => ({}));

  if (!res.ok) throw new Error(data?.error || `Server error ${res.status}.`);

  return data as User;
}

export async function getQuestion(session: Session, categoryId: number) {
  const res = await fetch(`${API_BASE}/api/questions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${session.token}`,
    },
    body: JSON.stringify({ categoryChosen: categoryId, userId: session.user.userId }),
  });
  const data = await res.json().catch(() => ({}));

  if (!res.ok) throw new Error(data?.error || `Server error ${res.status}.`);

  return data as Question;
}

export async function submitAnswer(session: Session, articleId: number, selectedOptions: string[], timeSpent: number) {
  const res = await fetch(`${API_BASE}/api/game/submit`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${session.token}`,
    },
    body: JSON.stringify({
      userDetails: { userId: session.user.userId },
      timeSpent,
      currentArticleId: articleId,
      selectedOptions,
    }),
  });
  const data = await res.json().catch(() => ({}));

  if (!res.ok) throw new Error(data?.error || `Server error ${res.status}.`);

  return data as SubmitResult;
}
