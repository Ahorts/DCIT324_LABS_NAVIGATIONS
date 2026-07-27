import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';

export default function EditProfileScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    name?: string;
    bio?: string;
    programme?: string;
  }>();

  const [name, setName] = useState(params.name || 'Ahorts');
  const [bio, setBio] = useState(params.bio || 'Software developer & UG student.');
  const [programme, setProgramme] = useState(params.programme || 'BSc Computer Science');

  const handleSave = () => {
    router.navigate({
      pathname: '/(drawer)/(tabs)/profile',
      params: { name, bio, programme },
    });
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text>Edit Profile Screen</Text>

      <Text>Name:</Text>
      <TextInput value={name} onChangeText={setName}  style={{backgroundColor: 'white'}}/>

      <Text>Bio:</Text>
      <TextInput value={bio} onChangeText={setBio} style={{backgroundColor: 'white'}}/>

      <Text>Programme:</Text>
      <TextInput value={programme} onChangeText={setProgramme} style={{backgroundColor: 'white'}}/>

      <Button title="Save" onPress={handleSave} />
    </View>
  );
}
