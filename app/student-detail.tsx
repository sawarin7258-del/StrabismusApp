import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import {
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { COLORS } from "./styles";

export default function StudentDetailScreen() {
  const router = useRouter();
  const { id, name, grade } = useLocalSearchParams<{
    id: string;
    name: string;
    grade: string;
  }>();

  // Mock data
  const student = {
    id,
    name: name || "ไม่ระบุชื่อ",
    grade: grade || "-",
    school: "โรงเรียนตัวอย่าง",
    age: "9",
    gender: "หญิง",
    eyeHistory: ["ไม่มีประวัติโรคตา"],
    lastTest: "15 มี.ค. 2567",
    lastResult: "ปกติ",
  };

  const hasFullData = student.age && student.gender;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>ข้อมูลนักเรียน</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarIcon}>
              {student.gender === "ชาย" ? "👦" : "👧"}
            </Text>
          </View>
          <Text style={styles.studentName}>{student.name}</Text>
          <View style={styles.gradeBadge}>
            <Text style={styles.gradeBadgeText}>{student.grade}</Text>
          </View>
          <Text style={styles.schoolText}>🏫 {student.school}</Text>
        </View>

        {/* Info Grid */}
        <View style={styles.infoCard}>
          <Text style={styles.sectionTitle}>ข้อมูลพื้นฐาน</Text>

          <View style={styles.infoGrid}>
            {[
              { label: "อายุ", value: `${student.age} ปี` },
              { label: "เพศ", value: student.gender },
              { label: "ระดับการศึกษา", value: student.grade },
              { label: "โรงเรียน", value: student.school },
            ].map((item) => (
              <View key={item.label} style={styles.infoItem}>
                <Text style={styles.infoLabel}>{item.label}</Text>
                <Text style={styles.infoValue}>{item.value}</Text>
              </View>
            ))}
          </View>

          <View style={styles.divider} />

          <Text style={[styles.sectionTitle, { marginTop: 0 }]}>
            ประวัติโรคตา
          </Text>
          <View style={styles.tagRow}>
            {student.eyeHistory.map((h) => (
              <View key={h} style={styles.tag}>
                <Text style={styles.tagText}>{h}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Last Test */}
        <View style={styles.lastTestCard}>
          <Text style={styles.lastTestTitle}>ผลการตรวจล่าสุด</Text>
          <View style={styles.lastTestRow}>
            <Text style={styles.lastTestDate}>{student.lastTest}</Text>
            <View
              style={[
                styles.resultBadge,
                {
                  backgroundColor:
                    student.lastResult === "ปกติ" ? "#0D3326" : "#3A1A1A",
                },
              ]}
            >
              <Text
                style={[
                  styles.resultBadgeText,
                  {
                    color:
                      student.lastResult === "ปกติ" ? COLORS.green : COLORS.red,
                  },
                ]}
              >
                {student.lastResult === "ปกติ" ? "✓ ปกติ" : "⚠ เสี่ยง"}
              </Text>
            </View>
          </View>
        </View>

        {/* Buttons */}
        <View style={styles.btnGroup}>
          {!hasFullData && (
            <TouchableOpacity
              style={styles.btnEdit}
              onPress={() => alert("เปิดหน้าแก้ไขข้อมูล")}
            >
              <Text style={styles.btnEditText}>✏️ แก้ไขข้อมูล</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity
            style={styles.btnStart}
            onPress={() => router.push("/analyze")}
          >
            <Text style={styles.btnStartText}>▶ เริ่มการตรวจ</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.btnHistory}
            onPress={() => router.push("/history")}
          >
            <Text style={styles.btnHistoryText}>📋 ประวัติการตรวจ</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: Platform.OS === "ios" ? 54 : 44,
    paddingHorizontal: 20,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  backBtn: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  backIcon: { color: COLORS.text, fontSize: 22 },
  headerTitle: { color: COLORS.text, fontSize: 17, fontWeight: "700" },
  scroll: { padding: 20, paddingBottom: 40 },
  profileCard: {
    backgroundColor: COLORS.bgCard,
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 16,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.bgInput,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
    borderWidth: 2,
    borderColor: COLORS.border,
  },
  avatarIcon: { fontSize: 38 },
  studentName: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 8,
  },
  gradeBadge: {
    backgroundColor: "#1E3A5F",
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: COLORS.primary,
    marginBottom: 8,
  },
  gradeBadgeText: { color: COLORS.accent, fontSize: 13, fontWeight: "600" },
  schoolText: { color: COLORS.textSub, fontSize: 13 },
  infoCard: {
    backgroundColor: COLORS.bgCard,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 16,
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 14,
  },
  infoGrid: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
  infoItem: {
    width: "46%",
    backgroundColor: COLORS.bgInput,
    borderRadius: 12,
    padding: 12,
  },
  infoLabel: { color: COLORS.textMuted, fontSize: 12, marginBottom: 4 },
  infoValue: { color: COLORS.text, fontSize: 14, fontWeight: "600" },
  divider: { height: 1, backgroundColor: COLORS.border, marginVertical: 16 },
  tagRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  tag: {
    backgroundColor: COLORS.bgInput,
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  tagText: { color: COLORS.textSub, fontSize: 13 },
  lastTestCard: {
    backgroundColor: COLORS.bgCard,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 20,
  },
  lastTestTitle: { color: COLORS.textSub, fontSize: 13, marginBottom: 10 },
  lastTestRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  lastTestDate: { color: COLORS.text, fontSize: 15, fontWeight: "600" },
  resultBadge: {
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  resultBadgeText: { fontSize: 13, fontWeight: "700" },
  btnGroup: { gap: 12 },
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
  btnStartText: { color: COLORS.white, fontSize: 16, fontWeight: "700" },
  btnEdit: {
    borderWidth: 1.5,
    borderColor: COLORS.accent,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
  },
  btnEditText: { color: COLORS.accent, fontSize: 15, fontWeight: "600" },
  btnHistory: {
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
  },
  btnHistoryText: { color: COLORS.textSub, fontSize: 15, fontWeight: "600" },
});
