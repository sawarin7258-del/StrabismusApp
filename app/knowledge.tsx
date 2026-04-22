import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { COLORS } from "./styles";

interface Article {
  id: string;
  icon: string;
  title: string;
  summary: string;
  content: string;
  tag: string;
}

const ARTICLES: Article[] = [
  {
    id: "1",
    icon: "👁",
    title: "ตาเขคืออะไร?",
    summary: "ภาวะที่ดวงตาทั้งสองข้างไม่อยู่ในแนวเดียวกัน",
    content:
      "ตาเข (Strabismus) เป็นภาวะที่ดวงตาทั้งสองข้างไม่อยู่ในแนวเดียวกัน ดวงตาข้างหนึ่งอาจมองตรงในขณะที่อีกข้างหนึ่งมองไปทางอื่น พบได้ในเด็กและผู้ใหญ่",
    tag: "ความรู้พื้นฐาน",
  },
  {
    id: "2",
    icon: "⚠️",
    title: "สัญญาณเตือนที่ควรระวัง",
    summary: "อาการที่บ่งบอกว่าอาจมีภาวะตาเข",
    content:
      "สัญญาณที่ควรระวัง ได้แก่ ดวงตาไม่เคลื่อนไหวพร้อมกัน, หลับตาข้างหนึ่งในที่สว่าง, เห็นภาพซ้อน, เอียงหัวเพื่อมอง และสายตาผิดปกติในเด็กอายุต่ำกว่า 4 ปี",
    tag: "อาการ",
  },
  {
    id: "3",
    icon: "🏥",
    title: "การรักษาตาเข",
    summary: "วิธีการรักษาและแนวทางการดูแล",
    content:
      "การรักษาตาเขมีหลายวิธี เช่น การปิดตาข้างดี การสวมแว่นตา การบำบัดด้วยแสง และการผ่าตัด การรักษาเร็วในเด็กมีผลดีมาก ควรพบจักษุแพทย์เพื่อวางแผนการรักษาที่เหมาะสม",
    tag: "การรักษา",
  },
  {
    id: "4",
    icon: "🔬",
    title: "AI กับการคัดกรองตาเข",
    summary: "เทคโนโลยี AI ช่วยในการตรวจคัดกรองได้อย่างไร",
    content:
      "ปัจจุบันมีการนำ AI มาช่วยวิเคราะห์ภาพดวงตาเพื่อตรวจหาภาวะตาเข โดยสามารถตรวจจับการเบี่ยงเบนของตาได้อย่างแม่นยำสูง ช่วยให้การคัดกรองทำได้ง่ายและรวดเร็วมากขึ้น",
    tag: "เทคโนโลยี",
  },
  {
    id: "5",
    icon: "👶",
    title: "ตาเขในเด็ก",
    summary: "ความสำคัญของการตรวจคัดกรองตั้งแต่เนิ่นๆ",
    content:
      "เด็กที่มีภาวะตาเขควรได้รับการวินิจฉัยและรักษาตั้งแต่อายุยังน้อย เพราะหากปล่อยทิ้งไว้อาจทำให้เกิดตาขี้เกียจและการมองเห็นแย่ลงอย่างถาวร แนะนำตรวจตาครั้งแรกก่อนอายุ 3 ปี",
    tag: "เด็ก",
  },
];

export default function KnowledgeScreen() {
  const router = useRouter();
  const [expanded, setExpanded] = useState<string | null>(null);

  const TAG_COLORS: Record<string, string> = {
    ความรู้พื้นฐาน: COLORS.primary,
    อาการ: COLORS.red,
    การรักษา: COLORS.green,
    เทคโนโลยี: COLORS.accent,
    เด็ก: COLORS.orange,
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Basic knowledge</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Hero */}
        <View style={styles.heroCard}>
          <Text style={styles.heroIcon}>👁</Text>
          <Text style={styles.heroTitle}>ความรู้เรื่องตาเข</Text>
          <Text style={styles.heroSubtitle}>Strabismus Education</Text>
          <Text style={styles.heroDesc}>
            เรียนรู้เกี่ยวกับภาวะตาเข สัญญาณเตือน และวิธีการดูแลรักษา
          </Text>
        </View>

        {/* Articles */}
        {ARTICLES.map((article) => (
          <TouchableOpacity
            key={article.id}
            style={styles.articleCard}
            onPress={() =>
              setExpanded(expanded === article.id ? null : article.id)
            }
            activeOpacity={0.85}
          >
            <View style={styles.articleHeader}>
              <Text style={styles.articleIcon}>{article.icon}</Text>
              <View style={styles.articleMeta}>
                <View
                  style={[
                    styles.tag,
                    {
                      backgroundColor: `${TAG_COLORS[article.tag]}20`,
                      borderColor: `${TAG_COLORS[article.tag]}40`,
                    },
                  ]}
                >
                  <Text
                    style={[styles.tagText, { color: TAG_COLORS[article.tag] }]}
                  >
                    {article.tag}
                  </Text>
                </View>
                <Text style={styles.articleTitle}>{article.title}</Text>
                <Text style={styles.articleSummary}>{article.summary}</Text>
              </View>
              <Text
                style={[
                  styles.chevron,
                  expanded === article.id && styles.chevronOpen,
                ]}
              >
                ›
              </Text>
            </View>

            {expanded === article.id && (
              <View style={styles.articleBody}>
                <View style={styles.divider} />
                <Text style={styles.articleContent}>{article.content}</Text>
              </View>
            )}
          </TouchableOpacity>
        ))}

        {/* CTA */}
        <View style={styles.ctaCard}>
          <Text style={styles.ctaTitle}>พบความผิดปกติ?</Text>
          <Text style={styles.ctaText}>ทำการตรวจคัดกรองด้วย AI ของเรา</Text>
          <TouchableOpacity
            style={styles.ctaBtn}
            onPress={() => router.push("/analyze")}
          >
            <Text style={styles.ctaBtnText}>▶ เริ่มการตรวจ</Text>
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
  headerTitle: { color: COLORS.text, fontSize: 18, fontWeight: "800" },
  scroll: { padding: 20, paddingBottom: 40 },
  heroCard: {
    backgroundColor: COLORS.bgCard,
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 20,
    borderTopColor: COLORS.primary,
    borderTopWidth: 2,
  },
  heroIcon: { fontSize: 44, marginBottom: 10 },
  heroTitle: {
    color: COLORS.text,
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 4,
  },
  heroSubtitle: {
    color: COLORS.accent,
    fontSize: 13,
    letterSpacing: 3,
    textTransform: "uppercase",
    marginBottom: 10,
  },
  heroDesc: {
    color: COLORS.textSub,
    fontSize: 14,
    textAlign: "center",
    lineHeight: 22,
  },
  articleCard: {
    backgroundColor: COLORS.bgCard,
    borderRadius: 16,
    padding: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  articleHeader: { flexDirection: "row", alignItems: "flex-start" },
  articleIcon: { fontSize: 28, marginRight: 12, marginTop: 2 },
  articleMeta: { flex: 1 },
  tag: {
    alignSelf: "flex-start",
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 3,
    marginBottom: 6,
  },
  tagText: { fontSize: 11, fontWeight: "600" },
  articleTitle: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 4,
  },
  articleSummary: { color: COLORS.textSub, fontSize: 13, lineHeight: 18 },
  chevron: {
    color: COLORS.textMuted,
    fontSize: 24,
    transform: [{ rotate: "0deg" }],
  },
  chevronOpen: { transform: [{ rotate: "90deg" }] },
  articleBody: { marginTop: 12 },
  divider: { height: 1, backgroundColor: COLORS.border, marginBottom: 12 },
  articleContent: { color: COLORS.textSub, fontSize: 14, lineHeight: 22 },
  ctaCard: {
    backgroundColor: "#0F1E38",
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.primary,
    marginTop: 10,
  },
  ctaTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 6,
  },
  ctaText: { color: COLORS.textSub, fontSize: 14, marginBottom: 16 },
  ctaBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingVertical: 13,
    paddingHorizontal: 32,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 6,
  },
  ctaBtnText: { color: COLORS.white, fontSize: 15, fontWeight: "700" },
});
