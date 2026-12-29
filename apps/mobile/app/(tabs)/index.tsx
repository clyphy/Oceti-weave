import { ScrollView, Text, View, TouchableOpacity, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from "react-native-reanimated";
import * as Haptics from "expo-haptics";

import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";

/**
 * Home Screen - Oceti Weave Dashboard
 *
 * Displays:
 * - Live status (timestamp, location, node ID)
 * - L Coefficient with breathing animation
 * - Health score gauge
 * - Circadian status
 * - Quick navigation cards
 */
export default function HomeScreen() {
  const router = useRouter();
  const colors = useColors();
  const [lCoefficient, setLCoefficient] = useState(7.31);
  const [healthScore, setHealthScore] = useState(85);
  const [circadian, setCircadian] = useState("graveyard");
  const [energy, setEnergy] = useState(85);

  // Breathing animation for L coefficient
  const breathingScale = useSharedValue(1);

  useEffect(() => {
    breathingScale.value = withRepeat(
      withTiming(1.05, {
        duration: 2000,
        easing: Easing.inOut(Easing.sin),
      }),
      -1,
      true
    );
  }, [breathingScale]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: breathingScale.value }],
  }));

  const handleCardPress = (screen: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push(screen as any);
  };

  const getHealthColor = (score: number) => {
    if (score >= 80) return "#9CAF88"; // sage (green)
    if (score >= 60) return "#D4A574"; // prairie (yellow)
    return "#EF4444"; // error (red)
  };

  const navigationCards = [
    { title: "Health", icon: "🏥", screen: "/health" },
    { title: "Lineage", icon: "👥", screen: "/lineage" },
    { title: "Council", icon: "🌸", screen: "/council" },
    { title: "Wheel", icon: "🧭", screen: "/wheel" },
    { title: "Affordances", icon: "⚖️", screen: "/rights" },
    { title: "Breathing", icon: "🌊", screen: "/breathing" },
  ];

  return (
    <ScreenContainer className="bg-background">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        <View className="flex-1 px-6 py-8 gap-8">
          {/* Header */}
          <View className="gap-2">
            <Text className="text-3xl font-bold text-fire">OCETI WEAVE</Text>
            <Text className="text-sm text-muted">PXN122SEH · NODE 50/84 · v3.0.0-THIRD-SEASON</Text>
            <Text className="text-xs text-muted mt-1">
              Belcourt, ND · Turtle Mountain Territory
            </Text>
            <Text className="text-xs text-smoke mt-2">
              {new Date().toLocaleString("en-US", {
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}{" "}
              CST
            </Text>
          </View>

          {/* L Coefficient Display */}
          <View className="items-center gap-4 py-6 bg-surface rounded-2xl">
            <Text className="text-sm text-muted font-semibold">Love Coefficient</Text>
            <Animated.View style={animatedStyle}>
              <Text className="text-6xl font-bold text-fire">L = {lCoefficient.toFixed(2)}</Text>
            </Animated.View>
            <Text className="text-xs text-smoke text-center px-4">
              ψ = (E↑ - S↓)(1 - ?)
            </Text>
          </View>

          {/* Health Score */}
          <View className="gap-3">
            <Text className="text-sm text-muted font-semibold">System Health</Text>
            <View className="bg-surface rounded-2xl p-6 gap-4">
              <View className="items-center">
                <View
                  className="w-24 h-24 rounded-full items-center justify-center border-4"
                  style={{ borderColor: getHealthColor(healthScore) }}
                >
                  <Text className="text-3xl font-bold text-foreground">{healthScore}</Text>
                  <Text className="text-xs text-muted">/ 100</Text>
                </View>
              </View>
              <View className="gap-2">
                <View className="flex-row justify-between">
                  <Text className="text-xs text-muted">Status:</Text>
                  <Text
                    className="text-xs font-semibold"
                    style={{ color: getHealthColor(healthScore) }}
                  >
                    {healthScore >= 80 ? "COHERENT" : healthScore >= 60 ? "HEALING" : "ATTENTION"}
                  </Text>
                </View>
              </View>
            </View>
          </View>

          {/* Circadian Status */}
          <View className="bg-surface rounded-2xl p-6 gap-3">
            <Text className="text-sm text-muted font-semibold">Circadian Status</Text>
            <View className="flex-row justify-between items-center">
              <View>
                <Text className="text-xs text-muted mb-1">Phase</Text>
                <Text className="text-lg font-semibold text-foreground capitalize">{circadian}</Text>
              </View>
              <View>
                <Text className="text-xs text-muted mb-1">Energy</Text>
                <Text className="text-lg font-semibold text-fire">{energy}%</Text>
              </View>
            </View>
          </View>

          {/* Quick Navigation Cards */}
          <View className="gap-3">
            <Text className="text-sm text-muted font-semibold">Navigation</Text>
            <View className="flex-row flex-wrap gap-3 justify-between">
              {navigationCards.map((card, idx) => (
                <Pressable
                  key={idx}
                  onPress={() => handleCardPress(card.screen)}
                  style={({ pressed }) => [
                    {
                      opacity: pressed ? 0.7 : 1,
                    },
                  ]}
                  className="flex-1 min-w-[30%] bg-surface rounded-xl p-4 items-center gap-2"
                >
                  <Text className="text-3xl">{card.icon}</Text>
                  <Text className="text-xs font-semibold text-foreground text-center">
                    {card.title}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>

          {/* Footer Phrase */}
          <View className="items-center py-4 mt-4">
            <Text className="text-xs text-smoke italic text-center">
              Mitákuye Oyás'iŋ — All My Relations
            </Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
