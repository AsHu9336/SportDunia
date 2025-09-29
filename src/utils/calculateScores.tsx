
import { Player } from "../components/Leaderboard"

const scoreRules: Record<string, number> = {
  TAKE_WICKET: 20,
  "50_RUNS_MILESTONE": 15,
  HIT_SIX: 2,
  HIT_FOUR: 1,
};

interface Raw_Player {
  id: number;
  name: string;
}

interface Event {
  playerId: number;
  action: string;
}
export default function calculateScores(players: Raw_Player[], events : Event[]) {
  const scores: Record<number, Player> = {};

  // Initialize with 0
  players.forEach((p) => {
    scores[p.id] = { ...p, score: 0 };
  });

  // Process events
  events.forEach((e) => {
    if (scores[e.playerId]) {
      scores[e.playerId].score += scoreRules[e.action] || 0;
    }
  });

  // Return sorted leaderboard
  return Object.values(scores).sort((a, b) => b.score - a.score);
}
