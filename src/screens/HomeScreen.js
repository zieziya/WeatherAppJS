import {
  View,
  Text,
  FlatList,
  TextInput,
  Alert,
  StyleSheet,
} from "react-native";
import { useState, useEffect } from "react";

import CustomButton from "../components/CustomButton";
import { logout } from "../services/authService";
import {
  addNote,
  getNotes,
  updateNote,
  deleteNote,
} from "../services/firestoreService";
import { getWeather } from "../services/weatherService";
import { auth } from "../firebase/config";

export default function HomeScreen() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [weather, setWeather] = useState(null);

  // 📥 FETCH NOTES
  const fetchNotes = async () => {
    try {
      const data = await getNotes();
      setNotes(data);
    } catch (err) {
      Alert.alert("Error", err.message);
    }
  };

  // 🌦️ FETCH WEATHER
  const fetchWeather = async () => {
    try {
      const data = await getWeather("Jakarta");
      setWeather(data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchNotes();
    fetchWeather();
  }, []);

  // ➕ CREATE & ✏️ UPDATE
 const handleSave = async () => {
  if (!text) return Alert.alert("Error", "Isi dulu!");

  try {
    setLoading(true);

    const user = auth.currentUser;

    if (editingId) {
      await updateNote(editingId, { text });
      setEditingId(null);
    } else {
      await addNote({
        text,
        userId: user.uid, // 🔥 penting
      });
    }

    setText("");
    fetchNotes();
  } catch (err) {
    Alert.alert("Error", err.message);
  } finally {
    setLoading(false);
  }
};

  // ❌ DELETE
  const handleDelete = async (id) => {
    try {
      await deleteNote(id);
      fetchNotes();
    } catch (err) {
      Alert.alert("Error", err.message);
    }
  };

  return (
    <View style={styles.container}>
      
      {/* 👋 HEADER */}
      <Text style={styles.header}>Welcome 👋</Text>

      {/* 🌦️ WEATHER CARD */}
      {weather && (
        <View style={styles.weatherCard}>
          <Text style={styles.weatherCity}>📍 {weather.name}</Text>
          <Text style={styles.weatherTemp}>
            {weather.main.temp}°C
          </Text>
          <Text style={styles.weatherDesc}>
            {weather.weather[0].description}
          </Text>
        </View>
      )}

      {/* 📝 TITLE */}
      <Text style={styles.title}>My Notes ✨</Text>

      {/* INPUT */}
      <TextInput
        placeholder="Tulis sesuatu..."
        value={text}
        onChangeText={setText}
        style={styles.input}
      />

      {/* BUTTON */}
      <CustomButton
        title={editingId ? "Update" : "Tambah"}
        onPress={handleSave}
        loading={loading}
      />

      {/* LIST NOTES */}
      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.noteText}>{item.text}</Text>

            <View style={styles.actions}>
              <Text
                style={styles.edit}
                onPress={() => {
                  setText(item.text);
                  setEditingId(item.id);
                }}
              >
                Edit
              </Text>

              <Text
                style={styles.delete}
                onPress={() => handleDelete(item.id)}
              >
                Hapus
              </Text>
            </View>
          </View>
        )}
      />

      {/* LOGOUT */}
      <CustomButton title="Logout" onPress={logout} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f7fa",
  },

  header: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
    marginTop:30,
  },

  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 10,
  },

  input: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
  },

  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginTop: 10,
    elevation: 3,
  },

  noteText: {
    fontSize: 16,
  },

  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },

  edit: {
    color: "#cace00",
    fontWeight: "bold",
  },

  delete: {
    color: "red",
    fontWeight: "bold",
  },

  // 🌦️ WEATHER STYLE (IMPROVED)
  weatherCard: {
    backgroundColor: "#4CAF50",
    padding: 20,
    borderRadius: 20,
    marginTop: 10,
    marginBottom: 10,
    elevation: 5,
  },

  weatherCity: {
    color: "#fff",
    fontSize: 16,
  },

  weatherTemp: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "bold",
    marginVertical: 5,
  },

  weatherDesc: {
    color: "#fff",
    fontSize: 14,
    textTransform: "capitalize",
  },
});