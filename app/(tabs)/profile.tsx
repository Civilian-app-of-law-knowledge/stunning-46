import { useState, useEffect, useCallback } from "react";
import { ScrollView, Text, View, TouchableOpacity, TextInput, Switch, Alert } from "react-native";
import { useFocusEffect } from "expo-router";

import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Footer } from "@/components/footer";
import { useColors } from "@/hooks/use-colors";
import { ProfileStore } from "@/src/store/profile-store";
import { UserProfile } from "@/src/models";

export default function ProfileScreen() {
  const colors = useColors();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<Partial<UserProfile>>({});

  const loadProfile = async () => {
    const p = await ProfileStore.get();
    setProfile(p);
    setDraft(p);
  };

  useFocusEffect(
    useCallback(() => {
      loadProfile();
    }, []),
  );

  const handleSave = async () => {
    try {
      const updated = await ProfileStore.save(draft);
      setProfile(updated);
      setEditing(false);
    } catch {
      Alert.alert("Error", "Failed to save profile. Please try again.");
    }
  };

  const handleToggle = async (field: keyof UserProfile) => {
    if (!profile) return;
    const updated = await ProfileStore.save({ [field]: !profile[field] });
    setProfile(updated);
  };

  if (!profile) {
    return (
      <ScreenContainer>
        <View className="flex-1 items-center justify-center">
          <Text className="text-muted">Loading…</Text>
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View className="px-5 pt-4 pb-6 bg-surface">
          <View className="flex-row items-center justify-between">
            <Text className="text-2xl font-bold text-foreground">My Profile</Text>
            {!editing ? (
              <TouchableOpacity
                className="px-4 py-2 rounded-full border border-border"
                onPress={() => setEditing(true)}
                activeOpacity={0.7}
              >
                <Text className="text-sm font-medium" style={{ color: colors.primary }}>
                  Edit
                </Text>
              </TouchableOpacity>
            ) : (
              <View className="flex-row gap-2">
                <TouchableOpacity
                  className="px-4 py-2 rounded-full border border-border"
                  onPress={() => {
                    setDraft(profile);
                    setEditing(false);
                  }}
                  activeOpacity={0.7}
                >
                  <Text className="text-sm font-medium text-muted">Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  className="px-4 py-2 rounded-full"
                  style={{ backgroundColor: colors.primary }}
                  onPress={handleSave}
                  activeOpacity={0.7}
                >
                  <Text className="text-sm font-bold text-white">Save</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>

          {/* Avatar placeholder */}
          <View className="items-center mt-4 mb-2">
            <View
              className="w-20 h-20 rounded-full items-center justify-center"
              style={{ backgroundColor: colors.primary + "20" }}
            >
              <IconSymbol name="person.fill" size={40} color={colors.primary} />
            </View>
            {profile.name ? (
              <Text className="text-lg font-semibold text-foreground mt-3">
                {profile.name}
              </Text>
            ) : (
              <Text className="text-sm text-muted mt-3">No name set</Text>
            )}
          </View>
        </View>

        {/* Info Fields */}
        <View className="px-4 py-4">
          <Text className="text-base font-semibold text-foreground mb-3 px-1">
            Personal Information
          </Text>

          {[
            { label: "Full Name", field: "name" as const, placeholder: "Enter your name" },
            { label: "Email", field: "email" as const, placeholder: "Enter email address" },
            { label: "Phone", field: "phone" as const, placeholder: "Enter phone number" },
            {
              label: "Case / Inmate #",
              field: "caseReference" as const,
              placeholder: "Optional reference number",
            },
            {
              label: "Jurisdiction / State",
              field: "jurisdiction" as const,
              placeholder: "e.g. Pennsylvania",
            },
          ].map(({ label, field, placeholder }) => (
            <View key={field} className="bg-surface rounded-xl p-4 mb-3 border border-border">
              <Text className="text-xs text-muted mb-1 uppercase tracking-wide">{label}</Text>
              {editing ? (
                <TextInput
                  className="text-base text-foreground"
                  value={(draft[field] as string) ?? ""}
                  onChangeText={(v) => setDraft((d) => ({ ...d, [field]: v }))}
                  placeholder={placeholder}
                  placeholderTextColor={colors.muted}
                />
              ) : (
                <Text className="text-base text-foreground">
                  {(profile[field] as string) || (
                    <Text className="text-muted italic">{placeholder}</Text>
                  )}
                </Text>
              )}
            </View>
          ))}
        </View>

        {/* Privacy Toggles */}
        <View className="px-4 py-2">
          <Text className="text-base font-semibold text-foreground mb-3 px-1">
            Privacy & Notifications
          </Text>

          {[
            {
              field: "privacyModeEnabled" as const,
              label: "Privacy Mode",
              description: "Hides sensitive info on the app screen",
              icon: "eye.slash" as const,
            },
            {
              field: "shareDataWithAttorney" as const,
              label: "Share Data with Attorney",
              description: "Allow case data export for your legal team",
              icon: "person.text.rectangle" as const,
            },
            {
              field: "receiveNotifications" as const,
              label: "Push Notifications",
              description: "Receive law alerts and case reminders",
              icon: "bell.fill" as const,
            },
          ].map(({ field, label, description, icon }) => (
            <View
              key={field}
              className="bg-surface rounded-xl p-4 mb-3 border border-border flex-row items-center"
            >
              <View
                className="w-10 h-10 rounded-full items-center justify-center mr-3"
                style={{ backgroundColor: colors.primary + "20" }}
              >
                <IconSymbol name={icon} size={20} color={colors.primary} />
              </View>
              <View className="flex-1">
                <Text className="text-base font-medium text-foreground">{label}</Text>
                <Text className="text-xs text-muted">{description}</Text>
              </View>
              <Switch
                value={profile[field] as boolean}
                onValueChange={() => handleToggle(field)}
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor="#FFFFFF"
              />
            </View>
          ))}
        </View>

        {/* Legal Disclaimer */}
        <View className="px-4 py-2">
          <View className="bg-warning/5 rounded-xl p-4 border border-warning/20">
            <View className="flex-row items-start">
              <IconSymbol name="lock.fill" size={16} color={colors.warning} />
              <Text className="flex-1 text-xs text-muted ml-2 leading-relaxed">
                <Text className="font-semibold">Data Privacy:</Text> All profile information is
                stored locally on your device using AsyncStorage and is never transmitted to any
                server without your explicit consent.
              </Text>
            </View>
          </View>
        </View>

        <Footer showDisclaimer={true} />
      </ScrollView>
    </ScreenContainer>
  );
}
