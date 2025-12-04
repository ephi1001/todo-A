import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Platform,
} from "react-native";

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

const categories = ["personal", "work", "shopping"];

const initialTasks = [
  {
    id: "1",
    title: "UI Design",
    time: "09:00 AM - 11:00 AM",
    category: "personal",
    description: "Designing UI for the new app.",
  },
  {
    id: "2",
    title: "Web Development",
    time: "11:30 AM - 12:30 PM",
    category: "work",
    description: "Developing the company website.",
  },
];

export default function CreateTaskScreen() {
  const [taskName, setTaskName] = useState("");
  const [category, setCategory] = useState(categories[0]);
  const [date, setDate] = useState("05 April, Tuesday");
  const [startTime, setStartTime] = useState("09:00 AM");
  const [endTime, setEndTime] = useState("11:00 AM");
  const [description, setDescription] = useState("");

  const [tasks, setTasks] = useState(initialTasks);

  const resetForm = () => {
    setTaskName("");
    setCategory(categories[0]);
    setDate("05 April, Tuesday");
    setStartTime("09:00 AM");
    setEndTime("11:00 AM");
    setDescription("");
  };

  const showAlert = (title, message, onPress) => {
    if (Platform.OS === "web") {
      window.alert(`${title}\n${message}`);
      onPress && onPress();
    } else {
      Alert.alert(title, message, [{ text: "OK", onPress }]);
    }
  };

  const handleSubmit = () => {
    if (!taskName) {
      showAlert("Error", "Task name is required");
      return;
    }

    const newTask = {
      id: (tasks.length + 1).toString(),
      title: taskName,
      category,
      time: `${startTime} - ${endTime}`,
      description,
    };

    setTasks([...tasks, newTask]);

    showAlert(
      "Task submitted",
      `Task: ${taskName}\nCategory: ${category}\nDate: ${date}\nStart: ${startTime}\nEnd: ${endTime}\nDescription: ${description}`,
      () => resetForm()
    );
  };

  return (
    <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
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
            style={[styles.categoryBtn, category === cat && styles.categoryBtnActive]}
            onPress={() => setCategory(cat)}
          >
            <CustomText
              style={[styles.categoryText, category === cat && styles.categoryTextActive]}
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

      <TouchableOpacity style={styles.createBtn} onPress={handleSubmit}>
        <CustomText style={styles.createBtnText}>Create Task</CustomText>
      </TouchableOpacity>

      <View style={{ marginTop: 32 }}>
        {tasks.map((task) => (
          <View key={task.id} style={styles.taskCard}>
            <View>
              <Text style={styles.taskTitle}>{task.title}</Text>
              <Text style={styles.taskCategory}>{task.category}</Text>
              <Text style={styles.taskTime}>{task.time}</Text>
              <Text>{task.description}</Text>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, backgroundColor: "#f7faff", flex: 1 },
  label: { fontSize: 15, color: "#333", marginBottom: 6, marginTop: 16 },
  input: {
    backgroundColor: "#fff",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#e3e6ee",
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 16,
  },
  categoryRow: { flexDirection: "row", marginBottom: 8 },
  categoryBtn: {
    backgroundColor: "#e3e6ee",
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 8,
    marginRight: 10,
  },
  categoryBtnActive: { backgroundColor: "#2563eb" },
  categoryText: { color: "#333", fontWeight: "500" },
  categoryTextActive: { color: "#fff" },
  timeRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 8 },
  timeBox: { width: "48%" },
  createBtn: {
    marginTop: 32,
    backgroundColor: "#2563eb",
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: "center",
  },
  createBtnText: { color: "#fff", fontSize: 17, fontWeight: "600" },
  taskCard: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  taskTitle: { fontSize: 16, fontWeight: "600", color: "#222" },
  taskCategory: { fontSize: 13, fontWeight: "500", color: "#2563eb", marginTop: 2 },
  taskTime: { fontSize: 13, color: "#888", marginTop: 2 },
});
