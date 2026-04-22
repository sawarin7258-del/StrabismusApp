import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  Modal,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { COLORS } from "./styles";

interface Student {
  id: string;
  firstName: string;
  lastName: string;
  school: string;
  grade: string;
  age: string;
  gender: string;
  eyeHistory: string[];
}

const GRADE_OPTIONS = [
  "อนุบาล 1",
  "อนุบาล 2",
  "อนุบาล 3",
  "ป.1",
  "ป.2",
  "ป.3",
  "ป.4",
  "ป.5",
  "ป.6",
  "ม.1",
  "ม.2",
  "ม.3",
  "ม.4",
  "ม.5",
  "ม.6",
];

const GENDER_OPTIONS = ["ชาย", "หญิง", "ไม่ระบุ"];
const EYE_HISTORY_OPTIONS = [
  "ไม่มีประวัติโรคตา",
  "ตาเข",
  "ต้อกระจก",
  "ต้อหิน",
  "อื่นๆ",
];

const MOCK_STUDENTS: Student[] = [
  {
    id: "1",
    firstName: "สาวริน",
    lastName: "บุตร",
    school: "โรงเรียนตัวอย่าง",
    grade: "ป.3",
    age: "9",
    gender: "หญิง",
    eyeHistory: ["ไม่มีประวัติโรคตา"],
  },
  {
    id: "2",
    firstName: "ธนวัฒน์",
    lastName: "ใจดี",
    school: "โรงเรียนตัวอย่าง",
    grade: "ป.4",
    age: "10",
    gender: "ชาย",
    eyeHistory: ["ไม่มีประวัติโรคตา"],
  },
];

export default function StudentListScreen() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [students, setStudents] = useState<Student[]>(MOCK_STUDENTS);
  const [modalVisible, setModalVisible] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  // New student form
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    age: "",
    gender: "",
    school: "",
    grade: "",
    eyeHistory: [] as string[],
  });

  const filtered = students.filter((s) =>
    `${s.firstName} ${s.lastName}`.toLowerCase().includes(search.toLowerCase()),
  );

  const toggleEyeHistory = (item: string) => {
    const { eyeHistory } = form;
    if (item === "ไม่มีประวัติโรคตา") {
      setForm((f) => ({ ...f, eyeHistory: ["ไม่มีประวัติโรคตา"] }));
      return;
    }
    const filtered = eyeHistory.filter((h) => h !== "ไม่มีประวัติโรคตา");
    if (filtered.includes(item)) {
      setForm((f) => ({
        ...f,
        eyeHistory: filtered.filter((h) => h !== item),
      }));
    } else {
      setForm((f) => ({ ...f, eyeHistory: [...filtered, item] }));
    }
  };

  const handleAddStudent = () => {
    if (!form.firstName || !form.lastName) return;
    const newStudent: Student = {
      id: Date.now().toString(),
      ...form,
    };
    setStudents((prev) => [...prev, newStudent]);
    setForm({
      firstName: "",
      lastName: "",
      age: "",
      gender: "",
      school: "",
      grade: "",
      eyeHistory: [],
    });
    setModalVisible(false);
  };

  const handleImportCSV = () => {
    alert("ฟีเจอร์นำเข้า CSV จะเปิดให้เลือกไฟล์");
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>รายชื่อนักเรียน</Text>
        <View style={styles.schoolBadge}>
          <Text style={styles.schoolBadgeText}>🏫 School Mode</Text>
        </View>
      </View>

      {/* Search */}
      <View style={styles.searchWrap}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="ค้นหานักเรียน..."
          placeholderTextColor={COLORS.textMuted}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* List */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyWrap}>
            <Text style={styles.emptyIcon}>👥</Text>
            <Text style={styles.emptyText}>ยังไม่มีรายชื่อนักเรียน</Text>
            <Text style={styles.emptyHint}>กดปุ่มเพิ่มนักเรียนด้านล่าง</Text>
          </View>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.studentCard}
            onPress={() =>
              router.push({
                pathname: "/student-detail",
                params: {
                  id: item.id,
                  name: `${item.firstName} ${item.lastName}`,
                  grade: item.grade,
                },
              })
            }
          >
            <View style={styles.studentAvatar}>
              <Text style={styles.studentAvatarText}>
                {item.gender === "ชาย" ? "👦" : "👧"}
              </Text>
            </View>
            <View style={styles.studentInfo}>
              <Text style={styles.studentName}>
                {item.firstName} {item.lastName}
              </Text>
              <Text style={styles.studentSub}>
                {item.grade} · {item.school}
              </Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>
        )}
      />

      {/* Action Buttons */}
      <View style={styles.actionBar}>
        <TouchableOpacity
          style={styles.btnAdd}
          onPress={() => setModalVisible(true)}
        >
          <Text style={styles.btnAddText}>+ เพิ่มนักเรียน</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnCSV} onPress={handleImportCSV}>
          <Text style={styles.btnCSVText}>📂 Import CSV</Text>
        </TouchableOpacity>
      </View>

      {/* Add Student Modal */}
      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>เพิ่มนักเรียน</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Text style={styles.modalClose}>✕</Text>
              </TouchableOpacity>
            </View>

            <ScrollView
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
            >
              {[
                { key: "firstName", label: "ชื่อ", placeholder: "ชื่อ" },
                { key: "lastName", label: "นามสกุล", placeholder: "นามสกุล" },
                {
                  key: "age",
                  label: "อายุ",
                  placeholder: "อายุ",
                  keyboard: "numeric",
                },
                {
                  key: "school",
                  label: "ชื่อโรงเรียน",
                  placeholder: "ชื่อโรงเรียน",
                },
              ].map((field) => (
                <View key={field.key}>
                  <Text style={styles.label}>{field.label}</Text>
                  <TextInput
                    style={[
                      styles.input,
                      focusedField === field.key && styles.inputFocused,
                    ]}
                    placeholder={field.placeholder}
                    placeholderTextColor={COLORS.textMuted}
                    value={(form as any)[field.key]}
                    onChangeText={(val) =>
                      setForm((f) => ({ ...f, [field.key]: val }))
                    }
                    onFocus={() => setFocusedField(field.key)}
                    onBlur={() => setFocusedField(null)}
                    keyboardType={(field as any).keyboard || "default"}
                  />
                </View>
              ))}

              <Text style={styles.label}>เพศ</Text>
              <View style={styles.optionRow}>
                {GENDER_OPTIONS.map((g) => (
                  <TouchableOpacity
                    key={g}
                    style={[
                      styles.optionChip,
                      form.gender === g && styles.optionChipActive,
                    ]}
                    onPress={() => setForm((f) => ({ ...f, gender: g }))}
                  >
                    <Text
                      style={[
                        styles.optionText,
                        form.gender === g && styles.optionTextActive,
                      ]}
                    >
                      {g}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.label}>ระดับการศึกษา</Text>
              <View style={styles.optionGrid}>
                {GRADE_OPTIONS.map((g) => (
                  <TouchableOpacity
                    key={g}
                    style={[
                      styles.optionChipSmall,
                      form.grade === g && styles.optionChipActive,
                    ]}
                    onPress={() => setForm((f) => ({ ...f, grade: g }))}
                  >
                    <Text
                      style={[
                        styles.optionTextSm,
                        form.grade === g && styles.optionTextActive,
                      ]}
                    >
                      {g}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={[styles.label, { marginTop: 8 }]}>ประวัติโรคตา</Text>
              <View style={styles.optionGrid}>
                {EYE_HISTORY_OPTIONS.map((item) => (
                  <TouchableOpacity
                    key={item}
                    style={[
                      styles.optionChipSmall,
                      form.eyeHistory.includes(item) && styles.optionChipActive,
                    ]}
                    onPress={() => toggleEyeHistory(item)}
                  >
                    <Text
                      style={[
                        styles.optionTextSm,
                        form.eyeHistory.includes(item) &&
                          styles.optionTextActive,
                      ]}
                    >
                      {item}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <TouchableOpacity
                style={styles.btnModalAdd}
                onPress={handleAddStudent}
              >
                <Text style={styles.btnModalAddText}>✓ เพิ่มนักเรียน</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: {
    paddingTop: Platform.OS === "ios" ? 58 : 48,
    paddingHorizontal: 20,
    paddingBottom: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerTitle: { color: COLORS.text, fontSize: 20, fontWeight: "800" },
  schoolBadge: {
    backgroundColor: "#2A1F0A",
    borderWidth: 1,
    borderColor: COLORS.orange,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  schoolBadgeText: { color: COLORS.orange, fontSize: 12, fontWeight: "600" },
  searchWrap: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.bgCard,
    margin: 16,
    borderRadius: 12,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  searchIcon: { fontSize: 16, marginRight: 8 },
  searchInput: {
    flex: 1,
    color: COLORS.text,
    fontSize: 15,
    paddingVertical: 12,
  },
  listContent: { paddingHorizontal: 16, paddingBottom: 100 },
  studentCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.bgCard,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  studentAvatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: COLORS.bgInput,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  studentAvatarText: { fontSize: 22 },
  studentInfo: { flex: 1 },
  studentName: { color: COLORS.text, fontSize: 15, fontWeight: "600" },
  studentSub: { color: COLORS.textSub, fontSize: 13, marginTop: 2 },
  chevron: { color: COLORS.textMuted, fontSize: 22 },
  emptyWrap: { alignItems: "center", paddingVertical: 60 },
  emptyIcon: { fontSize: 48, marginBottom: 12 },
  emptyText: { color: COLORS.textSub, fontSize: 16, fontWeight: "600" },
  emptyHint: { color: COLORS.textMuted, fontSize: 13, marginTop: 6 },
  actionBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    gap: 10,
    padding: 16,
    paddingBottom: Platform.OS === "ios" ? 32 : 16,
    backgroundColor: COLORS.bg,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  btnAdd: {
    flex: 1,
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  btnAddText: { color: COLORS.white, fontSize: 15, fontWeight: "700" },
  btnCSV: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: COLORS.orange,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
  },
  btnCSVText: { color: COLORS.orange, fontSize: 15, fontWeight: "600" },
  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: COLORS.bgCard,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    maxHeight: "90%",
    borderTopWidth: 1,
    borderColor: COLORS.border,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  modalTitle: { color: COLORS.text, fontSize: 18, fontWeight: "700" },
  modalClose: { color: COLORS.textSub, fontSize: 20 },
  label: {
    color: COLORS.textSub,
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 6,
  },
  input: {
    backgroundColor: COLORS.bgInput,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: COLORS.text,
    fontSize: 15,
    marginBottom: 14,
  },
  inputFocused: { borderColor: COLORS.primary },
  optionRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 14,
    flexWrap: "wrap",
  },
  optionGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 14,
  },
  optionChip: {
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.bgInput,
  },
  optionChipSmall: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.bgInput,
  },
  optionChipActive: { backgroundColor: "#1E3A5F", borderColor: COLORS.primary },
  optionText: { color: COLORS.textSub, fontSize: 13, fontWeight: "500" },
  optionTextSm: { color: COLORS.textSub, fontSize: 12, fontWeight: "500" },
  optionTextActive: { color: COLORS.accent, fontWeight: "600" },
  btnModalAdd: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 8,
    marginBottom: 16,
  },
  btnModalAddText: { color: COLORS.white, fontSize: 16, fontWeight: "700" },
});
