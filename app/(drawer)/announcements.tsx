import { View, Text, ScrollView } from 'react-native';

export default function AnnouncementsScreen() {
  return (
    <ScrollView style={{ flex: 1, padding: 20 }}>
      <Text>Announcements Screen</Text>

      {/* Not elegant but that will do for now... */}
      <View style={{ marginVertical: 10 }}>
        <Text>Title: End of Semester Examination Timetable Released</Text>
        <Text>Date: 2026-05-10</Text>
        <Text>Details: The official exam timetable is now available.</Text>
      </View>

      <View style={{ marginVertical: 10 }}>
        <Text>Title: Campus Wi-Fi Maintenance Notice</Text>
        <Text>Date: 2026-05-12</Text>
        <Text>Details: Scheduled maintenance this Saturday.</Text>
      </View>

      <View style={{ marginVertical: 10 }}>
        <Text>Title: Annual UG Career Fair 2026</Text>
        <Text>Date: 2026-05-15</Text>
        <Text>Details: Join us at the Great Hall.</Text>
      </View>

      <View style={{ marginVertical: 10 }}>
        <Text>Title: Library Extended Opening Hours</Text>
        <Text>Date: 2026-05-18</Text>
        <Text>Details: Balme Library 24/7 opening.</Text>
      </View>

      <View style={{ marginVertical: 10 }}>
        <Text>Title: SRC Election Nominations Open</Text>
        <Text>Date: 2026-05-20</Text>
        <Text>Details: Nominations are now open.</Text>
      </View>
    </ScrollView>
  );
}
