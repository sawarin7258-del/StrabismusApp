import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useRef } from "react";
import {
  Animated,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { COLORS } from "./styles";

export default function ResultScreen() {
  const router = useRouter();
  const { risk } = useLocalSearchParams<{ risk: string }>();
  const isRisk = risk === "1";

  const confidence = isRisk ? 78 : 91;

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.7)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 5,
        useNativeDriver: true,
      }),
    ]).start();

    Animated.timing(progressAnim, {
      toValue: confidence / 100,
      duration: 1200,
      delay: 400,
      useNativeDriver: false,
    }).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 1600,
          useNativeDriver: true,
        }),
        Animated.timing(glowAnim, {
          toValue: 0,
          duration: 1600,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, []);

  const resultColor = isRisk ? COLORS.red : COLORS.green;
  const resultBg = isRisk ? "#1A0808" : "#071A10";
  const resultBorderColor = isRisk ? "#3A1010" : "#0D3020";

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0%", "100%"],
  });

  const glowOpacity = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.7],
  });

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />

      {/* Header */}
      <View style={styles.header}>
        <Text style={[styles.headerLabel, { color: resultColor }]}>
          {isRisk ? "⚠  Results At Risk" : "✓  Results: Normal"}
        </Text>
      </View>

      <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
        {/* Main Result Card */}
        <Animated.View
          style={[
            styles.resultCard,
            {
              backgroundColor: resultBg,
              borderColor: resultBorderColor,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          <Animated.View
            style={[
              styles.resultGlow,
              { backgroundColor: resultColor, opacity: glowOpacity },
            ]}
          />

          <Text style={[styles.resultEmoji, { color: resultColor }]}>
            {isRisk ? "⚠" : "✓"}
          </Text>
          <Text style={[styles.resultThai, { color: resultColor }]}>
            {isRisk ? "เสี่ยง" : "ปกติ"}
          </Text>
          <Text style={[styles.resultEn, { color: resultColor }]}>
            {isRisk ? "At Risk" : "Normal"}
          </Text>

          <Text style={styles.resultDesc}>
            {isRisk
              ? "พบความผิดปกติที่อาจบ่งชี้\nภาวะตาเข กรุณาพบแพทย์"
              : "ไม่พบความผิดปกติ\nความสมดุลของดวงตาอยู่ในเกณฑ์ปกติ"}
          </Text>

          {/* AI Confidence */}
          <View style={styles.confidenceWrap}>
            <View style={styles.confidenceHeader}>
              <Text style={styles.confidenceLabel}>ความแม่นยำของ AI</Text>
              <Text style={[styles.confidencePct, { color: resultColor }]}>
                {confidence}%
              </Text>
            </View>
            <View style={styles.progressBg}>
              <Animated.View
                style={[
                  styles.progressBar,
                  { width: progressWidth, backgroundColor: resultColor },
                ]}
              />
            </View>
          </View>
        </Animated.View>

        {/* Date/Time */}
        <View style={styles.metaRow}>
          <Text style={styles.metaText}>
            🕐{" "}
            {new Date().toLocaleDateString("th-TH", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </Text>
        </View>

        {/* Recommendation */}
        <View style={styles.recommendCard}>
          <Text style={styles.recommendTitle}>
            {isRisk ? "📋 คำแนะนำ" : "💡 คำแนะนำ"}
          </Text>
          <Text style={styles.recommendText}>
            {isRisk
              ? "ควรพบจักษุแพทย์เพื่อการตรวจวินิจฉัยอย่างละเอียด ไม่ควรละเลยอาการ"
              : "ควรตรวจตาอีกครั้งในอีก 1 ปี หรือหากมีอาการผิดปกติให้พบแพทย์ทันที"}
          </Text>
        </View>

        {/* Action Buttons */}
        <View style={styles.btnGroup}>
          <TouchableOpacity
            style={[styles.btnSave, { borderColor: resultColor }]}
            onPress={() => router.push("/history")}
          >
            <Text style={[styles.btnSaveText, { color: resultColor }]}>
              💾 Save Result
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.btnRetest}
            onPress={() => router.push("/analyze")}
          >
            <Text style={styles.btnRetestText}>🔄 Retest</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: {
    paddingTop: Platform.OS === "ios" ? 58 : 48,
    paddingHorizontal: 24,
    paddingBottom: 16,
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerLabel: { fontSize: 18, fontWeight: "800", letterSpacing: 0.5 },
  content: { flex: 1, padding: 24 },
  resultCard: {
    borderRadius: 24,
    padding: 28,
    alignItems: "center",
    borderWidth: 1,
    marginBottom: 14,
    overflow: "hidden",
    position: "relative",
  },
  resultGlow: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 100,
    top: -80,
    alignSelf: "center",
    filter: [{ blur: 40 }],
  } as any,
  resultEmoji: { fontSize: 40, marginBottom: 8 },
  resultThai: {
    fontSize: 42,
    fontWeight: "900",
    letterSpacing: -1,
    marginBottom: 4,
  },
  resultEn: {
    fontSize: 16,
    fontWeight: "300",
    letterSpacing: 3,
    textTransform: "uppercase",
    marginBottom: 14,
    opacity: 0.8,
  },
  resultDesc: {
    color: COLORS.textSub,
    fontSize: 14,
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 20,
  },
  confidenceWrap: { width: "100%" },
  confidenceHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  confidenceLabel: { color: COLORS.textMuted, fontSize: 12 },
  confidencePct: { fontSize: 14, fontWeight: "700" },
  progressBg: {
    width: "100%",
    height: 6,
    backgroundColor: COLORS.bgInput,
    borderRadius: 3,
    overflow: "hidden",
  },
  progressBar: { height: 6, borderRadius: 3 },
  metaRow: { alignItems: "center", marginBottom: 14 },
  metaText: { color: COLORS.textMuted, fontSize: 13 },
  recommendCard: {
    backgroundColor: COLORS.bgCard,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 20,
  },
  recommendTitle: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 8,
  },
  recommendText: { color: COLORS.textSub, fontSize: 13, lineHeight: 20 },
  btnGroup: { flexDirection: "row", gap: 12 },
  btnSave: {
    flex: 1,
    borderWidth: 1.5,
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: "center",
  },
  btnSaveText: { fontSize: 15, fontWeight: "600" },
  btnRetest: {
    flex: 1,
    backgroundColor: COLORS.bgCard,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: "center",
  },
  btnRetestText: { color: COLORS.textSub, fontSize: 15, fontWeight: "600" },
});
