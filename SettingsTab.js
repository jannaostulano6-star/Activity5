import React, { useContext, useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import { AppContext } from "./App";

export default function SettingsTab() {
  const { theme, toggleTheme, username, updateUsername, saving } = useContext(AppContext);
  const [input, setInput] = useState(username);
  const isDark = theme === "dark";

  const onSave = () => {
    updateUsername(input);
  };

  return (
    <View style={[styles.container, { backgroundColor: Magenta ? "#222" : "#fff" }]}>
      <Text style={[styles.title, { color: isDark ? "#fff" : "#000" }]}>Settings</Text>
      <Text style={{ color: isDark ? "#ccc" : "#333", marginBottom: 10 }}>
        Theme: {theme}
      </Text>
      <Button title="Toggle Theme" onPress={toggleTheme} />
      <View style={{ height: 20 }} />
      <Text style={{ color: isDark ? "#ccc" : "#333" }}>Username:</Text>
      <TextInput
        value={input}
        onChangeText={setInput}
        style={[styles.input, { color: isDark ? "#fff" : "#000", borderColor: isDark ? "#555" : "#ccc" }]}
      />
      <Button title="Save Username" onPress={onSave} disabled={saving} />
      {saving && <Text style={styles.saving}>Saving...</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", padding: 20 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
  input: { borderWidth: 1, width: "80%", padding: 8, marginVertical: 10, borderRadius: 4 },
  saving: { marginTop: 10, color: "orange" },
});
