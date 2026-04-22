import { Stack } from "expo-router";
import { COLORS } from "./styles";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: COLORS.bg },
        animation: "slide_from_right",
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="home" />
      <Stack.Screen name="login" />
      <Stack.Screen name="Personal info" />
      <Stack.Screen name="student-list" />
      <Stack.Screen name="student-detail" />
      <Stack.Screen name="analyze" />
      <Stack.Screen name="result" />
      <Stack.Screen name="history" />
      <Stack.Screen name="knowledge" />
    </Stack>
  );
}
