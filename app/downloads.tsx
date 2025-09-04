

// import { useState, useEffect } from "react";
// import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert, Platform, Linking } from "react-native";
// import * as FileSystem from "expo-file-system";
// import * as IntentLauncher from "expo-intent-launcher"; // Android only

// // Example downloadable files (replace with your own LMS content links)
// const materials = [
//   { id: "1", title: "React Basics - Intro.pdf", url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf" },
//   { id: "2", title: "Data Structures - Lecture.mp4", url: "https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4" },
// ];

// export default function DownloadsScreen() {
//   const [downloaded, setDownloaded] = useState<any[]>([]);

//   useEffect(() => {
//     loadDownloads();
//   }, []);

//   const loadDownloads = async () => {
//     const dir = FileSystem.documentDirectory + "downloads/";
//     const dirInfo = await FileSystem.getInfoAsync(dir);
//     if (!dirInfo.exists) {
//       await FileSystem.makeDirectoryAsync(dir, { intermediates: true });
//     }
//     const files = await FileSystem.readDirectoryAsync(dir);
//     setDownloaded(files.map((f) => ({ title: f, path: dir + f })));
//   };

//   const handleDownload = async (item: any) => {
//     try {
//       const dir = FileSystem.documentDirectory + "downloads/";
//       const fileUri = dir + item.title;

//       const result = await FileSystem.downloadAsync(item.url, fileUri);
//       console.log("Downloaded to:", result.uri);

//       Alert.alert("✅ Downloaded", `${item.title} saved for offline use`);
//       loadDownloads();
//     } catch (error) {
//       console.error(error);
//       Alert.alert("❌ Error", "Failed to download file.");
//     }
//   };

//   const handleOpen = async (filePath: string) => {
//     try {
//       if (Platform.OS === "android") {
//         await IntentLauncher.startActivityAsync("android.intent.action.VIEW", {
//           data: filePath,
//           flags: 1,
//         });
//       } else {
//         await Linking.openURL(filePath);
//       }
//     } catch (error) {
//       console.error(error);
//       Alert.alert("⚠️ Cannot open", "No app found to open this file type.");
//     }
//   };

//   const handleDelete = async (filePath: string) => {
//     try {
//       await FileSystem.deleteAsync(filePath, { idempotent: true });
//       Alert.alert("🗑 Deleted", "File removed successfully.");
//       loadDownloads();
//     } catch (error) {
//       console.error(error);
//       Alert.alert("❌ Error", "Failed to delete file.");
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.header}>⬇️ Downloads</Text>

//       {/* List of materials available to download */}
//       <Text style={styles.subHeader}>Available Materials:</Text>
//       <FlatList
//         data={materials}
//         keyExtractor={(item) => item.id}
//         renderItem={({ item }) => (
//           <TouchableOpacity style={styles.downloadCard} onPress={() => handleDownload(item)}>
//             <Text style={styles.title}>{item.title}</Text>
//             <Text style={styles.link}>⬇️ Tap to Download</Text>
//           </TouchableOpacity>
//         )}
//       />

//       {/* Already downloaded files */}
//       <Text style={styles.subHeader}>Downloaded Files:</Text>
//       <FlatList
//         data={downloaded}
//         keyExtractor={(item) => item.title}
//         renderItem={({ item }) => (
//           <View style={styles.downloadCard}>
//             <Text style={styles.title}>{item.title}</Text>
//             <View style={{ flexDirection: "row", marginTop: 5 }}>
//               <TouchableOpacity onPress={() => handleOpen(item.path)} style={{ marginRight: 15 }}>
//                 <Text style={styles.open}>📂 Open</Text>
//               </TouchableOpacity>
//               <TouchableOpacity onPress={() => handleDelete(item.path)}>
//                 <Text style={styles.delete}>❌ Delete</Text>
//               </TouchableOpacity>
//             </View>
//           </View>
//         )}
//       />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 15, backgroundColor: "#fff" },
//   header: { fontSize: 22, fontWeight: "bold", marginBottom: 15 },
//   subHeader: { fontSize: 18, fontWeight: "600", marginTop: 15 },
//   downloadCard: {
//     padding: 15,
//     marginVertical: 8,
//     borderRadius: 8,
//     backgroundColor: "#f1f1f1",
//   },
//   title: { fontSize: 16, fontWeight: "600" },
//   link: { color: "blue", marginTop: 5 },
//   open: { color: "green" },
//   delete: { color: "red" },
// });



// app/downloads.tsx
// app/downloads.tsx
import { useState, useEffect } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert, Platform, Linking } from "react-native";
import * as FileSystem from "expo-file-system";
import * as IntentLauncher from "expo-intent-launcher";
import { Asset } from "expo-asset";

// 🔹 Online materials (real URLs)
const onlineMaterials = [
  {
    id: "1",
    title: "Sample Online PDF.pdf",
    url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    type: "online",
  },
];

// 🔹 Dummy PDFs treated as "available resources" (local assets with fake 'url')
const localMaterials = [
  { id: "2", title: "React_Basics.pdf", asset: require("../assets/pdfs/React_Basics.pdf") },
  { id: "3", title: "Data_Structures.pdf", asset: require("../assets/pdfs/Data_Structures.pdf") },
  { id: "4", title: "Machine_Learning_Intro.pdf", asset: require("../assets/pdfs/Machine_Learning_Intro.pdf") },
  { id: "5", title: "Database_Fundamentals.pdf", asset: require("../assets/pdfs/Database_Fundamentals.pdf") },
];

export default function DownloadsScreen() {
  const [downloaded, setDownloaded] = useState<any[]>([]);

  useEffect(() => {
    loadDownloads();
  }, []);

  const loadDownloads = async () => {
    const dir = FileSystem.documentDirectory + "downloads/";
    await FileSystem.makeDirectoryAsync(dir, { intermediates: true });

    const files = await FileSystem.readDirectoryAsync(dir);
    setDownloaded(files.map((f) => ({ title: f, path: dir + f })));
  };

  const handleDownload = async (item: any) => {
    try {
      const dir = FileSystem.documentDirectory + "downloads/";
      const fileUri = dir + item.title;

      if (item.asset) {
        // 🔹 If it's a local bundled PDF, copy it
        const asset = Asset.fromModule(item.asset);
        await asset.downloadAsync();
        await FileSystem.copyAsync({
          from: asset.localUri!,
          to: fileUri,
        });
      } else {
        // 🔹 Otherwise download from internet
        await FileSystem.downloadAsync(item.url, fileUri);
      }

      Alert.alert("✅ Downloaded", `${item.title} saved for offline use`);
      loadDownloads();
    } catch (error) {
      console.error(error);
      Alert.alert("❌ Error", "Failed to download file.");
    }
  };

  const handleOpen = async (filePath: string) => {
    try {
      if (Platform.OS === "android") {
        await IntentLauncher.startActivityAsync("android.intent.action.VIEW", {
          data: filePath,
          type: "application/pdf",
          flags: 1,
        });
      } else {
        await Linking.openURL(filePath);
      }
    } catch (error) {
      console.error(error);
      Alert.alert("⚠️ Cannot open", "No app found to open this file type.");
    }
  };

  const handleDelete = async (filePath: string) => {
    try {
      await FileSystem.deleteAsync(filePath, { idempotent: true });
      Alert.alert("🗑 Deleted", "File removed successfully.");
      loadDownloads();
    } catch (error) {
      console.error(error);
      Alert.alert("❌ Error", "Failed to delete file.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>⬇️ Downloads</Text>

      {/* Online & Local (bundled) materials */}
      <Text style={styles.subHeader}>Available Materials:</Text>
      <FlatList
        data={[...onlineMaterials, ...localMaterials]}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.downloadCard} onPress={() => handleDownload(item)}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.link}>⬇️ Tap to Download</Text>
          </TouchableOpacity>
        )}
      />

      {/* Already downloaded files */}
      <Text style={styles.subHeader}>Downloaded Files:</Text>
      <FlatList
        data={downloaded}
        keyExtractor={(item) => item.title}
        renderItem={({ item }) => (
          <View style={styles.downloadCard}>
            <Text style={styles.title}>{item.title}</Text>
            <View style={{ flexDirection: "row", marginTop: 5 }}>
              <TouchableOpacity onPress={() => handleOpen(item.path)} style={{ marginRight: 15 }}>
                <Text style={styles.open}>📂 Open</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => handleDelete(item.path)}>
                <Text style={styles.delete}>❌ Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: "#fff" },
  header: { fontSize: 22, fontWeight: "bold", marginBottom: 15 },
  subHeader: { fontSize: 18, fontWeight: "600", marginTop: 15 },
  downloadCard: {
    padding: 15,
    marginVertical: 8,
    borderRadius: 8,
    backgroundColor: "#f1f1f1",
  },
  title: { fontSize: 16, fontWeight: "600" },
  link: { color: "blue", marginTop: 5 },
  open: { color: "green" },
  delete: { color: "red" },
});
