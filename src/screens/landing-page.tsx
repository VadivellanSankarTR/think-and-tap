import { useState } from "react";
import { errorMessage, login, register, type Session } from "../api";
import { Button, Screen, Space, Stack, Text, TextField } from "../ui";
import { colors } from "../theme";

type Mode = "login" | "register";

export function LandingPage({ onSignedIn }: { onSignedIn: (session: Session) => void }) {
  const [mode, setMode] = useState<Mode>("login");
  const [form, setForm] = useState({ email: "", password: "", firstName: "", lastName: "" });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const isRegister = mode === "register";

  const setField = (key: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const toggleMode = () => {
    setMode(isRegister ? "login" : "register");
    setError("");
  };

  const handleSubmit = async () => {
    if (!form.email.trim() || !form.password) {
      setError("Enter an email and password.");
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      setError("That email doesn't look right.");
      return;
    }

    if (form.password.length < 8) {
      setError("Your password needs at least 8 characters.");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const session = isRegister ? await register(form) : await login({ email: form.email, password: form.password });
      onSignedIn(session);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Screen>
      <Text size="4xl" weight="bold" color={"accent"}>
        Think and Tap
      </Text>
      <Space vertical={24} />
      <Stack gap={12}>
        {isRegister && (
          <>
            <TextField
              label="First name"
              value={form.firstName}
              onChangeText={(value) => setField("firstName", value)}
            />
            <TextField label="Last name" value={form.lastName} onChangeText={(value) => setField("lastName", value)} />
          </>
        )}
        <TextField
          label="Email"
          value={form.email}
          onChangeText={(value) => setField("email", value)}
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
        />
        <TextField
          label="Password"
          hint="At least 8 characters"
          value={form.password}
          onChangeText={(value) => setField("password", value)}
          secureTextEntry
          onSubmitEditing={handleSubmit}
        />
        {error ? (
          <Text size="md" color="danger">
            {error}
          </Text>
        ) : null}
      </Stack>
      <Space vertical={36} />
      <Stack gap={18}>
        <Button label={isRegister ? "Create account" : "Sign in"} onPress={handleSubmit} disabled={isLoading} />
        <Stack justify="center" direction="row">
          <Button
            variant="link"
            label={isRegister ? "I already have an account" : "New here? Create an account"}
            onPress={toggleMode}
          />
        </Stack>
      </Stack>
    </Screen>
  );
}
