import { Document, Page, View, Text, StyleSheet } from "@react-pdf/renderer"
import type { ResumeData } from "./template1"

const BLUE = "#1170CD"
const INK = "#15181F"
const MUTED = "#6B7280"
const RULE = "#D8DCE6"

const styles = StyleSheet.create({
  page: { padding: 30, fontSize: 9.2, color: INK, fontFamily: "Helvetica" },
  name: { fontSize: 20, fontWeight: 700, textTransform: "uppercase" },
  headline: { fontSize: 10, fontWeight: 700, color: BLUE, textTransform: "uppercase", marginTop: 3 },
  tagline: { fontSize: 8.3, color: MUTED, marginTop: 1 },
  contact: { fontSize: 8, color: MUTED, marginTop: 4 },
  rule: { height: 2.5, backgroundColor: BLUE, marginTop: 6 },
  section: { marginTop: 7 },
  sectionHeaderRow: { flexDirection: "row", alignItems: "center", marginBottom: 4 },
  sectionTitle: { fontSize: 8.6, fontWeight: 700, color: BLUE, textTransform: "uppercase", marginRight: 6 },
  sectionRule: { flex: 1, height: 1, backgroundColor: RULE },
  bulletRow: { flexDirection: "row", marginBottom: 1.5 },
  bulletDot: { width: 8, color: BLUE },
  bulletText: { flex: 1, lineHeight: 1.22 },
  skillsRow: { flexDirection: "row", flexWrap: "wrap" },
  skillItem: { marginRight: 7, marginBottom: 2 },
  jobTitle: { fontSize: 10, fontWeight: 700 },
  jobMeta: { fontSize: 8, color: MUTED, marginTop: 0.5, marginBottom: 2 },
  bodyText: { lineHeight: 1.22 },
})

function splitSkills(raw: string): string[] {
  return raw.split(/[\n,;•]+/).map((s) => s.trim()).filter(Boolean)
}

function joinMeta(parts: (string | undefined)[], sep = "   •   ") {
  return parts.filter(Boolean).join(sep)
}

function SectionHeader({ title }: { title: string }) {
  return (
    <View style={styles.sectionHeaderRow}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.sectionRule} />
    </View>
  )
}

export default function Template2PDF({ data }: { data: ResumeData }) {
  const skills = data.skills ? splitSkills(data.skills) : []
  const contactLine = joinMeta([data.location, data.phone, data.email], "   |   ")
  const linksLine = (data.links ?? []).filter(Boolean).join("   |   ")
  const hasStructuredJobs = (data.experience?.length ?? 0) > 0
  const highlights = data.highlights ?? []

  return (
    <Document>
      <Page size="LETTER" style={styles.page}>
        <View>
          <Text style={styles.name}>{data.fullName}</Text>
          {data.headline && <Text style={styles.headline}>{data.headline}</Text>}
          {data.tagline && <Text style={styles.tagline}>{data.tagline}</Text>}
          {contactLine && <Text style={styles.contact}>{contactLine}</Text>}
          {linksLine && <Text style={[styles.contact, { marginTop: 1 }]}>{linksLine}</Text>}
          <View style={styles.rule} />
        </View>

        {data.summary?.trim() && (
          <View style={styles.section}>
            <SectionHeader title="Profile" />
            <Text style={styles.bodyText}>{data.summary.trim()}</Text>
          </View>
        )}

        {skills.length > 0 && (
          <View style={styles.section}>
            <SectionHeader title="Technical Skills" />
            <View style={styles.skillsRow}>
              {skills.map((s, i) => (
                <Text key={i} style={styles.skillItem}>
                  {s}{i < skills.length - 1 ? "  •" : ""}
                </Text>
              ))}
            </View>
          </View>
        )}

        {hasStructuredJobs ? (
          <View style={styles.section}>
            <SectionHeader title="Experience" />
            {data.experience!.map((job, i) => (
              <View key={i} style={{ marginBottom: 4 }}>
                <Text style={styles.jobTitle}>
                  {job.title}
                  {job.company ? `  |  ${job.company}` : ""}
                </Text>
                {joinMeta([job.location, job.period]) && (
                  <Text style={styles.jobMeta}>{joinMeta([job.location, job.period])}</Text>
                )}
                {job.bullets.map((b, bi) => (
                  <View key={bi} style={styles.bulletRow}>
                    <Text style={styles.bulletDot}>•</Text>
                    <Text style={styles.bulletText}>{b}</Text>
                  </View>
                ))}
              </View>
            ))}
          </View>
        ) : (
          <>
            {highlights.length > 0 && (
              <View style={styles.section}>
                <SectionHeader title="Highlights" />
                {highlights.map((h, i) => (
                  <View key={i} style={styles.bulletRow}>
                    <Text style={styles.bulletDot}>•</Text>
                    <Text style={styles.bulletText}>{h}</Text>
                  </View>
                ))}
              </View>
            )}
            {data.workHistory?.trim() && (
              <View style={styles.section}>
                <SectionHeader title="Experience" />
                <Text style={styles.bodyText}>{data.workHistory.trim()}</Text>
              </View>
            )}
          </>
        )}

        {(data.education?.length ?? 0) > 0 && (
          <View style={styles.section}>
            <SectionHeader title="Education" />
            {data.education!.map((ed, i) => (
              <View key={i} style={{ marginBottom: 3 }}>
                <Text style={styles.jobTitle}>
                  {ed.degree}{ed.school ? `  —  ${ed.school}` : ""}
                </Text>
                {(ed.location || ed.year) && (
                  <Text style={styles.jobMeta}>
                    {[ed.location, ed.year].filter(Boolean).join("   |   ")}
                  </Text>
                )}
              </View>
            ))}
          </View>
        )}

        {(data.certifications?.length ?? 0) > 0 && (
          <View style={styles.section}>
            <SectionHeader title="Certifications" />
            {data.certifications!.map((cert, i) => (
              <View key={i} style={styles.bulletRow}>
                <Text style={styles.bulletDot}>•</Text>
                <Text style={styles.bulletText}>{cert}</Text>
              </View>
            ))}
          </View>
        )}

        {(data.additional?.length ?? 0) > 0 && (
          <View style={styles.section}>
            <SectionHeader title="Additional Details" />
            <Text style={{ color: MUTED, fontSize: 8.5 }}>{data.additional!.join("     •     ")}</Text>
          </View>
        )}
      </Page>
    </Document>
  )
}