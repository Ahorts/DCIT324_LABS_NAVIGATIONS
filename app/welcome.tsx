import { View, Text, Button } from 'react-native';
import { useRouter } from 'expo-router';

export default function WelcomeScreen() {
  const router = useRouter();

  // I guess this is my main
  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text>Campus Connect</Text>
      <Button title="Get Started" onPress={() => router.push('/(drawer)/(tabs)/home')} />
    </View>
  );
}
