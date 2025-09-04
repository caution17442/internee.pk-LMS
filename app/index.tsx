
// import { View, Text, StyleSheet } from "react-native";

// export default function HomeScreen() {
//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Welcome to Internee.pk LMS</Text>
//       <Text style={styles.subtitle}>Browse courses and track your learning progress.</Text>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
//   title: { fontSize: 22, fontWeight: "bold" },
//   subtitle: { fontSize: 16, marginTop: 10, textAlign: "center" },
// });

import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

const continueCourses = [
  { id: "1", title: "React Basics", progress: 0.3 },
  { id: "2", title: "Data Structures", progress: 0.6 },
];

const recommendedCourses = [
  { id: "3", title: "Machine Learning Intro" },
  { id: "4", title: "UI/UX Design Fundamentals" },
];

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.header}>📚 Continue Learning</Text>
      <FlatList
        data={continueCourses}
        horizontal
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push(`/courses/${item.id}`)}
          >
            <Text style={styles.title}>{item.title}</Text>
            <Text>Progress: {Math.round(item.progress * 100)}%</Text>
          </TouchableOpacity>
        )}
      />

      <Text style={styles.header}>🔥 Recommended</Text>
      {recommendedCourses.map((item) => (
        <TouchableOpacity
          key={item.id}
          style={styles.card}
          onPress={() => router.push(`/courses/${item.id}`)}
        >
          <Text style={styles.title}>{item.title}</Text>
        </TouchableOpacity>
      ))}

      <View style={styles.menu}>
        <TouchableOpacity onPress={() => router.push("/downloads")}>
          <Text style={styles.link}>Downloads</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push("/profile")}>
          <Text style={styles.link}>Profile</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push("/courses")}>
          <Text style={styles.link}>All Courses</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: "#fff" },
  header: { fontSize: 20, fontWeight: "bold", marginVertical: 10 },
  card: {
    backgroundColor: "#f1f1f1",
    padding: 15,
    borderRadius: 8,
    margin: 5,
    minWidth: 150,
  },
  title: { fontSize: 16, fontWeight: "600" },
  menu: {
    marginTop: 20,
    flexDirection: "row",
    justifyContent: "space-around",
  },
  link: { fontSize: 16, color: "blue" },
});
