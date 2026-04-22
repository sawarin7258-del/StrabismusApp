import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { COLORS } from "./styles";

interface HistoryItem {
  id: string;
  date: string;
  result: "normal" | "risk";
  confidence: number;
  name: string;
}

const MOCK_HISTORY: HistoryItem[] = [
  {
    id: "1",
    date: "22 เม.ย. 2567",
    result: "normal",
    confidence: 91,
    name: "สาวริน บุตร",
  },
  {
    id: "2",
    date: "15 มี.ค. 2567",
    result: "risk",
    confidence: 78,
    name: "สาวริน บุตร",
  },
  {
    id: "3",
    date: "1 ก.พ. 2567",
    result: "normal",
    confidence: 88,
    name: "สาวริน บุตร",
  },
  {
    id: "4",
    date: "10 ม.ค. 2567",
    result: "normal",
    confidence: 95,
    name: "ธนวัฒน์ ใจดี",
  },
];

export default function HistoryScreen() {
  const router = useRouter();
  const [filter, setFilter] = useState<"all" | "normal" | "risk">("all");

  const filtered = MOCK_HISTORY.filter(
    (h) => filter === "all" || h.result === filter,
  );

  const normalCount = MOCK_HISTORY.filter((h) => h.result === "normal").length;
  const riskCount = MOCK_HISTORY.filter((h) => h.result === "risk").length;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Test history</Text>
        <TouchableOpacity onPress={() => router.push("/knowledge")}>
          <Text style={styles.knowledgeIcon}>📚</Text>
        </TouchableOpacity>
      </View>

      {/* Stats */}
      <View style={styles.statsRow}>
        <View style={[styles.statCard, { borderColor: "#0D3020" }]}>
          <Text style={[styles.statNum, { color: COLORS.green }]}>
            {normalCount}
          </Text>
          <Text style={styles.statLabel}>ปกติ</Text>
        </View>
        <View style={[styles.statCard, { borderColor: "#3A1010" }]}>
          <Text style={[styles.statNum, { color: COLORS.red }]}>
            {riskCount}
          </Text>
          <Text style={styles.statLabel}>เสี่ยง</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={[styles.statNum, { color: COLORS.accent }]}>
            {MOCK_HISTORY.length}
          </Text>
          <Text style={styles.statLabel}>ทั้งหมด</Text>
        </View>
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterRow}>
        {(["all", "normal", "risk"] as const).map((f) => (
          <TouchableOpacity
            key={f}
            style={[styles.filterBtn, filter === f && styles.filterBtnActive]}
            onPress={() => setFilter(f)}
          >
            <Text
              style={[
                styles.filterText,
                filter === f && styles.filterTextActive,
              ]}
            >
              {f === "all" ? "ทั้งหมด" : f === "normal" ? "ปกติ" : "เสี่ยง"}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* History List */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyWrap}>
            <Text style={styles.emptyIcon}>📋</Text>
            <Text style={styles.emptyText}>ยังไม่มีประวัติการตรวจ</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View
            style={[
              styles.historyCard,
              {
                borderLeftColor:
                  item.result === "normal" ? COLORS.green : COLORS.red,
              },
            ]}
          >
            <View style={styles.historyLeft}>
              <Text
                style={[
                  styles.historyResult,
                  {
                    color: item.result === "normal" ? COLORS.green : COLORS.red,
                  },
                ]}
              >
                {item.result === "normal" ? "✓ ปกติ" : "⚠ เสี่ยง"}
              </Text>
              <Text style={styles.historyName}>{item.name}</Text>
              <Text style={styles.historyDate}>{item.date}</Text>
            </View>
            <View style={styles.historyRight}>
              <Text
                style={[
                  styles.historyConfidence,
                  {
                    color: item.result === "normal" ? COLORS.green : COLORS.red,
                  },
                ]}
              >
                {item.confidence}%
              </Text>
              <Text style={styles.historyAI}>AI Score</Text>
            </View>
          </View>
        )}
      />

      {/* Knowledge Button */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.btnKnowledge}
          onPress={() => router.push("/knowledge")}
        >
          <Text style={styles.btnKnowledgeText}>📚 ความรู้เรื่องตาเข</Text>
        </TouchableOpacity>
      </View>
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
  headerTitle: { color: COLORS.text, fontSize: 18, fontWeight: "800" },
  knowledgeIcon: { fontSize: 22 },
  statsRow: {
    flexDirection: "row",
    padding: 16,
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.bgCard,
    borderRadius: 14,
    padding: 14,
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  statNum: { fontSize: 28, fontWeight: "800", marginBottom: 2 },
  statLabel: { color: COLORS.textMuted, fontSize: 12 },
  filterRow: {
    flexDirection: "row",
    paddingHorizontal: 16,
    gap: 8,
    marginBottom: 6,
  },
  filterBtn: {
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.bgCard,
  },
  filterBtnActive: { backgroundColor: "#1E3A5F", borderColor: COLORS.primary },
  filterText: { color: COLORS.textMuted, fontSize: 13, fontWeight: "500" },
  filterTextActive: { color: COLORS.accent, fontWeight: "600" },
  listContent: { paddingHorizontal: 16, paddingBottom: 100 },
  historyCard: {
    flexDirection: "row",
    backgroundColor: COLORS.bgCard,
    borderRadius: 14,
    padding: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderLeftWidth: 4,
  },
  historyLeft: { flex: 1 },
  historyResult: { fontSize: 15, fontWeight: "700", marginBottom: 4 },
  historyName: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: "500",
    marginBottom: 2,
  },
  historyDate: { color: COLORS.textMuted, fontSize: 12 },
  historyRight: { alignItems: "flex-end", justifyContent: "center" },
  historyConfidence: { fontSize: 22, fontWeight: "800" },
  historyAI: { color: COLORS.textMuted, fontSize: 11, marginTop: 2 },
  emptyWrap: { alignItems: "center", paddingVertical: 60 },
  emptyIcon: { fontSize: 44, marginBottom: 12 },
  emptyText: { color: COLORS.textSub, fontSize: 15 },
  bottomBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    paddingBottom: Platform.OS === "ios" ? 32 : 16,
    backgroundColor: COLORS.bg,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  btnKnowledge: {
    borderWidth: 1.5,
    borderColor: COLORS.accent,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
  },
  btnKnowledgeText: { color: COLORS.accent, fontSize: 15, fontWeight: "600" },
});
