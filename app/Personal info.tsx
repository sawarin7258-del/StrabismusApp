import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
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

const EYE_HISTORY_OPTIONS = [
  "ไม่มีประวัติโรคตา",
  "ตาเข",
  "ต้อกระจก",
  "ต้อหิน",
  "จอประสาทตาผิดปกติ",
  "อื่นๆ",
];

const GENDER_OPTIONS = ["ชาย", "หญิง", "ไม่ระบุ"];

export default function PersonalInfoScreen() {
  const router = useRouter();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [eyeHistory, setEyeHistory] = useState<string[]>([]);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const toggleEyeHistory = (item: string) => {
    if (item === "ไม่มีประวัติโรคตา") {
      setEyeHistory(["ไม่มีประวัติโรคตา"]);
      return;
    }
    const filtered = eyeHistory.filter((h) => h !== "ไม่มีประวัติโรคตา");
    if (filtered.includes(item)) {
      setEyeHistory(filtered.filter((h) => h !== item));
    } else {
      setEyeHistory([...filtered, item]);
    }
  };

  const handleSave = () => {
    // Save logic
    alert("บันทึกข้อมูลแล้ว");
  };

  const handleStartTest = () => {
    router.push("/analyze");
  };

  const isFormValid =
    firstName && lastName && age && gender && eyeHistory.length > 0;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>ข้อมูลผู้รับการตรวจ</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.avatarSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarIcon}>👤</Text>
          </View>
          <Text style={styles.avatarHint}>ผู้รับการตรวจ</Text>
        </View>

        <View style={styles.formCard}>
          <Text style={styles.sectionTitle}>ข้อมูลพื้นฐาน</Text>

          {/* ชื่อ */}
          <Text style={styles.label}>ชื่อ</Text>
          <TextInput
            style={[
              styles.input,
              focusedField === "first" && styles.inputFocused,
            ]}
            placeholder="ชื่อ"
            placeholderTextColor={COLORS.textMuted}
            value={firstName}
            onChangeText={setFirstName}
            onFocus={() => setFocusedField("first")}
            onBlur={() => setFocusedField(null)}
          />

          {/* นามสกุล */}
          <Text style={styles.label}>นามสกุล</Text>
          <TextInput
            style={[
              styles.input,
              focusedField === "last" && styles.inputFocused,
            ]}
            placeholder="นามสกุล"
            placeholderTextColor={COLORS.textMuted}
            value={lastName}
            onChangeText={setLastName}
            onFocus={() => setFocusedField("last")}
            onBlur={() => setFocusedField(null)}
          />

          {/* อายุ */}
          <Text style={styles.label}>อายุ (ปี)</Text>
          <TextInput
            style={[
              styles.input,
              focusedField === "age" && styles.inputFocused,
            ]}
            placeholder="อายุ"
            placeholderTextColor={COLORS.textMuted}
            value={age}
            onChangeText={setAge}
            keyboardType="numeric"
            onFocus={() => setFocusedField("age")}
            onBlur={() => setFocusedField(null)}
          />

          {/* เพศ */}
          <Text style={styles.label}>เพศ</Text>
          <View style={styles.optionRow}>
            {GENDER_OPTIONS.map((g) => (
              <TouchableOpacity
                key={g}
                style={[
                  styles.optionChip,
                  gender === g && styles.optionChipActive,
                ]}
                onPress={() => setGender(g)}
              >
                <Text
                  style={[
                    styles.optionText,
                    gender === g && styles.optionTextActive,
                  ]}
                >
                  {g}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* ประวัติโรคตา */}
          <Text style={[styles.label, { marginTop: 8 }]}>ประวัติโรคตา</Text>
          <Text style={styles.hintText}>เลือกได้มากกว่า 1 ข้อ</Text>
          <View style={styles.optionGrid}>
            {EYE_HISTORY_OPTIONS.map((item) => (
              <TouchableOpacity
                key={item}
                style={[
                  styles.optionChipFull,
                  eyeHistory.includes(item) && styles.optionChipActive,
                ]}
                onPress={() => toggleEyeHistory(item)}
              >
                <Text
                  style={[
                    styles.optionText,
                    eyeHistory.includes(item) && styles.optionTextActive,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Buttons */}
        <View style={styles.btnGroup}>
          <TouchableOpacity
            style={[styles.btnSave, !isFormValid && styles.btnDisabled]}
            onPress={handleSave}
            disabled={!isFormValid}
          >
            <Text style={styles.btnSaveText}>💾 บันทึกข้อมูล</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.btnStart, !isFormValid && styles.btnDisabled]}
            onPress={handleStartTest}
            disabled={!isFormValid}
          >
            <Text style={styles.btnStartText}>▶ เริ่มการตรวจ</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: Platform.OS === "ios" ? 54 : 44,
    paddingHorizontal: 20,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    backgroundColor: COLORS.bg,
  },
  backBtn: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  backIcon: {
    color: COLORS.text,
    fontSize: 22,
  },
  headerTitle: {
    color: COLORS.text,
    fontSize: 17,
    fontWeight: "700",
  },
  scroll: {
    padding: 20,
    paddingBottom: 40,
  },
  avatarSection: {
    alignItems: "center",
    marginBottom: 20,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.bgCard,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: COLORS.border,
  },
  avatarIcon: {
    fontSize: 36,
  },
  avatarHint: {
    color: COLORS.textSub,
    fontSize: 13,
    marginTop: 8,
  },
  formCard: {
    backgroundColor: COLORS.bgCard,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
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
    paddingHorizontal: 16,
    paddingVertical: 13,
    color: COLORS.text,
    fontSize: 15,
    marginBottom: 14,
  },
  inputFocused: {
    borderColor: COLORS.primary,
  },
  optionRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 14,
  },
  optionGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 6,
  },
  optionChip: {
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.bgInput,
  },
  optionChipFull: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.bgInput,
  },
  optionChipActive: {
    backgroundColor: "#1E3A5F",
    borderColor: COLORS.primary,
  },
  optionText: {
    color: COLORS.textSub,
    fontSize: 13,
    fontWeight: "500",
  },
  optionTextActive: {
    color: COLORS.accent,
    fontWeight: "600",
  },
  hintText: {
    color: COLORS.textMuted,
    fontSize: 12,
    marginBottom: 8,
    marginTop: -4,
  },
  btnGroup: {
    marginTop: 20,
    gap: 12,
  },
  btnSave: {
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: "center",
  },
  btnSaveText: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: "600",
  },
  btnStart: {
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: "center",
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 6,
  },
  btnStartText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: "700",
  },
  btnDisabled: {
    opacity: 0.4,
  },
});
