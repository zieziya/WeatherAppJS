import { View, Text, StyleSheet, Alert } from "react-native";
import { useState } from "react";
import CustomInput from "../components/CustomInput";
import CustomButton from "../components/CustomButton";
import { register } from "../services/authService";

export default function RegisterScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!email || !password) {
      return Alert.alert("Error", "Semua field wajib diisi");
    }

    if (password.length < 6) {
      return Alert.alert("Error", "Password minimal 6 karakter");
    }

    try {
      setLoading(true);
      await register(email, password);
    } catch (error) {
      Alert.alert("Register Gagal", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Account 🚀</Text>
      <Text style={styles.subtitle}>Daftar untuk mulai</Text>

      <CustomInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
      />

      <CustomInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <CustomButton title="Register" onPress={handleRegister} loading={loading} />

      <Text style={styles.link} onPress={() => navigation.navigate("Login")}>
        Sudah punya akun? Login
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#777",
    marginBottom: 30,
  },
  link: {
    marginTop: 15,
    textAlign: "center",
    color: "#4CAF50",
    fontWeight: "bold",
  },
});