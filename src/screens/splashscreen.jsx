import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";

export default function SplashScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>jardim secreto</Text>

      <Image
        source={require("../../assets/logo.jpeg")}
        style={styles.image}
      />

      <Text style={styles.subtitle}>
        onde a natureza revela suas maldades
      </Text>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>acessar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center", // centraliza vertical
    alignItems: "center",     // centraliza horizontal
  },

  title: {
    fontSize: 24,
    marginBottom: 20,
  },

  image: {
    width: 150,
    height: 150,
    marginBottom: 20,
  },

  subtitle: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 20,
  },

  button: {
    backgroundColor: "#4CAF50",
    padding: 12,
    borderRadius: 8,
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
  },
});
