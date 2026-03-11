import { StyleSheet, Text, View, useColorScheme } from "react-native";

export default function IndexRoute() {
  const isDark = useColorScheme() === "dark";

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: isDark ? "#020617" : "#F8FAFC" },
      ]}
    >
      <Text style={[styles.title, { color: isDark ? "#F8FAFC" : "#0F172A" }]}>
        ScanFlow
      </Text>
      <Text style={[styles.message, { color: isDark ? "#CBD5E1" : "#334155" }]}>
        App foundation is working.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: "600",
    marginBottom: 8,
  },
  message: {
    fontSize: 16,
    textAlign: "center",
  },
});
