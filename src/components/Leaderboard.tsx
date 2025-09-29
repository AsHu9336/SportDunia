import React from "react";
import { FlatList } from "react-native";
import PlayerCard from "./PlayerCard";

export interface Player {
  id: number;
  name: string;
  score: number;
}

interface LeaderboardProps {
  players: Player[]
}

const Leaderboard: React.FC<LeaderboardProps> = ({ players }) => {
  return (
    <FlatList
      data={players}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item, index }) => (
        <PlayerCard player={item} rank={index + 1} />
      )}
    />
  );
};

export default Leaderboard;
