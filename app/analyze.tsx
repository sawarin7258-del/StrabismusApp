import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { COLORS } from "./styles";

const { width, height } = Dimensions.get("window");

type Phase = "ready" | "recording" | "analyzing";

export default function AnalyzeScreen() {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>("ready");
  const [countdown, setCountdown] = useState(5);

  const pulseAnim = useRef(new Animated.Value(1)).current;
  const ringAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const dotAnims = Array.from(
    { length: 8 },
    () => useRef(new Animated.Value(0)).current,
  );

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, []);

  useEffect(() => {
    if (phase === "recording") {
      // Pulse eye dot
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.3,
            duration: 300,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 300,
            useNativeDriver: true,
          }),
        ]),
      ).start();

      // Countdown
      const interval = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            setPhase("analyzing");
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(interval);
    }

    if (phase === "analyzing") {
      // Ring animation
      Animated.loop(
        Animated.timing(ringAnim, {
          toValue: 1,
          duration: 1200,
          useNativeDriver: true,
        }),
      ).start();

      // Dot stagger animations
      dotAnims.forEach((anim, i) => {
        Animated.loop(
          Animated.sequence([
            Animated.delay(i * 150),
            Animated.timing(anim, {
              toValue: 1,
              duration: 400,
              useNativeDriver: true,
            }),
            Animated.timing(anim, {
              toValue: 0.3,
              duration: 400,
              useNativeDriver: true,
            }),
          ]),
        ).start();
      });

      // Go to result after 3 sec
      const timer = setTimeout(() => {
        const isRisk = Math.random() > 0.5;
        router.push({
          pathname: "/result",
          params: { risk: isRisk ? "1" : "0" },
        });
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [phase]);

  const ringRotate = ringAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  if (phase === "analyzing") {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
        <View style={styles.analyzingContent}>
          {/* Animated ring */}
          <View style={styles.ringWrap}>
            <Animated.View
              style={[
                styles.outerRing,
                { transform: [{ rotate: ringRotate }] },
              ]}
            />
            <View style={styles.dotsWrap}>
              {dotAnims.map((anim, i) => {
                const angle = (i * 360) / 8;
                const rad = (angle * Math.PI) / 180;
                const radius = 60;
                return (
                  <Animated.View
                    key={i}
                    style={[
                      styles.dot,
                      {
                        opacity: anim,
                        left: 75 + radius * Math.cos(rad) - 6,
                        top: 75 + radius * Math.sin(rad) - 6,
                      },
                    ]}
                  />
                );
              })}
            </View>
            <View style={styles.innerRing} />
          </View>

          <Text style={styles.analyzingTitle}>Analyzing...</Text>
          <Text style={styles.analyzingSubtitle}>Please wait</Text>
        </View>
      </View>
    );
  }

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>การตรวจตา</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Camera Viewfinder */}
      <View style={styles.cameraWrap}>
        <View style={styles.cameraView}>
          {/* Corner markers */}
          {["tl", "tr", "bl", "br"].map((c) => (
            <View
              key={c}
              style={[styles.corner, styles[c as keyof typeof styles] as any]}
            />
          ))}

          {/* Eye dot tracker */}
          <Animated.View
            style={[
              styles.eyeDot,
              phase === "recording" && { transform: [{ scale: pulseAnim }] },
            ]}
          />

          {phase === "recording" && (
            <View style={styles.recordingBadge}>
              <View style={styles.recDot} />
              <Text style={styles.recText}>REC · {countdown}s</Text>
            </View>
          )}
        </View>

        <Text style={styles.guideText}>
          {phase === "ready"
            ? "วางดวงตาไว้กลางกรอบ\nให้แสงพอเพียง"
            : `กำลังบันทึก... ${countdown} วินาที`}
        </Text>
      </View>

      {/* Instructions */}
      <View style={styles.instructionCard}>
        {[
          "ให้กล้องอยู่ระดับสายตา",
          "แสงสว่างเพียงพอ",
          "ไม่กระพริบตาระหว่างบันทึก",
        ].map((tip, i) => (
          <View key={i} style={styles.tipRow}>
            <View style={styles.tipDot} />
            <Text style={styles.tipText}>{tip}</Text>
          </View>
        ))}
        <Text style={styles.recordLabel}>Recording {countdown} seconds</Text>
      </View>

      {/* Start Button */}
      {phase === "ready" && (
        <View style={styles.bottomBar}>
          <TouchableOpacity
            style={styles.btnStartTest}
            onPress={() => {
              setCountdown(5);
              setPhase("recording");
            }}
            activeOpacity={0.85}
          >
            <Text style={styles.btnStartTestText}>▶ Start Test</Text>
          </TouchableOpacity>
        </View>
      )}
    </Animated.View>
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
  cameraWrap: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  cameraView: {
    width: width - 48,
    height: (width - 48) * 1.1,
    backgroundColor: "#050A14",
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    borderWidth: 1,
    borderColor: COLORS.border,
    position: "relative",
  },
  corner: {
    position: "absolute",
    width: 24,
    height: 24,
    borderColor: COLORS.primary,
  },
  tl: { top: 16, left: 16, borderTopWidth: 2, borderLeftWidth: 2 },
  tr: { top: 16, right: 16, borderTopWidth: 2, borderRightWidth: 2 },
  bl: { bottom: 16, left: 16, borderBottomWidth: 2, borderLeftWidth: 2 },
  br: { bottom: 16, right: 16, borderBottomWidth: 2, borderRightWidth: 2 },
  eyeDot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.bgCard,
    borderWidth: 3,
    borderColor: COLORS.primary,
  },
  recordingBadge: {
    position: "absolute",
    top: 16,
    right: 50,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(239,68,68,0.2)",
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: COLORS.red,
  },
  recDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.red,
    marginRight: 6,
  },
  recText: { color: COLORS.red, fontSize: 12, fontWeight: "700" },
  guideText: {
    color: COLORS.textSub,
    fontSize: 14,
    textAlign: "center",
    marginTop: 16,
    lineHeight: 22,
  },
  instructionCard: {
    backgroundColor: COLORS.bgCard,
    marginHorizontal: 24,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 16,
  },
  tipRow: { flexDirection: "row", alignItems: "center", marginBottom: 8 },
  tipDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.primary,
    marginRight: 10,
  },
  tipText: { color: COLORS.textSub, fontSize: 13 },
  recordLabel: {
    color: COLORS.textMuted,
    fontSize: 12,
    textAlign: "center",
    marginTop: 8,
  },
  bottomBar: {
    padding: 24,
    paddingBottom: Platform.OS === "ios" ? 36 : 24,
  },
  btnStartTest: {
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: "center",
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  btnStartTestText: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  // Analyzing
  analyzingContent: { flex: 1, alignItems: "center", justifyContent: "center" },
  ringWrap: {
    width: 150,
    height: 150,
    position: "relative",
    marginBottom: 32,
  },
  outerRing: {
    position: "absolute",
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 2,
    borderColor: COLORS.accent,
    borderTopColor: "transparent",
    borderRightColor: "transparent",
  },
  innerRing: {
    position: "absolute",
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    top: 35,
    left: 35,
  },
  dotsWrap: {
    position: "absolute",
    width: 150,
    height: 150,
  },
  dot: {
    position: "absolute",
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: COLORS.accent,
  },
  analyzingTitle: {
    color: COLORS.text,
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 8,
  },
  analyzingSubtitle: {
    color: COLORS.textSub,
    fontSize: 16,
  },
});
