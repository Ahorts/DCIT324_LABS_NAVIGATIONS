import { View, Text, ScrollView } from 'react-native';

export default function HelpScreen() {
  return (
    <ScrollView style={{ flex: 1, padding: 20 }}>
      <Text>Help & Support Screen</Text>

      <View style={{ marginVertical: 10 }}>
        <Text>Q: How do I check my exam timetable?</Text>
        <Text>A: Navigate to the Timetable tab under Dashboard.</Text>
      </View>

      <View style={{ marginVertical: 10 }}>
        <Text>Q: How can I edit my profile information?</Text>
        <Text>A: Go to the Profile tab and tap "Edit Profile".</Text>
      </View>

      <View style={{ marginVertical: 10 }}>
        <Text>Q: Who do I contact for campus IT support?</Text>
        <Text>A: Contact UG IT Helpdesk at ithelpdesk@ug.edu.gh.</Text>
      </View>
    </ScrollView>
  );
}
