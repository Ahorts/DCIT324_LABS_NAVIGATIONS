import { View, Text, ScrollView } from 'react-native';

export default function TimetableScreen() {
  return (
    <ScrollView style={{ flex: 1, padding: 20 }}>
      <Text>Class Timetable Screen</Text>

      <View style={{ marginVertical: 8 }}>
        <Text>Monday | 09:00 AM - 11:00 AM</Text>
        <Text>DCIT 324: Mobile Dev</Text>
        <Text>Venue: NNB 1</Text>
      </View>

      <View style={{ marginVertical: 8 }}>
        <Text>Tuesday | 11:30 AM - 01:30 PM</Text>
        <Text>DCIT 301: Operating Systems</Text>
        <Text>Venue: Math Lab 2</Text>
      </View>

      <View style={{ marginVertical: 8 }}>
        <Text>Wednesday | 07:30 AM - 09:30 AM</Text>
        <Text>DCIT 303: Computer Networks</Text>
        <Text>Venue: CS Lab 1</Text>
      </View>

      <View style={{ marginVertical: 8 }}>
        <Text>Thursday | 02:30 PM - 04:30 PM</Text>
        <Text>DCIT 305: Database Fundamentals</Text>
        <Text>Venue: JQB 09</Text>
      </View>

      <View style={{ marginVertical: 8 }}>
        <Text>Friday | 10:00 AM - 12:00 PM</Text>
        <Text>MATH 355: Discrete Maths</Text>
        <Text>Venue: NNB 2</Text>
      </View>
    </ScrollView>
  );
}
