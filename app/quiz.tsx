import { router } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { questions } from "../components/ui/questions";

export default function QuizScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<{ [key: number]: string | string[] }>({});

  const currentQuestion = questions[currentIndex];

  const selectAnswer = (key: string) => {
    if (currentQuestion.type === "checkbox") {
      const prev = (answers[currentQuestion.id] as string[]) || [];
      const newAnswers = prev.includes(key)
        ? prev.filter((k) => k !== key)
        : [...prev, key];
      setAnswers({ ...answers, [currentQuestion.id]: newAnswers });
    } else {
      setAnswers({ ...answers, [currentQuestion.id]: key });
    }
  };

  const nextQuestion = () => {
    if (currentIndex === questions.length - 1) {
      let score = 0;
      questions.forEach((q) => {
        const userAnswer = answers[q.id];
        if (q.type === "checkbox") {
          if (
            Array.isArray(userAnswer) &&
            Array.isArray(q.answer) &&
            JSON.stringify(userAnswer.sort()) === JSON.stringify(q.answer.sort())
          ) score++;
        } else if (typeof q.answer === "string" && typeof userAnswer === "string") {
          if (userAnswer === q.answer) score++;
        }
      });

      router.push({
        pathname: "/results",
        params: { score: String(score), total: String(questions.length) },
      });
    } else {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const prevQuestion = () => {
    if (currentIndex > 0) setCurrentIndex((prev) => prev - 1);
  };

  const userAnswer = answers[currentQuestion.id];
  const isNextDisabled =
    !userAnswer ||
    (Array.isArray(userAnswer) && userAnswer.length === 0);

  return (
    <View style={styles.container}>
      <Text style={styles.question}>
        {currentIndex + 1}. {currentQuestion.question}
      </Text>

      {Object.entries(currentQuestion.choices).map(([key, value]) => {
        const selected = currentQuestion.type === "checkbox"
          ? ((answers[currentQuestion.id] as string[]) || []).includes(key)
          : answers[currentQuestion.id] === key;

        return (
          <Pressable
            key={key}
            onPress={() => selectAnswer(key)}
            style={({ pressed }) => [
              styles.choice,
              selected && styles.selected,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.choiceText}>{key}. {value}</Text>
          </Pressable>
        );
      })}

      <View style={styles.nav}>
        <Pressable onPress={prevQuestion} disabled={currentIndex === 0}>
          <Text style={[styles.navText, currentIndex === 0 && styles.disabledText]}>
            Previous
          </Text>
        </Pressable>

        <Pressable onPress={nextQuestion} disabled={isNextDisabled}>
          <Text style={[styles.navText, isNextDisabled && styles.disabledText]}>
            {currentIndex === questions.length - 1 ? "Finish" : "Next"}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "center", backgroundColor: "#fff" },
  question: { fontSize: 20, marginBottom: 20, fontWeight: "600" },
  choice: {
    padding: 14,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    marginBottom: 12,
  },
  selected: { backgroundColor: "#d0ebff", borderColor: "#1e90ff", borderWidth: 2 },
  pressed: { opacity: 0.8 },
  choiceText: { fontSize: 16 },
  nav: { flexDirection: "row", justifyContent: "space-between", marginTop: 24 },
  navText: { fontSize: 16, color: "#1e90ff", fontWeight: "600" },
  disabledText: { opacity: 0.4 },
});
