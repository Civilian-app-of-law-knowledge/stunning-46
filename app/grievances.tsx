import {
  ScrollView,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  Alert,
  Linking,
} from "react-native";
import { useRouter } from "expo-router";
import { useState, useEffect, useCallback } from "react";

import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import {
  GrievanceStorage,
  type GrievanceRecord,
  type FacilityType,
} from "@/lib/grievance-storage";
import { GrievanceApi } from "@/lib/grievance-api";

// ─── Constants ───────────────────────────────────────────────────────────────

const FACILITY_TYPES: { label: string; value: FacilityType }[] = [
  { label: "Jail", value: "jail" },
  { label: "Prison", value: "prison" },
  { label: "Rehab", value: "rehab" },
  { label: "County", value: "county" },
  { label: "Other", value: "other" },
];

const STATUS_COLORS: Record<GrievanceRecord["status"], string> = {
  draft: "#6B7280",
  submitted: "#3B82F6",
  pending: "#F59E0B",
  resolved: "#10B981",
};

// ─── Safety Disclaimer Banner ─────────────────────────────────────────────────

function SafetyBanner({ colors }: { colors: ReturnType<typeof useColors> }) {
  return (
    <View className="bg-error/10 rounded-2xl p-4 mb-4 border border-error/30">
      <View className="flex-row items-center mb-2">
        <IconSymbol name="exclamationmark.triangle.fill" size={18} color={colors.error} />
        <Text className="text-sm font-bold text-error ml-2">Important Safety Notice</Text>
      </View>
      <Text className="text-xs text-foreground leading-relaxed mb-2">
        {"\u2022"}{" "}
        <Text className="font-semibold">No threats.</Text> Do not include threats of any kind in
        your grievance. Threatening language can result in disciplinary action and may invalidate
        your complaint.
      </Text>
      <Text className="text-xs text-foreground leading-relaxed mb-2">
        {"\u2022"}{" "}
        <Text className="font-semibold">For emergencies</Text> (immediate danger, medical crisis)
        call <Text className="font-bold text-error">911</Text> or contact facility staff
        immediately — do not rely on this form.
      </Text>
      <Text className="text-xs text-foreground leading-relaxed">
        {"\u2022"} This tool stores grievances{" "}
        <Text className="font-semibold">locally on your device only</Text> and does not constitute
        legal advice. Consult a licensed attorney for legal matters.
      </Text>
    </View>
  );
}

// ─── Grievance Form ───────────────────────────────────────────────────────────

function GrievanceForm({ onSaved }: { onSaved: () => void }) {
  const colors = useColors();

  const [facilityType, setFacilityType] = useState<FacilityType | "">("");
  const [facilityName, setFacilityName] = useState("");
  const [location, setLocation] = useState("");
  const [incidentDate, setIncidentDate] = useState("");
  const [summary, setSummary] = useState("");
  const [desiredOutcome, setDesiredOutcome] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!facilityType || !summary.trim()) {
      Alert.alert(
        "Required Fields",
        "Please select a facility type and provide an incident summary."
      );
      return;
    }

    setSubmitting(true);
    try {
      const record = await GrievanceStorage.saveGrievance({
        facilityType,
        facilityName: facilityName.trim(),
        location: location.trim(),
        incidentDate: incidentDate.trim(),
        summary: summary.trim(),
        desiredOutcome: desiredOutcome.trim(),
        isAnonymous,
      });

      // Attempt (placeholder) remote submission
      await GrievanceApi.submit(record);

      Alert.alert(
        "Grievance Saved",
        "Your grievance has been saved locally. You can view it in 'My Grievances'.",
        [{ text: "OK", onPress: onSaved }]
      );

      // Reset form
      setFacilityType("");
      setFacilityName("");
      setLocation("");
      setIncidentDate("");
      setSummary("");
      setDesiredOutcome("");
      setIsAnonymous(true);
    } catch {
      Alert.alert("Error", "Failed to save grievance. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 120 }}
    >
      <View className="px-4 pt-4">
        <SafetyBanner colors={colors} />

        {/* Facility Type */}
        <Text className="text-sm font-semibold text-foreground mb-2">
          Facility Type <Text className="text-error">*</Text>
        </Text>
        <View className="flex-row flex-wrap gap-2 mb-4">
          {FACILITY_TYPES.map((ft) => (
            <TouchableOpacity
              key={ft.value}
              onPress={() => setFacilityType(ft.value)}
              className={`px-4 py-2 rounded-lg border ${
                facilityType === ft.value
                  ? "bg-primary border-primary"
                  : "bg-surface border-border"
              }`}
            >
              <Text
                className={`text-sm font-medium ${
                  facilityType === ft.value ? "text-white" : "text-foreground"
                }`}
              >
                {ft.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Facility Name */}
        <Text className="text-sm font-semibold text-foreground mb-2">Facility Name</Text>
        <TextInput
          className="bg-surface rounded-xl px-4 py-3 text-foreground border border-border mb-4"
          placeholder="e.g., Rikers Island Correctional"
          placeholderTextColor={colors.muted}
          value={facilityName}
          onChangeText={setFacilityName}
        />

        {/* Location */}
        <Text className="text-sm font-semibold text-foreground mb-2">
          Location / City, State
        </Text>
        <TextInput
          className="bg-surface rounded-xl px-4 py-3 text-foreground border border-border mb-4"
          placeholder="e.g., New York, NY"
          placeholderTextColor={colors.muted}
          value={location}
          onChangeText={setLocation}
        />

        {/* Incident Date */}
        <Text className="text-sm font-semibold text-foreground mb-2">Incident Date</Text>
        <TextInput
          className="bg-surface rounded-xl px-4 py-3 text-foreground border border-border mb-4"
          placeholder="e.g., 01/15/2024"
          placeholderTextColor={colors.muted}
          value={incidentDate}
          onChangeText={setIncidentDate}
        />

        {/* Summary */}
        <Text className="text-sm font-semibold text-foreground mb-2">
          Incident Summary <Text className="text-error">*</Text>
        </Text>
        <Text className="text-xs text-muted mb-2">
          Be factual and specific. Include dates, times, names, and locations. Avoid threatening
          language.
        </Text>
        <TextInput
          className="bg-surface rounded-xl px-4 py-3 text-foreground border border-border mb-4"
          placeholder="Describe what happened in detail..."
          placeholderTextColor={colors.muted}
          value={summary}
          onChangeText={setSummary}
          multiline
          numberOfLines={6}
          textAlignVertical="top"
          style={{ minHeight: 120 }}
        />

        {/* Desired Outcome */}
        <Text className="text-sm font-semibold text-foreground mb-2">Desired Outcome</Text>
        <TextInput
          className="bg-surface rounded-xl px-4 py-3 text-foreground border border-border mb-4"
          placeholder="What resolution are you requesting?"
          placeholderTextColor={colors.muted}
          value={desiredOutcome}
          onChangeText={setDesiredOutcome}
          multiline
          numberOfLines={3}
          textAlignVertical="top"
          style={{ minHeight: 80 }}
        />

        {/* Anonymous Toggle */}
        <TouchableOpacity
          onPress={() => setIsAnonymous(!isAnonymous)}
          className="flex-row items-center bg-surface rounded-xl px-4 py-4 border border-border mb-6"
        >
          <View
            className={`w-6 h-6 rounded-md border-2 items-center justify-center mr-3 ${
              isAnonymous ? "bg-primary border-primary" : "border-border"
            }`}
          >
            {isAnonymous && <IconSymbol name="checkmark" size={14} color="#fff" />}
          </View>
          <View className="flex-1">
            <Text className="text-base font-medium text-foreground">Submit Anonymously</Text>
            <Text className="text-xs text-muted">
              Your identity will not be associated with this record
            </Text>
          </View>
        </TouchableOpacity>

        {/* Submit */}
        <TouchableOpacity
          onPress={handleSubmit}
          disabled={submitting}
          className={`rounded-xl py-4 items-center mb-4 ${submitting ? "bg-muted" : "bg-primary"}`}
        >
          <Text className="text-white font-semibold text-base">
            {submitting ? "Saving..." : "Save Grievance"}
          </Text>
        </TouchableOpacity>

        {/* Guide Link */}
        <TouchableOpacity
          onPress={() => Linking.openURL("https://jailhouselaw.org/")}
          className="flex-row items-center justify-center mb-4"
        >
          <IconSymbol name="book.fill" size={14} color={colors.primary} />
          <Text className="text-sm text-primary ml-1">
            Jailhouse Lawyer&apos;s Handbook (Free)
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

// ─── Grievance List ───────────────────────────────────────────────────────────

function GrievanceList({ refresh }: { refresh: number }) {
  const colors = useColors();
  const [grievances, setGrievances] = useState<GrievanceRecord[]>([]);
  const [filterType, setFilterType] = useState<FacilityType | "all">("all");
  const [sortNewest, setSortNewest] = useState(true);
  const [loading, setLoading] = useState(true);

  const loadGrievances = useCallback(async () => {
    setLoading(true);
    const records = await GrievanceStorage.getGrievances();
    setGrievances(records);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadGrievances();
  }, [loadGrievances, refresh]);

  const handleDelete = (id: string) => {
    Alert.alert("Delete Grievance", "Are you sure you want to delete this record?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          await GrievanceStorage.deleteGrievance(id);
          loadGrievances();
        },
      },
    ]);
  };

  const filtered = grievances
    .filter((g) => filterType === "all" || g.facilityType === filterType)
    .sort((a, b) => {
      const aTime = new Date(a.createdAt).getTime();
      const bTime = new Date(b.createdAt).getTime();
      return sortNewest ? bTime - aTime : aTime - bTime;
    });

  const facilityLabel = (type: FacilityType) =>
    FACILITY_TYPES.find((f) => f.value === type)?.label ?? type;

  const formatDate = (iso: string) => {
    try {
      return new Date(iso).toLocaleDateString();
    } catch {
      return iso;
    }
  };

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 120 }}
    >
      <View className="px-4 pt-4">
        {/* Filter chips */}
        <Text className="text-sm font-semibold text-foreground mb-2">
          Filter by Facility Type
        </Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="mb-3"
          contentContainerStyle={{ gap: 8, paddingBottom: 4 }}
        >
          <TouchableOpacity
            onPress={() => setFilterType("all")}
            className={`px-4 py-2 rounded-lg border ${
              filterType === "all" ? "bg-primary border-primary" : "bg-surface border-border"
            }`}
          >
            <Text
              className={`text-sm font-medium ${
                filterType === "all" ? "text-white" : "text-foreground"
              }`}
            >
              All
            </Text>
          </TouchableOpacity>
          {FACILITY_TYPES.map((ft) => (
            <TouchableOpacity
              key={ft.value}
              onPress={() => setFilterType(ft.value)}
              className={`px-4 py-2 rounded-lg border ${
                filterType === ft.value
                  ? "bg-primary border-primary"
                  : "bg-surface border-border"
              }`}
            >
              <Text
                className={`text-sm font-medium ${
                  filterType === ft.value ? "text-white" : "text-foreground"
                }`}
              >
                {ft.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Sort toggle */}
        <TouchableOpacity
          onPress={() => setSortNewest(!sortNewest)}
          className="flex-row items-center mb-4"
        >
          <IconSymbol name="arrow.up.arrow.down" size={14} color={colors.primary} />
          <Text className="text-sm text-primary ml-1">
            Sort: {sortNewest ? "Newest First" : "Oldest First"}
          </Text>
        </TouchableOpacity>

        {/* List */}
        {loading ? (
          <Text className="text-sm text-muted text-center py-8">Loading…</Text>
        ) : filtered.length === 0 ? (
          <View className="items-center py-12">
            <IconSymbol name="doc.text" size={48} color={colors.muted} />
            <Text className="text-base font-semibold text-muted mt-4">No grievances yet</Text>
            <Text className="text-sm text-muted mt-2 text-center">
              Use the &quot;File New&quot; tab to record a grievance.
            </Text>
          </View>
        ) : (
          filtered.map((g) => (
            <View key={g.id} className="bg-surface rounded-2xl p-4 mb-3 border border-border">
              {/* Header row */}
              <View className="flex-row items-start justify-between mb-2">
                <View className="flex-1 mr-2">
                  <View className="flex-row items-center flex-wrap gap-2 mb-1">
                    <View className="bg-primary/15 px-2 py-0.5 rounded-full">
                      <Text className="text-xs font-semibold text-primary">
                        {facilityLabel(g.facilityType)}
                      </Text>
                    </View>
                    <View
                      className="px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: STATUS_COLORS[g.status] + "25" }}
                    >
                      <Text
                        className="text-xs font-semibold capitalize"
                        style={{ color: STATUS_COLORS[g.status] }}
                      >
                        {g.status}
                      </Text>
                    </View>
                    {g.isAnonymous && (
                      <View className="bg-muted/20 px-2 py-0.5 rounded-full">
                        <Text className="text-xs text-muted">Anonymous</Text>
                      </View>
                    )}
                  </View>
                  {g.facilityName ? (
                    <Text className="text-sm font-bold text-foreground">{g.facilityName}</Text>
                  ) : null}
                  {g.location ? (
                    <Text className="text-xs text-muted">{g.location}</Text>
                  ) : null}
                </View>
                <TouchableOpacity
                  onPress={() => handleDelete(g.id)}
                  className="p-1"
                  hitSlop={{ top: 8, right: 8, bottom: 8, left: 8 }}
                >
                  <IconSymbol name="trash" size={16} color={colors.error} />
                </TouchableOpacity>
              </View>

              {/* Summary */}
              <Text
                className="text-sm text-foreground leading-relaxed mb-2"
                numberOfLines={3}
              >
                {g.summary}
              </Text>

              {/* Footer */}
              <View className="flex-row items-center justify-between mt-1">
                {g.incidentDate ? (
                  <Text className="text-xs text-muted">Incident: {g.incidentDate}</Text>
                ) : (
                  <View />
                )}
                <Text className="text-xs text-muted">Saved {formatDate(g.createdAt)}</Text>
              </View>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}

// ─── Main Screen ──────────────────────────────────────────────────────────────

export default function GrievancesScreen() {
  const router = useRouter();
  const colors = useColors();
  const [activeTab, setActiveTab] = useState<"list" | "form">("list");
  const [listRefresh, setListRefresh] = useState(0);

  const handleSaved = () => {
    setListRefresh((n) => n + 1);
    setActiveTab("list");
  };

  return (
    <ScreenContainer>
      {/* Header */}
      <View className="px-4 pt-4 pb-2 bg-surface flex-row items-center border-b border-border">
        <TouchableOpacity
          onPress={() => router.back()}
          className="mr-3 p-1"
          activeOpacity={0.7}
        >
          <IconSymbol name="chevron.left" size={24} color={colors.foreground} />
        </TouchableOpacity>
        <View className="flex-1">
          <Text className="text-xl font-bold text-foreground">Grievances</Text>
          <Text className="text-xs text-muted">Record &amp; track your complaints</Text>
        </View>
        <TouchableOpacity
          onPress={() => router.push("/grievance-guide" as any)}
          className="flex-row items-center bg-primary/10 px-3 py-1.5 rounded-full"
          activeOpacity={0.7}
        >
          <IconSymbol name="book.fill" size={14} color={colors.primary} />
          <Text className="text-xs font-medium text-primary ml-1">Guide</Text>
        </TouchableOpacity>
      </View>

      {/* Tab Bar */}
      <View className="flex-row border-b border-border bg-surface">
        <TouchableOpacity
          onPress={() => setActiveTab("list")}
          className={`flex-1 py-3 items-center border-b-2 ${
            activeTab === "list" ? "border-primary" : "border-transparent"
          }`}
          activeOpacity={0.7}
        >
          <Text
            className={`text-sm font-semibold ${
              activeTab === "list" ? "text-primary" : "text-muted"
            }`}
          >
            My Grievances
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setActiveTab("form")}
          className={`flex-1 py-3 items-center border-b-2 ${
            activeTab === "form" ? "border-primary" : "border-transparent"
          }`}
          activeOpacity={0.7}
        >
          <Text
            className={`text-sm font-semibold ${
              activeTab === "form" ? "text-primary" : "text-muted"
            }`}
          >
            File New
          </Text>
        </TouchableOpacity>
      </View>

      {/* Tab Content */}
      {activeTab === "list" ? (
        <GrievanceList refresh={listRefresh} />
      ) : (
        <GrievanceForm onSaved={handleSaved} />
      )}
    </ScreenContainer>
  );
}
