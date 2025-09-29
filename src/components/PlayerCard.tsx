import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Player } from "./Leaderboard";


interface PlayerCardProps{
  player : Player,
  rank : number
}

const PlayerCard: React.FC<PlayerCardProps> = ({ player, rank }) => {
  return (
    <View style={styles.card}>
      <Text style={styles.rank}>#{rank}</Text>
      <Text style={styles.name}>{player.name}</Text>
      <Text style={styles.score}>{player.score} pts</Text>
    </View>
  );
};

export default PlayerCard;


const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 12,
    backgroundColor: "#fff",
    marginVertical: 4,
    borderRadius: 8,
    elevation: 2,
  },
  rank: { fontWeight: "bold", color: "#444" },
  name: { fontSize: 16, fontWeight: "500" },
  score: { fontWeight: "bold", color: "#28a745" },
});
