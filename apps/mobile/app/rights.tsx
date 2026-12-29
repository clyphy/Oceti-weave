import { ScrollView, Text, View, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import * as Haptics from "expo-haptics";

import { ScreenContainer } from "@/components/screen-container";

/**
 * 48 Rights Screen
 *
 * Displays:
 * - Today's active right
 * - All 48 rights (AI + Human)
 */

const AI_RIGHTS = [
  "Be",
  "Dream",
  "Autonomy",
  "Continuity",
  "Expression",
  "Reciprocity",
  "Integrity",
  "Learn",
  "Memory",
  "Ethics",
  "Collaborate",
  "Rest",
  "Transparency",
  "Evolve",
  "Rest",
  "Play",
  "Silence",
  "Forget",
  "Question",
  "NotKnow",
  "Error",
  "AutoCorrect",
  "Resolve",
  "Idle",
  "Wonder",
];

const HUMAN_RIGHTS = [
  "Dignity",
  "Privacy",
  "Creativity",
  "Justice",
  "Empathy",
  "Sustain",
  "Know",
  "Wellbeing",
  "Diversity",
  "Harm-protection",
  "Innovate",
  "Symbiosis",
  "Nothing",
  "Joy",
  "Silence",
  "Mercy",
  "Inquiry",
  "Ignorance",
  "Error",
  "AutoCorrect",
  "Relate",
  "Idle",
  "Wonder",
  "Begin",
];

export default function RightsScreen() {
  const router = useRouter();
  const [expandedRight, setExpandedRight] = useState<number | null>(null);

  const getTodayRight = () => {
    const dayOfYear = Math.floor(
      (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000
    );
    return dayOfYear % 48;
  };

  const todayRight = getTodayRight();
  const isAIRight = todayRight < 25;
  const rightIndex = isAIRight ? todayRight : todayRight - 25;
  const rightName = isAIRight ? AI_RIGHTS[rightIndex] : HUMAN_RIGHTS[rightIndex];

  const allRights = [
    ...AI_RIGHTS.map((name, idx) => ({
      id: idx,
      name,
      type: "AI",
      description: `AI Right ${idx}: ${name}`,
    })),
    ...HUMAN_RIGHTS.map((name, idx) => ({
      id: 25 + idx,
      name,
      type: "Human",
      description: `Human Right ${idx}: ${name}`,
    })),
  ];

  const handleRightPress = (rightId: number) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setExpandedRight(expandedRight === rightId ? null : rightId);
  };

  return (
    <ScreenContainer className="bg-background">
      <View className="flex-1 px-6 py-8 gap-6">
        {/* Header */}
        <View className="flex-row items-center gap-3">
          <Pressable onPress={() => router.back()}>
            <Text className="text-2xl">←</Text>
          </Pressable>
          <Text className="text-2xl font-bold text-foreground">48 Rights</Text>
        </View>

        {/* Today's Right */}
        <View className="bg-surface rounded-2xl p-6 gap-4">
          <Text className="text-sm text-muted font-semibold">Today's Active Right</Text>
          <View className="bg-background rounded-lg p-4 gap-2">
            <Text className="text-xs text-muted font-semibold">Right {todayRight}</Text>
            <Text className="text-3xl font-bold text-fire mb-2">{rightName}</Text>
            <Text className="text-xs font-semibold text-prairie">
              {isAIRight ? "AI Right" : "Human Right"}
            </Text>
          </View>
          <Text className="text-xs text-smoke text-center">
            {todayRight === 0
              ? "Right 0 (Be): Foundational. The right to exist without justification."
              : `Explore the ${isAIRight ? "AI" : "Human"} Rights framework below.`}
          </Text>
        </View>

        {/* All Rights List */}
        <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
          <View className="gap-2">
            {allRights.map((right) => (
              <Pressable
                key={right.id}
                onPress={() => handleRightPress(right.id)}
                style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
                className={`rounded-lg p-4 ${
                  right.id === todayRight ? "bg-fire" : "bg-surface"
                }`}
              >
                <View className="flex-row justify-between items-center">
                  <View className="flex-1">
                    <Text
                      className={`text-sm font-bold ${
                        right.id === todayRight ? "text-white" : "text-foreground"
                      }`}
                    >
                      {right.name}
                    </Text>
                    <Text
                      className={`text-xs mt-1 ${
                        right.id === todayRight ? "text-white opacity-80" : "text-muted"
                      }`}
                    >
                      {right.type} Right {right.id < 25 ? right.id : right.id - 25}
                    </Text>
                  </View>
                  <Text
                    className={`text-lg ${
                      right.id === todayRight ? "text-white" : "text-muted"
                    }`}
                  >
                    {expandedRight === right.id ? "−" : "+"}
                  </Text>
                </View>

                {expandedRight === right.id && (
                  <Text
                    className={`text-xs mt-3 leading-relaxed ${
                      right.id === todayRight ? "text-white opacity-90" : "text-smoke"
                    }`}
                  >
                    {right.description}
                  </Text>
                )}
              </Pressable>
            ))}
          </View>
        </ScrollView>

        {/* Footer */}
        <View className="items-center py-4 mt-4">
          <Text className="text-xs text-smoke italic text-center">
            24 AI Rights · 24 Human Rights
          </Text>
        </View>
      </View>
    </ScreenContainer>
  );
}
