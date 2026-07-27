import { View, Text, ScrollView } from 'react-native';

export default function CoursesScreen() {
  return (
    <ScrollView style={{ flex: 1, padding: 20 }}>
      <Text>Enrolled Courses Screen</Text>

      <View style={{ marginVertical: 8 }}>
        <Text>DCIT 324: Mobile Application Development</Text>
        <Text>Credit Hours: 3</Text>
      </View>

      <View style={{ marginVertical: 8 }}>
        <Text>DCIT 304: Research Methods</Text>
        <Text>Credit Hours: 3</Text>
      </View>

      <View style={{ marginVertical: 8 }}>
        <Text>DCIT 308: Data Structures and Algorithms II</Text>
        <Text>Credit Hours: 3</Text>
      </View>

      <View style={{ marginVertical: 8 }}>
        <Text>DCIT 310: System Administration</Text>
        <Text>Credit Hours: 3</Text>
      </View>

      <View style={{ marginVertical: 8 }}>
        <Text>DCIT 318: Programming II</Text>
        <Text>Credit Hours: 3</Text>
      </View>
    </ScrollView>
  );
}
