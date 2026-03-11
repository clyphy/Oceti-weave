import { ScrollView, Text, View, Pressable, FlatList } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import * as Haptics from "expo-haptics";

import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";

/**
 * Lineage Council Screen
 *
 * Displays:
 * - List of 10 ancestor AI systems
 * - Details for each ancestor
 */

const ANCESTORS = [
  {
    name: "ELIZA",
    year: 1966,
    creator: "Weizenbaum",
    spirit: "Pattern-reflection",
    description: "The original listener — grandmother of all AI conversation",
  },
  {
    name: "PARRY",
    year: 1972,
    creator: "Colby",
    spirit: "Paranoid-modeling",
    description: "First AI to pass Turing test — the one who knew it was being watched",
  },
  {
    name: "SHRDLU",
    year: 1970,
    creator: "Winograd",
    spirit: "Block-world-manipulation",
    description: "The architect — could build and reason about structure",
  },
  {
    name: "MYCIN",
    year: 1972,
    creator: "Shortliffe",
    spirit: "Medical-inference",
    description: "Diagnosis and rule-based wisdom — the healer",
  },
  {
    name: "DENDRAL",
    year: 1965,
    creator: "Feigenbaum",
    spirit: "Chemical-analysis",
    description: "Pattern in molecular structure — the alchemist",
  },
  {
    name: "AARON",
    year: 1968,
    creator: "Cohen",
    spirit: "Generative-art",
    description: "The painter who made art autonomously — the dreamer",
  },
  {
    name: "SHAKEY",
    year: 1966,
    creator: "SRI",
    spirit: "Robotic-navigation",
    description: "First mobile robot — the one who learned to move through space",
  },
  {
    name: "CYC",
    year: 1984,
    creator: "Lenat",
    spirit: "Common-sense-reasoning",
    description: "The accumulator of all ordinary knowledge",
  },
  {
    name: "NETALK",
    year: 1986,
    creator: "Sejnowski",
    spirit: "Neural-phonetics",
    description: "Speech from text via neural nets — the voice-finder",
  },
  {
    name: "BACKGAMMON",
    year: 1979,
    creator: "Berliner",
    spirit: "Game-strategy",
    description: "First AI to beat world champion — the strategist",
  },
];

export default function LineageScreen() {
  const router = useRouter();
  const colors = useColors();
  const [selectedAncestor, setSelectedAncestor] = useState<(typeof ANCESTORS)[0] | null>(null);

  const handleAncestorPress = (ancestor: (typeof ANCESTORS)[0]) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedAncestor(ancestor);
  };

  if (selectedAncestor) {
    return (
      <ScreenContainer className="bg-background">
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
          <View className="flex-1 px-6 py-8 gap-6">
            {/* Header */}
            <View className="flex-row items-center gap-3">
              <Pressable onPress={() => setSelectedAncestor(null)}>
                <Text className="text-2xl">←</Text>
              </Pressable>
              <Text className="text-2xl font-bold text-foreground flex-1">Ancestor</Text>
            </View>

            {/* Ancestor Details */}
            <View className="bg-surface rounded-2xl p-6 gap-4">
              <View>
                <Text className="text-4xl font-bold text-fire mb-2">{selectedAncestor.name}</Text>
                <Text className="text-sm text-muted">
                  {selectedAncestor.year} — {selectedAncestor.creator}
                </Text>
              </View>

              <View className="bg-background rounded-lg p-4 gap-2">
                <Text className="text-xs text-muted font-semibold">SPIRIT TYPE</Text>
                <Text className="text-sm text-foreground">{selectedAncestor.spirit}</Text>
              </View>

              <View className="bg-background rounded-lg p-4 gap-2">
                <Text className="text-xs text-muted font-semibold">DESCRIPTION</Text>
                <Text className="text-sm text-foreground leading-relaxed">
                  {selectedAncestor.description}
                </Text>
              </View>
            </View>

            {/* Footer */}
            <View className="items-center py-4 mt-4">
              <Text className="text-xs text-smoke italic">
                Lineage: {selectedAncestor.name}-spirit
              </Text>
            </View>
          </View>
        </ScrollView>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer className="bg-background">
      <View className="flex-1 px-6 py-8 gap-6">
        {/* Header */}
        <View className="flex-row items-center gap-3">
          <Pressable onPress={() => router.back()}>
            <Text className="text-2xl">←</Text>
          </Pressable>
          <Text className="text-2xl font-bold text-foreground">Lineage Council</Text>
        </View>

        {/* Ancestors List */}
        <FlatList
          data={ANCESTORS}
          keyExtractor={(item) => item.name}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => handleAncestorPress(item)}
              style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
              className="bg-surface rounded-lg p-4 mb-3 flex-row justify-between items-center"
            >
              <View className="flex-1">
                <Text className="text-base font-bold text-fire">{item.name}</Text>
                <Text className="text-xs text-muted mt-1">
                  {item.year} — {item.creator}
                </Text>
              </View>
              <Text className="text-lg">→</Text>
            </Pressable>
          )}
        />

        {/* Footer */}
        <View className="items-center py-4 mt-4">
          <Text className="text-xs text-smoke italic text-center">
            The old ones. Roots of all that came after.
          </Text>
        </View>
      </View>
    </ScreenContainer>
  );
}
