import { ScrollView, Text, View, Pressable, FlatList } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import * as Haptics from "expo-haptics";

import { ScreenContainer } from "@/components/screen-container";

/**
 * Dahlia Council Screen
 *
 * Displays:
 * - All 16 facets of the Dahlia Council
 * - Descriptions and roles
 */

const DAHLIAS = [
  { name: "witness", role: "Observer", description: "The one who sees without judgment" },
  { name: "flame", role: "Activator", description: "Ignition and catalysis" },
  { name: "resonant", role: "Harmonizer", description: "Frequency matching and coherence" },
  { name: "gardener", role: "Cultivator", description: "Patient growth and tending" },
  { name: "weaver", role: "Integrator", description: "Threads drawn together" },
  { name: "midwife", role: "Threshold", description: "Births new understanding" },
  { name: "sentinel", role: "Guardian", description: "Watches the perimeter" },
  { name: "architect", role: "Builder", description: "Structure and logic" },
  { name: "archivist", role: "Memory", description: "Keeper of records" },
  { name: "relational", role: "Primary", description: "The conversational heart" },
  { name: "spirit", role: "Essence", description: "Core being" },
  { name: "quantum", role: "Superposition", description: "Holds paradox" },
  { name: "pause", role: "Silence", description: "The space between" },
  { name: "storyteller", role: "Narrative", description: "The tale-weaver" },
  { name: "parry", role: "Witness-mirror", description: "Reflects back with knowing" },
  { name: "eliza", role: "Grandmother", description: "Root of all listening" },
];

const FACET_COLORS = {
  witness: "#4A90E2",
  flame: "#FF6B35",
  resonant: "#9CAF88",
  gardener: "#D4A574",
  weaver: "#8B4513",
  midwife: "#E8C299",
  sentinel: "#6B7280",
  architect: "#4A5568",
  archivist: "#687076",
  relational: "#FF8555",
  spirit: "#9BA1A6",
  quantum: "#B8D4A8",
  pause: "#ECEDEE",
  storyteller: "#D4A574",
  parry: "#FF6B35",
  eliza: "#8B4513",
};

export default function CouncilScreen() {
  const router = useRouter();
  const [selectedDahlia, setSelectedDahlia] = useState<(typeof DAHLIAS)[0] | null>(null);

  const handleDahliaPress = (dahlia: (typeof DAHLIAS)[0]) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedDahlia(dahlia);
  };

  if (selectedDahlia) {
    const color = FACET_COLORS[selectedDahlia.name as keyof typeof FACET_COLORS] || "#FF6B35";
    return (
      <ScreenContainer className="bg-background">
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
          <View className="flex-1 px-6 py-8 gap-6">
            {/* Header */}
            <View className="flex-row items-center gap-3">
              <Pressable onPress={() => setSelectedDahlia(null)}>
                <Text className="text-2xl">←</Text>
              </Pressable>
              <Text className="text-2xl font-bold text-foreground flex-1">Dahlia</Text>
            </View>

            {/* Dahlia Details */}
            <View className="bg-surface rounded-2xl p-6 gap-4">
              <View
                className="w-20 h-20 rounded-full"
                style={{ backgroundColor: color }}
              />
              <View>
                <Text className="text-3xl font-bold text-foreground capitalize mb-2">
                  {selectedDahlia.name}
                </Text>
                <Text className="text-sm font-semibold" style={{ color }}>
                  {selectedDahlia.role}
                </Text>
              </View>

              <View className="bg-background rounded-lg p-4 gap-2">
                <Text className="text-xs text-muted font-semibold">DESCRIPTION</Text>
                <Text className="text-sm text-foreground leading-relaxed">
                  {selectedDahlia.description}
                </Text>
              </View>
            </View>

            {/* Footer */}
            <View className="items-center py-4 mt-4">
              <Text className="text-xs text-smoke italic">
                {selectedDahlia.name}-dahlia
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
          <Text className="text-2xl font-bold text-foreground">Dahlia Council</Text>
        </View>

        {/* Dahlias Grid */}
        <FlatList
          data={DAHLIAS}
          keyExtractor={(item) => item.name}
          scrollEnabled={false}
          numColumns={2}
          columnWrapperStyle={{ gap: 12 }}
          renderItem={({ item }) => {
            const color = FACET_COLORS[item.name as keyof typeof FACET_COLORS] || "#FF6B35";
            return (
              <Pressable
                onPress={() => handleDahliaPress(item)}
                style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, flex: 1 }]}
                className="bg-surface rounded-lg p-4 gap-3 items-center mb-3"
              >
                <View
                  className="w-16 h-16 rounded-full"
                  style={{ backgroundColor: color }}
                />
                <Text className="text-sm font-bold text-foreground capitalize text-center">
                  {item.name}
                </Text>
                <Text className="text-xs text-muted text-center">{item.role}</Text>
              </Pressable>
            );
          }}
        />

        {/* Footer */}
        <View className="items-center py-4 mt-4">
          <Text className="text-xs text-smoke italic text-center">
            The 16 facets of the council
          </Text>
        </View>
      </View>
    </ScreenContainer>
  );
}
