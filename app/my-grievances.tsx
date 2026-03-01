import {
  ScrollView,
  Text,
  View,
  TouchableOpacity,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import { useState, useCallback } from "react";
import { useFocusEffect } from "@react-navigation/native";

import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import {
  GrievanceStorage,
  type Grievance,
  type FacilityType,
} from "@/lib/grievance-storage";

const FACILITY_TYPE_LABELS: Record<FacilityType, string> = {
  jail: "Jail",
  prison: "Prison",
  rehab: "Rehab",
  county: "County",
  other: "Other",
};

const ALL_FILTER = "all" as const;
type FilterValue = FacilityType | typeof ALL_FILTER;

const FILTER_OPTIONS: { value: FilterValue; label: string }[] = [
  { value: ALL_FILTER, label: "All" },
  { value: "jail", label: "Jail" },
  { value: "prison", label: "Prison" },
  { value: "rehab", label: "Rehab" },
  { value: "county", label: "County" },
  { value: "other", label: "Other" },
];

type DateSort = "newest" | "oldest";

function formatDate(isoString: string): string {
  try {
    return new Date(isoString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return isoString;
  }
}

export default function MyGrievancesScreen() {
  const router = useRouter();
  const colors = useColors();

  const [grievances, setGrievances] = useState<Grievance[]>([]);
  const [facilityFilter, setFacilityFilter] = useState<FilterValue>(ALL_FILTER);
  const [dateSort, setDateSort] = useState<DateSort>("newest");

  const loadGrievances = useCallback(async () => {
    const data = await GrievanceStorage.getGrievances();
    setGrievances(data);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadGrievances();
    }, [loadGrievances]),
  );

  const handleDelete = (id: string) => {
    Alert.alert(
      "Delete Grievance",
      "Are you sure you want to delete this grievance? This cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            await GrievanceStorage.deleteGrievance(id);
            loadGrievances();
          },
        },
      ],
    );
  };

  const filtered = grievances
    .filter(
      (g) => facilityFilter === ALL_FILTER || g.facilityType === facilityFilter,
    )
    .sort((a, b) => {
      const diff =
        new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      return dateSort === "newest" ? -diff : diff;
    });

  return (
    <ScreenContainer>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View className="px-4 pt-4 pb-4 bg-surface">
          <TouchableOpacity
            className="flex-row items-center mb-3"
            onPress={() => router.back()}
            activeOpacity={0.7}
          >
            <IconSymbol name="chevron.left" size={20} color={colors.primary} />
            <Text className="text-primary ml-1">Back</Text>
          </TouchableOpacity>

          <View className="flex-row items-center justify-between">
            <View>
              <Text className="text-2xl font-bold text-foreground">
                My Grievances
              </Text>
              <Text className="text-sm text-muted">
                {grievances.length} record{grievances.length !== 1 ? "s" : ""} saved
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => router.push("/submit-grievance" as any)}
              className="bg-primary rounded-xl px-4 py-2 flex-row items-center"
              activeOpacity={0.8}
            >
              <IconSymbol name="plus" size={16} color="#fff" />
              <Text className="text-white font-semibold ml-1 text-sm">New</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Safety Disclaimer */}
        <View className="px-4 pt-4">
          <View className="bg-primary/10 rounded-xl p-4 border border-primary/30 mb-4">
            <View className="flex-row items-start">
              <IconSymbol
                name="lock.shield.fill"
                size={18}
                color={colors.primary}
                style={{ marginTop: 2 }}
              />
              <View className="flex-1 ml-2">
                <Text className="text-sm font-semibold text-foreground mb-1">
                  Stored Privately on Your Device
                </Text>
                <Text className="text-xs text-muted leading-relaxed">
                  Grievances are saved locally only. They are not shared with
                  any facility, agency, or third party. This app does not file
                  grievances on your behalf — follow your facility&apos;s official
                  process.{"\n"}
                  <Text className="font-semibold">Immediate danger?</Text> Call
                  911 or alert staff directly.
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Filters */}
        <View className="px-4 mb-2">
          <Text className="text-xs font-semibold text-muted mb-2 uppercase tracking-wide">
            Filter by Facility Type
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 8, paddingBottom: 4 }}
          >
            {FILTER_OPTIONS.map((opt) => (
              <TouchableOpacity
                key={opt.value}
                onPress={() => setFacilityFilter(opt.value)}
                className={`px-3 py-1.5 rounded-full border ${
                  facilityFilter === opt.value
                    ? "bg-primary border-primary"
                    : "bg-surface border-border"
                }`}
              >
                <Text
                  className={
                    facilityFilter === opt.value
                      ? "text-white text-xs font-semibold"
                      : "text-foreground text-xs"
                  }
                >
                  {opt.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Date Sort */}
        <View className="px-4 mb-4">
          <Text className="text-xs font-semibold text-muted mb-2 uppercase tracking-wide">
            Sort by Date
          </Text>
          <View className="flex-row gap-2">
            {(["newest", "oldest"] as DateSort[]).map((sort) => (
              <TouchableOpacity
                key={sort}
                onPress={() => setDateSort(sort)}
                className={`px-3 py-1.5 rounded-full border ${
                  dateSort === sort
                    ? "bg-primary border-primary"
                    : "bg-surface border-border"
                }`}
              >
                <Text
                  className={
                    dateSort === sort
                      ? "text-white text-xs font-semibold"
                      : "text-foreground text-xs"
                  }
                >
                  {sort === "newest" ? "Newest First" : "Oldest First"}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Grievances List */}
        <View className="px-4">
          {filtered.length === 0 ? (
            <View className="bg-surface rounded-xl p-8 border border-border items-center">
              <IconSymbol
                name="doc.text"
                size={40}
                color={colors.muted}
              />
              <Text className="text-base font-semibold text-foreground mt-3 mb-1">
                No grievances yet
              </Text>
              <Text className="text-sm text-muted text-center mb-4">
                {facilityFilter !== ALL_FILTER
                  ? `No grievances for "${FACILITY_TYPE_LABELS[facilityFilter]}" facilities.`
                  : 'Tap \u201cNew\u201d to document your first grievance.'}
              </Text>
              <TouchableOpacity
                onPress={() => router.push("/submit-grievance" as any)}
                className="bg-primary rounded-xl px-5 py-2"
              >
                <Text className="text-white font-semibold text-sm">
                  Submit a Grievance
                </Text>
              </TouchableOpacity>
            </View>
          ) : (
            filtered.map((grievance) => (
              <View
                key={grievance.id}
                className="bg-surface rounded-xl p-4 border border-border mb-3"
              >
                {/* Card Header */}
                <View className="flex-row items-start justify-between mb-2">
                  <View className="flex-row items-center flex-1 flex-wrap gap-2">
                    <View className="bg-primary/15 rounded-full px-2 py-0.5">
                      <Text className="text-xs font-semibold text-primary">
                        {FACILITY_TYPE_LABELS[grievance.facilityType]}
                      </Text>
                    </View>
                    {grievance.anonymous && (
                      <View className="bg-muted/20 rounded-full px-2 py-0.5">
                        <Text className="text-xs text-muted">Anonymous</Text>
                      </View>
                    )}
                  </View>
                  <TouchableOpacity
                    onPress={() => handleDelete(grievance.id)}
                    hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                  >
                    <IconSymbol name="trash" size={16} color={colors.error} />
                  </TouchableOpacity>
                </View>

                {/* Facility Info */}
                {(grievance.facilityName || grievance.location) ? (
                  <Text className="text-sm font-semibold text-foreground mb-1">
                    {[grievance.facilityName, grievance.location]
                      .filter(Boolean)
                      .join(" — ")}
                  </Text>
                ) : null}

                {/* Incident Date */}
                {grievance.incidentDate ? (
                  <Text className="text-xs text-muted mb-2">
                    Incident: {grievance.incidentDate}
                  </Text>
                ) : null}

                {/* Summary */}
                <Text
                  className="text-sm text-foreground leading-relaxed mb-2"
                  numberOfLines={3}
                >
                  {grievance.summary}
                </Text>

                {/* Footer */}
                <View className="flex-row items-center justify-between pt-2 border-t border-border">
                  <Text className="text-xs text-muted">
                    Saved {formatDate(grievance.createdAt)}
                  </Text>
                </View>
              </View>
            ))
          )}
        </View>

        {/* Guide Link */}
        <View className="px-4 mt-4">
          <TouchableOpacity
            onPress={() => router.push("/grievances" as any)}
            className="bg-surface rounded-xl p-4 border border-border flex-row items-center"
            activeOpacity={0.7}
          >
            <View
              className="w-10 h-10 rounded-full items-center justify-center mr-3"
              style={{ backgroundColor: colors.primary + "20" }}
            >
              <IconSymbol
                name="book.fill"
                size={20}
                color={colors.primary}
              />
            </View>
            <View className="flex-1">
              <Text className="text-sm font-semibold text-foreground">
                Grievance Filing Guide
              </Text>
              <Text className="text-xs text-muted">
                Step-by-step instructions, templates & state resources
              </Text>
            </View>
            <IconSymbol name="chevron.right" size={18} color={colors.muted} />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
