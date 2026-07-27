import { Stack } from "expo-router";

export default function HomeStackLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{ title: "Campus Feed", headerShown: false }}
      />
      <Stack.Screen
        name="[id]"
        options={{ title: "Event Details", headerShown: true }}
      />
    </Stack>
  );
}
