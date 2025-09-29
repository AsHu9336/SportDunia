import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

interface ToggleButtonProps {
  showTop: boolean,
  setShowTop: React.Dispatch<React.SetStateAction<boolean>>
}

const ToggleButton: React.FC<ToggleButtonProps> = ({ showTop, setShowTop }) => {
  return (
    <TouchableOpacity
      style={styles.button}
      onPress={() => setShowTop((prev) => !prev)}
    >
      <Text style={styles.buttonText}>
        {showTop ? "Show All Players" : "Toggle Top Performers"}
      </Text>
    </TouchableOpacity>
  );
};

export default ToggleButton;

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#007bff",
    padding: 10,
    borderRadius: 8,
    alignSelf: "center",
    marginBottom: 12,
  },
  buttonText: { color: "white", fontWeight: "bold" },
});
