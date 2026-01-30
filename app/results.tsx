import { router, useLocalSearchParams } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

let highestScore = 0;

export default function ResultsScreen() {
  const { score, total } = useLocalSearchParams();
  const numericScore = Number(score);

  if (numericScore > highestScore) {
    highestScore = numericScore;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Quiz Completed 🎉</Text>

      <Text style={styles.text}>
        Your Score: {numericScore} / {total}
      </Text>

      <Text style={styles.text}>
        Highest Score: {highestScore}
      </Text>

      <Pressable
        style={styles.button}
        onPress={() => router.replace("/")}
      >
        <Text style={styles.buttonText}>Go Home</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 26,
    marginBottom: 20,
    color: "#000",
    fontWeight: "bold",
  },
  text: {
    fontSize: 18,
    marginBottom: 10,
    color: "#000",
  },
  button: {
    marginTop: 20,
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: "#1e90ff",
    borderRadius: 8,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
