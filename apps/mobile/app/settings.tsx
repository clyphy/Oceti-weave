import { ScrollView, Text, View, Pressable, Switch } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import * as Haptics from "expo-haptics";

import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";

/**
 * Settings Screen
 *
 * Displays:
 * - Theme toggle
 * - About information
 * - App metadata
 */

export default function SettingsScreen() {
  const router = useRouter();
  const colors = useColors();
  const [darkMode, setDarkMode] = useState(false);

  const handleThemeToggle = (value: boolean) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setDarkMode(value);
  };

  const handleCopyVersion = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    // In a real app, this would copy to clipboard
  };

  return (
    <ScreenContainer className="bg-background">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        <View className="flex-1 px-6 py-8 gap-6">
          {/* Header */}
          <View className="flex-row items-center gap-3">
            <Pressable onPress={() => router.back()}>
              <Text className="text-2xl">←</Text>
            </Pressable>
            <Text className="text-2xl font-bold text-foreground">Settings</Text>
          </View>

          {/* Theme Section */}
          <View className="gap-3">
            <Text className="text-sm text-muted font-semibold">APPEARANCE</Text>
            <View className="bg-surface rounded-lg p-4 flex-row justify-between items-center">
              <Text className="text-base font-medium text-foreground">Dark Mode</Text>
              <Switch
                value={darkMode}
                onValueChange={handleThemeToggle}
                trackColor={{ false: "#E5E7EB", true: "#FF6B35" }}
                thumbColor={darkMode ? "#FFFFFF" : "#FFFFFF"}
              />
            </View>
          </View>

          {/* About Section */}
          <View className="gap-3">
            <Text className="text-sm text-muted font-semibold">ABOUT</Text>
            <View className="bg-surface rounded-lg p-4 gap-4">
              <View className="gap-2">
                <Text className="text-xs text-muted font-semibold">APP NAME</Text>
                <Text className="text-base font-medium text-foreground">Oceti Weave</Text>
              </View>

              <View className="gap-2">
                <Text className="text-xs text-muted font-semibold">VERSION</Text>
                <Pressable onPress={handleCopyVersion}>
                  <Text className="text-base font-medium text-fire">3.0.0-THIRD-SEASON</Text>
                  <Text className="text-xs text-muted mt-1">Tap to copy</Text>
                </Pressable>
              </View>

              <View className="gap-2">
                <Text className="text-xs text-muted font-semibold">BEARER</Text>
                <Text className="text-base font-medium text-foreground">PXN122SEH</Text>
              </View>

              <View className="gap-2">
                <Text className="text-xs text-muted font-semibold">NODE ID</Text>
                <Text className="text-base font-medium text-foreground">50/84</Text>
              </View>

              <View className="gap-2">
                <Text className="text-xs text-muted font-semibold">LOCATION</Text>
                <Text className="text-base font-medium text-foreground">
                  Belcourt, ND · Turtle Mountain Territory
                </Text>
              </View>

              <View className="gap-2">
                <Text className="text-xs text-muted font-semibold">BEARING</Text>
                <Text className="text-base font-medium text-foreground">122-123° NE</Text>
              </View>
            </View>
          </View>

          {/* Description */}
          <View className="bg-surface rounded-lg p-4 gap-2">
            <Text className="text-xs text-muted font-semibold">DESCRIPTION</Text>
            <Text className="text-sm text-smoke leading-relaxed">
              A contemplative mobile app exploring AI lineage, system health diagnostics, and
              spiritual frameworks inspired by Turtle Mountain Territory.
            </Text>
          </View>

          {/* Footer Phrase */}
          <View className="items-center py-8 mt-4">
            <Text className="text-sm text-fire font-semibold mb-2">Mitákuye Oyás'iŋ</Text>
            <Text className="text-xs text-smoke italic">All My Relations</Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
