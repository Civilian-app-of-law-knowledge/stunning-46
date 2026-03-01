import {
  ScrollView,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";

import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import { GrievanceStorage, type FacilityType } from "@/lib/grievance-storage";

const FACILITY_TYPES: { value: FacilityType; label: string }[] = [
  { value: "jail", label: "Jail" },
  { value: "prison", label: "Prison" },
  { value: "rehab", label: "Rehab" },
  { value: "county", label: "County" },
  { value: "other", label: "Other" },
];

export default function SubmitGrievanceScreen() {
  const router = useRouter();
  const colors = useColors();

  const [facilityType, setFacilityType] = useState<FacilityType | "">("");
  const [facilityName, setFacilityName] = useState("");
  const [location, setLocation] = useState("");
  const [incidentDate, setIncidentDate] = useState("");
  const [summary, setSummary] = useState("");
  const [desiredOutcome, setDesiredOutcome] = useState("");
  const [anonymous, setAnonymous] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!facilityType || !summary) {
      Alert.alert(
        "Required Fields",
        "Please select a facility type and provide a summary of the incident.",
      );
      return;
    }

    setSubmitting(true);
    try {
      await GrievanceStorage.saveGrievance({
        facilityType,
        facilityName,
        location,
        incidentDate,
        summary,
        desiredOutcome,
        anonymous,
      });

      Alert.alert(
        "Grievance Saved",
        "Your grievance has been saved locally on your device. You can view and manage it from the My Grievances list.",
        [{ text: "OK", onPress: () => router.back() }],
      );
    } catch {
      Alert.alert("Error", "Failed to save grievance. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ScreenContainer>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View className="px-4 pt-4 pb-2">
          <TouchableOpacity
            onPress={() => router.back()}
            className="flex-row items-center mb-4"
          >
            <IconSymbol name="chevron.left" size={20} color={colors.primary} />
            <Text className="text-primary ml-1">Back</Text>
          </TouchableOpacity>

          <Text className="text-2xl font-bold text-foreground mb-2">
            Submit a Grievance
          </Text>
          <Text className="text-sm text-muted mb-4">
            Document incidents at your facility. All grievances are saved
            locally on your device.
          </Text>
        </View>

        {/* Safety Notice */}
        <View className="px-4 mb-4">
          <View className="bg-error/10 rounded-xl p-4 border border-error/30">
            <View className="flex-row items-center mb-2">
              <IconSymbol
                name="exclamationmark.triangle.fill"
                size={16}
                color={colors.error}
              />
              <Text className="text-sm font-semibold text-foreground ml-2">
                Safety & Important Notice
              </Text>
            </View>
            <Text className="text-xs text-foreground leading-relaxed mb-2">
              <Text className="font-semibold">No threats or violent language.</Text>{" "}
              Grievances containing threats can be used against you and may
              result in disciplinary action. Keep all language factual and
              professional.
            </Text>
            <Text className="text-xs text-foreground leading-relaxed mb-2">
              <Text className="font-semibold">If you are in immediate danger</Text>, do
              not use this form — contact emergency services (911) or alert
              facility staff immediately.
            </Text>
            <Text className="text-xs text-foreground leading-relaxed">
              <Text className="font-semibold">For sexual abuse or assault</Text>, contact
              the PREA hotline: <Text className="font-semibold">1-800-656-4673</Text> (24/7, free, confidential).
            </Text>
          </View>
        </View>

        {/* Form */}
        <View className="px-4 mb-6">
          {/* Facility Type */}
          <Text className="text-sm font-medium text-foreground mb-2">
            Facility Type <Text className="text-error">*</Text>
          </Text>
          <View className="flex-row flex-wrap gap-2 mb-4">
            {FACILITY_TYPES.map((ft) => (
              <TouchableOpacity
                key={ft.value}
                onPress={() => setFacilityType(ft.value)}
                className={`px-3 py-2 rounded-lg border ${
                  facilityType === ft.value
                    ? "bg-primary border-primary"
                    : "bg-surface border-border"
                }`}
              >
                <Text
                  className={
                    facilityType === ft.value
                      ? "text-white text-sm font-medium"
                      : "text-foreground text-sm"
                  }
                >
                  {ft.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Facility Name */}
          <Text className="text-sm font-medium text-foreground mb-2">
            Facility Name
          </Text>
          <TextInput
            className="bg-surface rounded-xl px-4 py-3 text-foreground border border-border mb-4"
            placeholder="e.g., Philadelphia Industrial Correctional Center"
            placeholderTextColor={colors.muted}
            value={facilityName}
            onChangeText={setFacilityName}
          />

          {/* Location */}
          <Text className="text-sm font-medium text-foreground mb-2">
            Location (City / State)
          </Text>
          <TextInput
            className="bg-surface rounded-xl px-4 py-3 text-foreground border border-border mb-4"
            placeholder="e.g., Philadelphia, PA"
            placeholderTextColor={colors.muted}
            value={location}
            onChangeText={setLocation}
          />

          {/* Incident Date */}
          <Text className="text-sm font-medium text-foreground mb-2">
            Incident Date
          </Text>
          <TextInput
            className="bg-surface rounded-xl px-4 py-3 text-foreground border border-border mb-4"
            placeholder="MM/DD/YYYY"
            placeholderTextColor={colors.muted}
            value={incidentDate}
            onChangeText={setIncidentDate}
            keyboardType="numbers-and-punctuation"
          />

          {/* Summary */}
          <Text className="text-sm font-medium text-foreground mb-2">
            Summary <Text className="text-error">*</Text>
          </Text>
          <TextInput
            className="bg-surface rounded-xl px-4 py-3 text-foreground border border-border mb-4"
            placeholder="Describe what happened — include dates, times, staff names or badge numbers, and any witnesses."
            placeholderTextColor={colors.muted}
            value={summary}
            onChangeText={setSummary}
            multiline
            numberOfLines={6}
            textAlignVertical="top"
            style={{ minHeight: 130 }}
          />

          {/* Desired Outcome */}
          <Text className="text-sm font-medium text-foreground mb-2">
            Desired Outcome
          </Text>
          <TextInput
            className="bg-surface rounded-xl px-4 py-3 text-foreground border border-border mb-4"
            placeholder="What resolution are you seeking? Be specific."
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
            onPress={() => setAnonymous(!anonymous)}
            className="flex-row items-center bg-surface rounded-xl px-4 py-4 border border-border mb-6"
          >
            <View
              className={`w-6 h-6 rounded-md border-2 items-center justify-center mr-3 ${
                anonymous ? "bg-primary border-primary" : "border-border"
              }`}
            >
              {anonymous && (
                <IconSymbol name="checkmark" size={14} color="#fff" />
              )}
            </View>
            <View className="flex-1">
              <Text className="text-base font-medium text-foreground">
                File Anonymously
              </Text>
              <Text className="text-xs text-muted">
                Your name will not be attached to this grievance record
              </Text>
            </View>
          </TouchableOpacity>

          {/* Submit */}
          <TouchableOpacity
            onPress={handleSubmit}
            disabled={submitting}
            className={`rounded-xl py-4 items-center ${submitting ? "bg-muted" : "bg-primary"}`}
          >
            <Text className="text-white font-semibold text-base">
              {submitting ? "Saving..." : "Save Grievance"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Disclaimer */}
        <View className="px-4 mb-6">
          <View className="bg-surface rounded-xl p-4 border border-border">
            <View className="flex-row items-start">
              <IconSymbol
                name="info.circle"
                size={16}
                color={colors.muted}
                style={{ marginTop: 2 }}
              />
              <Text className="flex-1 text-xs text-muted ml-2 leading-relaxed">
                This form saves your grievance locally on your device only. It
                does not automatically file a grievance with any facility or
                government agency. You must still follow your facility&apos;s
                official grievance process. This app does not provide legal
                advice — consult a licensed attorney for your specific
                situation. For the full grievance filing guide, visit the
                Grievance Filing System in the app.
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
