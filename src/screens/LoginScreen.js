import { useContext, useState } from "react";
import {
  Image,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import { AuthContext } from "../context/AuthContext";

export default function LoginScreen() {
  const { login } = useContext(AuthContext);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!username.trim() || !password.trim()) {
      Toast.show({
        type: "error",
        text1: "Login Failed",
        text2: "Please enter username and password",
      });
      return;
    }

    try {
      await login(username, password);
      Toast.show({
        type: "success",
        text1: "Login Successful",
      });
    } catch (e) {
      console.log("Login Failed", e.message);

      Toast.show({
        type: "error",
        text1: "Login Failed",
        text2: e.message,
      });
    }
  };

  return (
    <SafeAreaView style={styles.safeview}>
      <View style={styles.container}>
        <Image
          style={styles.image}
          source={{ uri: "https://reactnative.dev/img/tiny_logo.png" }}
        />

        <View style={styles.field}>
          <TextInput
            placeholder="Enter your Username"
            style={styles.TextInput}
            value={username}
            onChangeText={setUsername}
          />

          <TextInput
            placeholder="Enter your Password"
            secureTextEntry
            style={styles.TextInput}
            value={password}
            onChangeText={setPassword}
          />

          <Pressable style={styles.Button} onPress={handleLogin}>
            <Text style={styles.Buttontext}>Login</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  safeview: {
    flex: 1,
    backgroundColor: "#fff",
  },

  container: {
    flex: 1,
    padding: 20,
  },

  image: {
    height: 60,
    width: 60,
    alignSelf: "center",
    marginTop: 80,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#357df3",
  },

  field: {
    marginTop: 60,
  },

  TextInput: {
    backgroundColor: "#fff",
    height: 55,
    marginTop: 20,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    paddingHorizontal: 15,
    fontSize: 14,
  },

  Button: {
    backgroundColor: "#357df3",
    borderRadius: 25,
    marginTop: 25,
    height: 50,
    justifyContent: "center",
    alignItems: "center",
  },

  Buttontext: {
    fontSize: 16,
    color: "#fff",
    fontWeight: "600",
  },
});
