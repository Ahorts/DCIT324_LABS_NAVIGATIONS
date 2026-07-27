import { View, Text, Button } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";

export default function EventDetailsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    id: string;
    title?: string;
    date?: string;
    description?: string;
  }>();

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text>Event Details Screen</Text>
      <Text>Title: {params.title || `Event #${params.id}`}</Text>
      <Text>Date: {params.date}</Text>
      <Text>Description: {params.description}</Text>
      <Button title="Go Back" onPress={() => router.back()} />
    </View>
  );
}
