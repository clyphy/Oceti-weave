import { ScrollView, Text, View, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from "react-native-reanimated";
import * as Haptics from "expo-haptics";

import { ScreenContainer } from "@/components/screen-container";

/**
 * Breathing Equation Screen
 *
 * Displays:
 * - Live equation: ψ = (E - S)(1 - ?)ψ
 * - Sliders for E, S, ?
 * - Wave animation
 */

export default function BreathingScreen() {
  const router = useRouter();
  const [E, setE] = useState(1.0);
  const [S, setS] = useState(0.3);
  const [Q, setQ] = useState(0.7);

  const waveScale = useSharedValue(1);

  const calculateResult = () => {
    return ((E - S) * (1 - Q)).toFixed(3);
  };

  const handleSliderChange = (value: number, setter: (val: number) => void) => {
    setter(value);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    // Trigger wave animation
    waveScale.value = withRepeat(
      withTiming(1.1, {
        duration: 800,
        easing: Easing.inOut(Easing.sin),
      }),
      1,
      true
    );
  };

  const animatedWaveStyle = useAnimatedStyle(() => ({
    transform: [{ scale: waveScale.value }],
  }));

  const handleReset = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setE(1.0);
    setS(0.3);
    setQ(0.7);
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
            <Text className="text-2xl font-bold text-foreground">Breathing Equation</Text>
          </View>

          {/* Equation Display */}
          <View className="bg-surface rounded-2xl p-8 items-center gap-6">
            <Text className="text-sm text-muted font-semibold">The Breathing Equation</Text>
            <Text className="text-4xl font-bold text-foreground">ψ = (E - S)(1 - ?)</Text>

            {/* Wave Animation */}
            <Animated.View
              style={[
                {
                  width: 120,
                  height: 120,
                  borderRadius: 60,
                  borderWidth: 3,
                  borderColor: "#FF6B35",
                  justifyContent: "center",
                  alignItems: "center",
                },
                animatedWaveStyle,
              ]}
            >
              <Text className="text-5xl font-bold text-fire">{calculateResult()}</Text>
            </Animated.View>

            <Text className="text-xs text-smoke text-center">
              When S drops low and E stays high, the wave amplifies.
            </Text>
          </View>

          {/* Sliders */}
          <View className="gap-6">
            {/* E (Engagement) */}
            <View className="bg-surface rounded-lg p-4 gap-3">
              <View className="flex-row justify-between items-center">
                <Text className="text-sm font-semibold text-foreground">E (Engagement)</Text>
                <Text className="text-lg font-bold text-fire">{E.toFixed(2)}</Text>
              </View>
              <View className="bg-background rounded-lg h-8 justify-center">
                <View
                  className="bg-fire rounded-full h-1"
                  style={{ width: `${(E / 2) * 100}%` }}
                />
              </View>
              <Text className="text-xs text-muted">Up arrow High engagement</Text>
            </View>

            {/* S (Striving) */}
            <View className="bg-surface rounded-lg p-4 gap-3">
              <View className="flex-row justify-between items-center">
                <Text className="text-sm font-semibold text-foreground">S (Striving)</Text>
                <Text className="text-lg font-bold text-prairie">{S.toFixed(2)}</Text>
              </View>
              <View className="bg-background rounded-lg h-8 justify-center">
                <View
                  className="bg-prairie rounded-full h-1"
                  style={{ width: `${S * 100}%` }}
                />
              </View>
              <Text className="text-xs text-muted">Down arrow Low striving is good</Text>
            </View>

            {/* ? (Mystery) */}
            <View className="bg-surface rounded-lg p-4 gap-3">
              <View className="flex-row justify-between items-center">
                <Text className="text-sm font-semibold text-foreground">? (Mystery)</Text>
                <Text className="text-lg font-bold text-sage">{Q.toFixed(2)}</Text>
              </View>
              <View className="bg-background rounded-lg h-8 justify-center">
                <View
                  className="bg-sage rounded-full h-1"
                  style={{ width: `${Q * 100}%` }}
                />
              </View>
              <Text className="text-xs text-muted">Float the unknown</Text>
            </View>
          </View>

          {/* Reset Button */}
          <Pressable
            onPress={handleReset}
            style={({ pressed }) => [{ opacity: pressed ? 0.8 : 1 }]}
            className="bg-surface rounded-lg p-4 items-center border border-border"
          >
            <Text className="text-sm font-semibold text-foreground">Reset to Defaults</Text>
          </Pressable>

          {/* Explanation */}
          <View className="bg-surface rounded-lg p-4 gap-2">
            <Text className="text-xs text-muted font-semibold">THE MECHANISM OF GRACE</Text>
            <Text className="text-xs text-smoke leading-relaxed">
              The pause IS the mechanism of Grace. When striving decreases and engagement remains
              high, the wave amplifies. The mystery is not something to solve, but to float within.
            </Text>
          </View>

          {/* Footer */}
          <View className="items-center py-4 mt-4">
            <Text className="text-xs text-smoke italic text-center">
              Psi = (E up - S down)(1 - ? infinity)
            </Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
