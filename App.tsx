import { useEffect, useState } from "react";
import { StatusBar } from "expo-status-bar";
import { useFonts } from "expo-font";
import { View } from "react-native";
import type { Category, Session, SubmitResult } from "./src/api";
import { CategoryScreen, EndScreen, InstructionsScreen, LandingPage, QuestionScreen } from "./src/screens";
import { ProfileScreen } from "./src/screens/profile";
import { colors } from "./src/theme";
import { sessionHelper } from "./src/utils/session.web";

type Page = "instructions" | "category" | "question" | "end" | "profile";

export default function App() {
  const [fontsLoaded, fontError] = useFonts({
    "Knowledge-Regular": require("./assets/fonts/Knowledge-Regular.otf"),
    "Knowledge-Bold": require("./assets/fonts/Knowledge-Bold.otf"),
  });

  const [session, setSession] = useState<Session | null>(() => sessionHelper.getUserSession());
  const [page, setPage] = useState<Page>("category");
  const [category, setCategory] = useState<Category | null>(null);
  const [score, setScore] = useState(0);
  const [round, setRound] = useState(0);
  const [finalResult, setFinalResult] = useState<SubmitResult | null>(null);

  const handleSignedIn = (next: Session) => {
    setSession(next);
    setPage("instructions");
  };

  useEffect(() => {
    if (session) {
      sessionHelper.setUserSession(session);
    } else {
      sessionHelper.clearUserSession();
    }
  }, [session]);

  const startGame = (picked: Category) => {
    setCategory(picked);
    setScore(0);
    setFinalResult(null);
    setRound((r) => r + 1);
    setPage("question");
  };

  const handleAnswer = (result: SubmitResult) => {
    setScore(result.currentScore);

    setSession((current) => {
      if (!current) return current;

      return {
        ...current,
        user: { ...current.user, highestScoreOverall: result.highestScoreOfCurrUser },
      };
    });

    if (result.gameFinished) {
      setFinalResult(result);
      setPage("end");
    } else {
      setRound((r) => r + 1);
    }
  };

  const backToTopics = () => {
    setFinalResult(null);
    setCategory(null);
    setPage("category");
  };

  const signOut = () => {
    setSession(null);
    setPage("category");
  };

  if (!fontsLoaded && !fontError) return null;

  const renderScreen = () => {
    if (!session) return <LandingPage onSignedIn={handleSignedIn} />;

    switch (page) {
      case "instructions":
        return <InstructionsScreen onContinue={() => setPage("category")} />;

      case "profile":
        return <ProfileScreen session={session} onBack={() => setPage("category")} onSignOut={signOut} />;

      case "question":
        return category ? (
          <QuestionScreen
            key={round}
            session={session}
            category={category}
            score={score}
            onAnswered={handleAnswer}
            onQuit={backToTopics}
          />
        ) : null;

      case "end":
        return finalResult && category ? (
          <EndScreen result={finalResult} onAgain={() => startGame(category)} onTopics={backToTopics} />
        ) : null;

      default:
        return <CategoryScreen user={session.user} onPick={startGame} onOpenProfile={() => setPage("profile")} />;
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <StatusBar style="dark" />
      {renderScreen()}
    </View>
  );
}
