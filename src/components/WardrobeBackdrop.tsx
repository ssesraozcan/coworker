import React from "react";
import { StyleSheet, View } from "react-native";
export function WardrobeBackdrop() {
  return (
    <View
      pointerEvents="none"
      style={[StyleSheet.absoluteFill, { backgroundColor: "#141A2E" }]}
    />
  );
}
