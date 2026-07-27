import { View, Text, Button } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';

export default function ProfileScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    name?: string;
    bio?: string;
    programme?: string;
  }>();

  const name = params.name || 'Godsway';
  const indexNumber = '22044184';
  const programme = params.programme || 'BSc Computer Science';
  const level = '300';
  const bio = params.bio || 'Software developer & UG student.';

  const handleEditProfile = () => {
    router.push({
      pathname: '/edit-profile',
      params: { name, indexNumber, programme, level, bio },
    });
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text>Profile Screen</Text>
      <Text>Name: {name}</Text>
      <Text>Index Number: {indexNumber}</Text>
      <Text>Programme: {programme}</Text>
      <Text>Level: {level}</Text>
      <Text>Bio: {bio}</Text>

      <Button title="Edit Profile" onPress={handleEditProfile} />
    </View>
  );
}
