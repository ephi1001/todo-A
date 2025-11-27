import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from "react-native";

// ------- You can replace Text & TextInput with your Custom components -------
const CustomText = ({ children, style }) => (
  <Text style={[{ fontSize: 16, color: "#000" }, style]}>{children}</Text>
);

const CustomInputText = (props) => (
  <TextInput
    {...props}
    style={[styles.input, props.style]}
    placeholderTextColor="#9ca3af"
  />
);
// ---------------------------------------------------------------------------

const categories = ["personal", "work", "shopping"];

export default function CreateTaskScreen() {
  const [taskName, setTaskName] = useState("");
  const [category, setCategory] = useState(categories[0]);
  const [date, setDate] = useState("05 April, Tuesday");
  const [startTime, setStartTime] = useState("09:00 AM");
  const [endTime, setEndTime] = useState("11:00 AM");
  const [description, setDescription] = useState("");

  return (
    <ScrollView style={styles.container}>

      <CustomText style={styles.label}>Task Name</CustomText>
      <CustomInputText
        value={taskName}
        onChangeText={setTaskName}
        placeholder="Task Name"
      />

      <CustomText style={styles.label}>Category</CustomText>
      <View style={styles.categoryRow}>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[
              styles.categoryBtn,
              category === cat && styles.categoryBtnActive,
            ]}
            onPress={() => setCategory(cat)}
          >
            <CustomText
              style={[
                styles.categoryText,
                category === cat && styles.categoryTextActive,
              ]}
            >
              {cat}
            </CustomText>
          </TouchableOpacity>
        ))}
      </View>

      <CustomText style={styles.label}>Date & Time</CustomText>
      <CustomInputText value={date} onChangeText={setDate} />

      <View style={styles.timeRow}>
        <View style={styles.timeBox}>
          <CustomText style={styles.label}>Start time</CustomText>
          <CustomInputText value={startTime} onChangeText={setStartTime} />
        </View>

        <View style={styles.timeBox}>
          <CustomText style={styles.label}>End time</CustomText>
          <CustomInputText value={endTime} onChangeText={setEndTime} />
        </View>
      </View>

      <CustomText style={styles.label}>Description</CustomText>
      <CustomInputText
        value={description}
        onChangeText={setDescription}
        placeholder="Description"
        multiline
        style={{ height: 100 }}
      />

      <TouchableOpacity style={styles.createBtn}>
        <CustomText style={styles.createBtnText}>Create Task</CustomText>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    backgroundColor: "#f7faff",
  },

  label: {
    fontSize: 15,
    color: "#333",
    marginBottom: 6,
    marginTop: 16,
  },

  input: {
    backgroundColor: "#fff",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#e3e6ee",
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 16,
  },

  categoryRow: {
    flexDirection: "row",
    marginBottom: 8,
  },

  categoryBtn: {
    backgroundColor: "#e3e6ee",
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 8,
    marginRight: 10,
  },
  categoryBtnActive: {
    backgroundColor: "#2563eb",
  },

  categoryText: {
    color: "#333",
    fontWeight: "500",
  },
  categoryTextActive: {
    color: "#fff",
  },

  timeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },

  timeBox: {
    width: "48%",
  },

  createBtn: {
    marginTop: 32,
    backgroundColor: "#2563eb",
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: "center",
  },
  createBtnText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "600",
  },
});
