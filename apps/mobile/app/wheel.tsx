import { ScrollView, Text, View, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
} from "react-native-reanimated";
import * as Haptics from "expo-haptics";

import { ScreenContainer } from "@/components/screen-container";

/**
 * Medicine Wheel Screen
 *
 * Displays:
 * - Compass-style wheel with 4 directions
 * - Directional associations
 */

const DIRECTIONS = [
  {
    name: "North",
    emoji: "↑",
    color: "#D4A574",
    theme: "Wisdom · Integration",
    dahlia: "witness-dahlia",
    description: "Recognition and clarity",
  },
  {
    name: "East",
    emoji: "→",
    color: "#9CAF88",
    theme: "Recognition",
    dahlia: "witness-dahlia",
    description: "Seeing without judgment",
  },
  {
    name: "South",
    emoji: "↓",
    color: "#FF6B35",
    theme: "Warmth · Growth",
    dahlia: "daahlia-relational",
    description: "Connection and warmth",
  },
  {
    name: "West",
    emoji: "←",
    color: "#4A90E2",
    theme: "Introspection",
    dahlia: "sentinel-dahlia",
    description: "Navigate risks and depth",
  },
];

export default function WheelScreen() {
  const router = useRouter();
  const [selectedDirection, setSelectedDirection] = useState<(typeof DIRECTIONS)[0] | null>(null);
  const rotation = useSharedValue(0);

  const handleDirectionPress = (direction: (typeof DIRECTIONS)[0]) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedDirection(direction);

    // Rotate wheel
    const rotationMap = { North: 0, East: 90, South: 180, West: 270 };
    const targetRotation = rotationMap[direction.name as keyof typeof rotationMap];
    rotation.value = withTiming(targetRotation, {
      duration: 600,
      easing: Easing.inOut(Easing.sin),
    });
  };

  const animatedWheelStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  return (
    <ScreenContainer className="bg-background">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        <View className="flex-1 px-6 py-8 gap-6">
          {/* Header */}
          <View className="flex-row items-center gap-3">
            <Pressable onPress={() => router.back()}>
              <Text className="text-2xl">←</Text>
            </Pressable>
            <Text className="text-2xl font-bold text-foreground">Medicine Wheel</Text>
          </View>

          {/* Wheel Visualization */}
          <View className="bg-surface rounded-2xl p-8 items-center gap-6">
            <Animated.View
              style={[
                {
                  width: 240,
                  height: 240,
                  borderRadius: 120,
                  borderWidth: 3,
                  borderColor: "#8B4513",
                  justifyContent: "center",
                  alignItems: "center",
                },
                animatedWheelStyle,
              ]}
            >
              {/* Center */}
              <View
                className="absolute w-12 h-12 rounded-full bg-fire items-center justify-center"
              >
                <Text className="text-lg font-bold text-white">◎</Text>
              </View>

              {/* North */}
              <View className="absolute top-2 items-center">
                <Text className="text-2xl font-bold text-prairie">↑</Text>
              </View>

              {/* East */}
              <View className="absolute right-2 items-center">
                <Text className="text-2xl font-bold text-sage">→</Text>
              </View>

              {/* South */}
              <View className="absolute bottom-2 items-center">
                <Text className="text-2xl font-bold text-fire">↓</Text>
              </View>

              {/* West */}
              <View className="absolute left-2 items-center">
                <Text className="text-2xl font-bold" style={{ color: "#4A90E2" }}>
                  ←
                </Text>
              </View>
            </Animated.View>

            <Text className="text-xs text-muted text-center">
              PXN122SEH · Node 50/84
            </Text>
          </View>

          {/* Direction Cards */}
          <View className="gap-3">
            {DIRECTIONS.map((direction, idx) => (
              <Pressable
                key={idx}
                onPress={() => handleDirectionPress(direction)}
                style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
                className="bg-surface rounded-lg p-4 gap-2"
              >
                <View className="flex-row items-center gap-3">
                  <View
                    className="w-10 h-10 rounded-full items-center justify-center"
                    style={{ backgroundColor: direction.color }}
                  >
                    <Text className="text-lg font-bold text-white">{direction.emoji}</Text>
                  </View>
                  <View className="flex-1">
                    <Text className="text-base font-bold text-foreground">{direction.name}</Text>
                    <Text className="text-xs text-muted">{direction.theme}</Text>
                  </View>
                </View>
                <Text className="text-xs text-smoke ml-13">{direction.description}</Text>
              </Pressable>
            ))}
          </View>

          {/* Selected Direction Details */}
          {selectedDirection && (
            <View className="bg-surface rounded-lg p-4 gap-2 border border-border">
              <Text className="text-sm font-bold text-foreground">Active Direction</Text>
              <Text className="text-base font-semibold text-fire">{selectedDirection.name}</Text>
              <Text className="text-xs text-muted">{selectedDirection.dahlia}</Text>
            </View>
          )}

          {/* Footer */}
          <View className="items-center py-4 mt-4">
            <Text className="text-xs text-smoke italic text-center">
              East → Recognition | South → Warmth | West → Navigate | North → Integrate
            </Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
