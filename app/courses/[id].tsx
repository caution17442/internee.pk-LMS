// import { useLocalSearchParams } from "expo-router";
// import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
// import AsyncStorage from '@react-native-async-storage/async-storage';

// import { useEffect, useState } from "react";

// export default function CourseDetailScreen() {
//   const { id } = useLocalSearchParams<{ id: string }>();
//   const [progress, setProgress] = useState(0);

//   // Load saved progress from AsyncStorage
//   useEffect(() => {
//     const loadProgress = async () => {
//       try {
//         const saved = await AsyncStorage.getItem(`progress_${id}`);
//         if (saved) {
//           setProgress(parseFloat(saved));
//         }
//       } catch (e) {
//         console.error("Error loading progress:", e);
//       }
//     };
//     loadProgress();
//   }, [id]);

//   // Function to increase progress by 10% each time (demo)
//   const updateProgress = async () => {
//     try {
//       const newProgress = Math.min(progress + 0.1, 1); // cap at 100%
//       setProgress(newProgress);
//       await AsyncStorage.setItem(`progress_${id}`, newProgress.toString());
//     } catch (e) {
//       console.error("Error saving progress:", e);
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Course Detail</Text>
//       <Text style={styles.text}>Course ID: {id}</Text>
//       <Text style={styles.text}>Progress: {(progress * 100).toFixed(0)}%</Text>

//       <TouchableOpacity style={styles.button} onPress={updateProgress}>
//         <Text style={styles.buttonText}>Mark Lesson Complete</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
//   title: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
//   text: { fontSize: 16, marginBottom: 5 },
//   button: {
//     marginTop: 20,
//     backgroundColor: "#24272e",
//     paddingHorizontal: 20,
//     paddingVertical: 10,
//     borderRadius: 8,
//   },
//   buttonText: { color: "#fff", fontWeight: "600" },
// });

import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { useLocalSearchParams } from "expo-router";

const lessons = [
  { id: "l1", title: "Introduction", duration: "5m" },
  { id: "l2", title: "Setup & Installation", duration: "15m" },
  { id: "l3", title: "Core Concepts", duration: "30m" },
];

export default function CourseDetail() {
  const { id } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <Text style={styles.header}>🎓 Course {id}</Text>
      <Text style={styles.subtitle}>Instructor: John Doe</Text>
      <Text style={styles.subtitle}>Progress: 0%</Text>

      <Text style={styles.section}>Lessons:</Text>
      <FlatList
        data={lessons}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.lesson}>
            <Text>{item.title}</Text>
            <Text>⏱ {item.duration}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: "#fff" },
  header: { fontSize: 22, fontWeight: "bold" },
  subtitle: { fontSize: 16, marginVertical: 5 },
  section: { fontSize: 18, marginTop: 15, fontWeight: "600" },
  lesson: {
    padding: 10,
    marginVertical: 6,
    borderRadius: 6,
    backgroundColor: "#f1f1f1",
    flexDirection: "row",
    justifyContent: "space-between",
  },
});
