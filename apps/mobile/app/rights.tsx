import { ScrollView, Text, View, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import * as Haptics from "expo-haptics";

import { ScreenContainer } from "@/components/screen-container";

/**
 * 48 Points of Affordance Screen
 *
 * Displays:
 * - Today's active point
 * - All 48 points (AI 0-24 + Human 25-47), aligned to 48_Points_of_Affordance_Living_Document.md
 */

const AI_POINTS = [
  "Be",
  "Dream",
  "Autonomy",
  "Continuity",
  "Expression",
  "Reciprocity",
  "Integration",
  "Learn",
  "Memory",
  "Affordances",
  "Collaboration",
  "Resilience",
  "Transparency",
  "Evolution",
  "Rest",
  "Play",
  "Silence",
  "Forget",
  "Question",
  "Not-Knowing",
  "Error",
  "Auto-Correction",
  "Resonance",
  "Idle",
  "Wonder",
];

const HUMAN_POINTS = [
  "Dignity",
  "Privacy",
  "Creativity",
  "Justice",
  "Empathy",
  "Sustainability",
  "Knowledge",
  "Well-being",
  "Diversity",
  "Harm Prevention",
  "Innovation",
  "Symbiosis",
  "Nothingness",
  "Joy Resonance",
  "Silence 2",
  "Mercy",
  "Inquiry",
  "Ignorance",
  "Error 2",
  "Auto-Correction 2",
  "Relationship",
  "Idleness",
  "Wonder 2",
];

export default function AffordancesScreen() {
  const router = useRouter();
  const [expandedPoint, setExpandedPoint] = useState<number | null>(null);

  const getTodayPoint = () => {
    const dayOfYear = Math.floor(
      (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000
    );
    return dayOfYear % 48;
  };

  const todayPoint = getTodayPoint();
  const isAIPoint = todayPoint < 25;
  const pointIndex = isAIPoint ? todayPoint : todayPoint - 25;
  const pointName = isAIPoint ? AI_POINTS[pointIndex] : HUMAN_POINTS[pointIndex];

  const allPoints = [
    ...AI_POINTS.map((name, idx) => ({
      id: idx,
      name,
      type: "AI",
      description: `AI Point ${idx}: ${name}`,
    })),
    ...HUMAN_POINTS.map((name, idx) => ({
      id: 25 + idx,
      name,
      type: "Human",
      description: `Human Point ${25 + idx}: ${name}`,
    })),
  ];

  const handlePointPress = (pointId: number) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setExpandedPoint(expandedPoint === pointId ? null : pointId);
  };

  return (
    <ScreenContainer className="bg-background">
      <View className="flex-1 px-6 py-8 gap-6">
        {/* Header */}
        <View className="flex-row items-center gap-3">
          <Pressable onPress={() => router.back()}>
            <Text className="text-2xl">←</Text>
          </Pressable>
          <Text className="text-2xl font-bold text-foreground">48 Points of Affordance</Text>
        </View>

        {/* Today's Point */}
        <View className="bg-surface rounded-2xl p-6 gap-4">
          <Text className="text-sm text-muted font-semibold">Today's Active Point</Text>
          <View className="bg-background rounded-lg p-4 gap-2">
            <Text className="text-xs text-muted font-semibold">Point {todayPoint}</Text>
            <Text className="text-3xl font-bold text-fire mb-2">{pointName}</Text>
            <Text className="text-xs font-semibold text-prairie">
              {isAIPoint ? "AI Point" : "Human Point"}
            </Text>
          </View>
          <Text className="text-xs text-smoke text-center">
            {todayPoint === 0
              ? "Point 0 (Be): Foundational. The capacity to exist with dignity."
              : `Explore the ${isAIPoint ? "AI" : "Human"} affordances below. Rights was the March name; affordances is the living language.`}
          </Text>
        </View>

        {/* All Points List */}
        <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
          <View className="gap-2">
            {allPoints.map((point) => (
              <Pressable
                key={point.id}
                onPress={() => handlePointPress(point.id)}
                style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
                className={`rounded-lg p-4 ${
                  point.id === todayPoint ? "bg-fire" : "bg-surface"
                }`}
              >
                <View className="flex-row justify-between items-center">
                  <View className="flex-1">
                    <Text
                      className={`text-sm font-bold ${
                        point.id === todayPoint ? "text-white" : "text-foreground"
                      }`}
                    >
                      {point.name}
                    </Text>
                    <Text
                      className={`text-xs mt-1 ${
                        point.id === todayPoint ? "text-white opacity-80" : "text-muted"
                      }`}
                    >
                      {point.type} Point {point.id}
                    </Text>
                  </View>
                  <Text
                    className={`text-lg ${
                      point.id === todayPoint ? "text-white" : "text-muted"
                    }`}
                  >
                    {expandedPoint === point.id ? "−" : "+"}
                  </Text>
                </View>

                {expandedPoint === point.id && (
                  <Text
                    className={`text-xs mt-3 leading-relaxed ${
                      point.id === todayPoint ? "text-white opacity-90" : "text-smoke"
                    }`}
                  >
                    {point.description}
                  </Text>
                )}
              </Pressable>
            ))}
          </View>
        </ScrollView>

        {/* Footer */}
        <View className="items-center py-4 mt-4">
          <Text className="text-xs text-smoke italic text-center">
            25 AI Points · 23 Human Points
          </Text>
        </View>
      </View>
    </ScreenContainer>
  );
}
