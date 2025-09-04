// import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
// import { useRouter } from "expo-router";

// const mockCourses = [
//   { id: "1", title: "React Basics", progress: 0.3 },
//   { id: "2", title: "Data Structures", progress: 0.6 },
//   { id: "3", title: "Machine Learning Intro", progress: 0.1 },
// ];

// export default function CoursesScreen() {
//   const router = useRouter();

//   return (
//     <FlatList
//       data={mockCourses}
//       keyExtractor={(item) => item.id}
//       renderItem={({ item }) => (
//         <TouchableOpacity
//           style={styles.courseCard}
//           onPress={() => router.push({ pathname: "/courses/[id]", params: { id: item.id } })}


//         >
//           <Text style={styles.title}>{item.title}</Text>
//           <Text>Progress: {item.progress * 100}%</Text>
//         </TouchableOpacity>
//       )}
//     />
//   );
// }

// const styles = StyleSheet.create({
//   courseCard: {
//     padding: 15,
//     marginVertical: 8,
//     marginHorizontal: 12,
//     borderRadius: 8,
//     backgroundColor: "#f1f1f1",
//   },
//   title: { fontSize: 18, fontWeight: "600" },
// });


import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

const allCourses = [
  { id: "1", title: "React Basics", duration: "5h 30m" },
  { id: "2", title: "Data Structures", duration: "7h 10m" },
  { id: "3", title: "Machine Learning Intro", duration: "9h 00m" },
  { id: "4", title: "UI/UX Design Fundamentals", duration: "3h 45m" },
];

export default function CoursesScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.header}>📖 All Courses</Text>
      <FlatList
        data={allCourses}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.courseCard}
            onPress={() => router.push(`/courses/${item.id}`)}
          >
            <Text style={styles.title}>{item.title}</Text>
            <Text>⏱ {item.duration}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: "#fff" },
  header: { fontSize: 22, fontWeight: "bold", marginBottom: 15 },
  courseCard: {
    padding: 15,
    marginVertical: 8,
    borderRadius: 8,
    backgroundColor: "#f1f1f1",
  },
  title: { fontSize: 18, fontWeight: "600" },
});
