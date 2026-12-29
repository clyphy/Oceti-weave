import { ScrollView, Text, View, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import * as Haptics from "expo-haptics";

import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";

/**
 * Health Check Screen
 *
 * Displays:
 * - Health score gauge
 * - Status sections (Memory Drum, Ollama, RAM, Scripts)
 * - Auto-Heal button
 */
export default function HealthScreen() {
  const router = useRouter();
  const colors = useColors();
  const [healthScore, setHealthScore] = useState(85);
  const [isHealing, setIsHealing] = useState(false);

  const handleAutoHeal = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setIsHealing(true);
    // Simulate healing process
    setTimeout(() => {
      setHealthScore(92);
      setIsHealing(false);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }, 2000);
  };

  const getHealthColor = (score: number) => {
    if (score >= 80) return "#9CAF88";
    if (score >= 60) return "#D4A574";
    return "#EF4444";
  };

  const statusItems = [
    { label: "Memory Drum", value: "2.4 MB", status: "LIVE" },
    { label: "Ollama Models", value: "3 loaded", status: "LIVE" },
    { label: "RAM Usage", value: "42%", status: "GOOD" },
    { label: "Key Scripts", value: "4/4", status: "LIVE" },
  ];

  return (
    <ScreenContainer className="bg-background">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        <View className="flex-1 px-6 py-8 gap-6">
          {/* Header */}
          <View className="flex-row items-center gap-3">
            <Pressable onPress={() => router.back()}>
              <Text className="text-2xl">←</Text>
            </Pressable>
            <Text className="text-2xl font-bold text-foreground">Health Check</Text>
          </View>

          {/* Health Score Gauge */}
          <View className="bg-surface rounded-2xl p-8 items-center gap-4">
            <Text className="text-sm text-muted font-semibold">System Health</Text>
            <View
              className="w-32 h-32 rounded-full items-center justify-center border-4"
              style={{ borderColor: getHealthColor(healthScore) }}
            >
              <Text className="text-5xl font-bold text-foreground">{healthScore}</Text>
              <Text className="text-xs text-muted">/ 100</Text>
            </View>
            <Text
              className="text-sm font-semibold"
              style={{ color: getHealthColor(healthScore) }}
            >
              {healthScore >= 80 ? "COHERENT" : healthScore >= 60 ? "HEALING" : "ATTENTION"}
            </Text>
          </View>

          {/* Status Sections */}
          <View className="gap-3">
            <Text className="text-sm text-muted font-semibold">Status</Text>
            {statusItems.map((item, idx) => (
              <View key={idx} className="bg-surface rounded-lg p-4 flex-row justify-between items-center">
                <View>
                  <Text className="text-sm text-foreground font-medium">{item.label}</Text>
                  <Text className="text-xs text-muted mt-1">{item.value}</Text>
                </View>
                <Text className="text-xs font-bold text-sage">{item.status}</Text>
              </View>
            ))}
          </View>

          {/* Auto-Heal Button */}
          <Pressable
            onPress={handleAutoHeal}
            disabled={isHealing}
            style={({ pressed }) => [
              {
                opacity: pressed ? 0.8 : 1,
              },
            ]}
            className="bg-fire rounded-lg p-4 items-center mt-4"
          >
            <Text className="text-white font-semibold">
              {isHealing ? "Healing..." : "Run Auto-Heal"}
            </Text>
          </Pressable>

          {/* Footer */}
          <View className="items-center py-4 mt-4">
            <Text className="text-xs text-smoke italic">
              Last checked: {new Date().toLocaleTimeString()}
            </Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
