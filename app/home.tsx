import { useRouter } from "expo-router";
import React, { useEffect, useRef } from "react";
import {
  Animated,
  Dimensions,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { COLORS } from "./styles";

const { width, height } = Dimensions.get("window");

export default function HomeScreen() {
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 900,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 6,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 700,
        useNativeDriver: true,
      }),
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.12,
          duration: 1400,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1400,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />

      {/* Background circles */}
      <View style={styles.bgCircle1} />
      <View style={styles.bgCircle2} />

      <Animated.View
        style={[
          styles.content,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
        ]}
      >
        {/* Eye Icon */}
        <Animated.View
          style={[styles.iconWrap, { transform: [{ scale: scaleAnim }] }]}
        >
          <Animated.View
            style={[styles.iconPulse, { transform: [{ scale: pulseAnim }] }]}
          />
          <Text style={styles.eyeIcon}>👁</Text>
        </Animated.View>

        <Text style={styles.appName}>Strabismus</Text>
        <Text style={styles.appSub}>Screening</Text>
        <Text style={styles.desc}>
          ระบบคัดกรองภาวะตาเขด้วย{"\n"}ปัญญาประดิษฐ์
        </Text>

        {/* Buttons */}
        <View style={styles.btnGroup}>
          <TouchableOpacity
            style={styles.btnStart}
            activeOpacity={0.85}
            onPress={() =>
              router.push({ pathname: "/login", params: { mode: "general" } })
            }
          >
            <Text style={styles.btnStartText}>Start</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.btnSchool}
            activeOpacity={0.85}
            onPress={() =>
              router.push({ pathname: "/login", params: { mode: "school" } })
            }
          >
            <Text style={styles.btnSchoolText}>🏫 School Mode</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>

      <Text style={styles.version}>v1.0.0</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
    alignItems: "center",
    justifyContent: "center",
  },
  bgCircle1: {
    position: "absolute",
    width: 340,
    height: 340,
    borderRadius: 170,
    backgroundColor: COLORS.primary,
    opacity: 0.05,
    top: -80,
    left: -80,
  },
  bgCircle2: {
    position: "absolute",
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: COLORS.accent,
    opacity: 0.04,
    bottom: 60,
    right: -60,
  },
  content: {
    alignItems: "center",
    paddingHorizontal: 32,
    width: "100%",
  },
  iconWrap: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: COLORS.bgCard,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 28,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 10,
  },
  iconPulse: {
    position: "absolute",
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    opacity: 0.3,
  },
  eyeIcon: {
    fontSize: 50,
  },
  appName: {
    fontSize: 32,
    fontWeight: "800",
    color: COLORS.text,
    letterSpacing: -0.5,
  },
  appSub: {
    fontSize: 20,
    fontWeight: "300",
    color: COLORS.accent,
    letterSpacing: 4,
    marginBottom: 16,
    textTransform: "uppercase",
  },
  desc: {
    color: COLORS.textSub,
    fontSize: 15,
    textAlign: "center",
    lineHeight: 24,
    marginBottom: 44,
  },
  btnGroup: {
    width: "100%",
    gap: 12,
  },
  btnStart: {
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
  btnStartText: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: "700",
    letterSpacing: 1,
  },
  btnSchool: {
    borderWidth: 1.5,
    borderColor: COLORS.orange,
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: "center",
  },
  btnSchoolText: {
    color: COLORS.orange,
    fontSize: 16,
    fontWeight: "600",
  },
  version: {
    position: "absolute",
    bottom: 28,
    color: COLORS.textMuted,
    fontSize: 12,
  },
});
