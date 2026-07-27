import { View, Text, TouchableOpacity, FlatList } from 'react-native';
import { useRouter } from 'expo-router';

export interface CampusEvent {
  id: string;
  title: string;
  date: string;
  description: string;
}

export const dummyEvents: CampusEvent[] = [
  { id: '1', title: 'UG Hackathon 2026 Announcement', date: '2026-06-01', description: 'Build innovative solutions for campus challenges.' },
  { id: '2', title: 'Tech Talk: AI & Future of Software Engineering', date: '2026-06-05', description: 'Talk on AI tools at Cedi Conference Centre.' },
  { id: '3', title: 'Inter-Hall Football Tournament Finals', date: '2026-06-10', description: 'Commonwealth Hall vs Volta Hall at Main Stadium.' },
  { id: '4', title: 'UG CS Department Code Workshop', date: '2026-06-12', description: 'React Native & Expo Router session for level 300 students.' },
  { id: '5', title: 'Annual Campus Cultural Night', date: '2026-06-15', description: 'Music, dance, and food performances.' },
];

export default function FeedScreen() {
  const router = useRouter();

  const handlePress = (event: CampusEvent) => {
    router.push({
      pathname: '/(drawer)/(tabs)/home/[id]',
      params: {
        id: event.id,
        title: event.title,
        date: event.date,
        description: event.description,
      },
    });
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{fontWeight: 800}}>Feed Screen</Text>
      {/* Auto Suggest for the win */}
      <FlatList
        data={dummyEvents}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={{ marginVertical: 10 }}
            onPress={() => handlePress(item)}
          >
            <Text>{item.title}</Text>
            <Text>{item.date}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
