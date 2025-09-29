import React, { useEffect, useState } from "react";
import { SafeAreaView, Text, StyleSheet } from "react-native";
import Leaderboard from "./src/components/Leaderboard";
import ToggleButton from "./src/components/ToggleButton";
import calculateScores from "./src/utils/calculateScores";
import playersData from "./src/data/players.json";
import eventsData from "./src/data/events.json";
import {Player} from "./src/components/Leaderboard"

export default function App() {
  const [leaderboard, setLeaderboard] = useState<Player[]>([]);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const scores: Player[] = calculateScores(playersData, eventsData);
    setLeaderboard(scores);
  }, []);

  const filteredLeaderboard = showTop
    ? leaderboard.filter((p) => p.score >= 20)
    : leaderboard;

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>🏏 Player Stats Leaderboard</Text>

      <ToggleButton showTop={showTop} setShowTop={setShowTop} />

      <Leaderboard players={filteredLeaderboard} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fa", padding: 16 },
  title: { fontSize: 22, fontWeight: "bold", textAlign: "center", marginBottom: 16 },
});
