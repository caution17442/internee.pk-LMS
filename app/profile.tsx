

// import { View, Text, StyleSheet, Image } from "react-native";

// export default function ProfileScreen() {
//   return (
//     <View style={styles.container}>
//       <Image
//         source={{ uri: "https://i.pravatar.cc/150" }}
//         style={styles.avatar}
//       />
//       <Text style={styles.name}>Student Name</Text>
//       <Text style={styles.stats}>📖 Courses Completed: 2</Text>
//       <Text style={styles.stats}>⏱ Hours Learned: 15h</Text>
//       <Text style={styles.stats}>🔥 Streak: 5 days</Text>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 15, backgroundColor: "#fff", alignItems: "center" },
//   avatar: { width: 100, height: 100, borderRadius: 50, marginBottom: 15 },
//   name: { fontSize: 22, fontWeight: "bold" },
//   stats: { fontSize: 16, marginTop: 10 },
// });


import { useState, useEffect } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

// 🔹 Dummy profiles
const dummyProfiles = [
  {
    id: "1",
    name: "Alice Johnson",
    course: "React Native Basics",
    hoursLearned: 12,
    streak: 5,
  },
  {
    id: "2",
    name: "David Smith",
    course: "Machine Learning Intro",
    hoursLearned: 20,
    streak: 8,
  },
  {
    id: "3",
    name: "Sophia Lee",
    course: "Data Structures",
    hoursLearned: 15,
    streak: 4,
  },
  {
    id: "4",
    name: "Michael Brown",
    course: "Database Fundamentals",
    hoursLearned: 9,
    streak: 3,
  },
  {
    id: "5",
    name: "Emma Wilson",
    course: "Web Development",
    hoursLearned: 18,
    streak: 6,
  },
];

export default function ProfileScreen() {
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    initProfiles();
  }, []);

  const initProfiles = async () => {
    try {
      // 🔹 Check if profiles are already stored
      const storedProfiles = await AsyncStorage.getItem("profiles");

      if (!storedProfiles) {
        // First run → save dummy profiles
        await AsyncStorage.setItem("profiles", JSON.stringify(dummyProfiles));
      }

      // Fetch profiles from storage
      const profiles = storedProfiles
        ? JSON.parse(storedProfiles)
        : dummyProfiles;

      // Pick random profile
      const randomProfile =
        profiles[Math.floor(Math.random() * profiles.length)];

      setProfile(randomProfile);
    } catch (error) {
      console.error("Error loading profiles", error);
    }
  };

  if (!profile) {
    return (
      <View style={styles.container}>
        <Text style={styles.header}>Loading profile...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>👤 Profile</Text>

      <View style={styles.card}>
        <Text style={styles.name}>{profile.name}</Text>
        <Text style={styles.info}>📘 Current Course: {profile.course}</Text>
        <Text style={styles.info}>⏱ Hours Learned: {profile.hoursLearned}</Text>
        <Text style={styles.info}>🔥 Streak: {profile.streak} days</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 20 },
  header: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  card: {
    backgroundColor: "#f1f1f1",
    padding: 20,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    marginBottom: 20,
  },
  name: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  info: { fontSize: 16, marginBottom: 6 },
});
