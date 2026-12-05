/**
 * "Popular foods" picker on the scan screen (Kyle, 2026-12-05: "maybe list some popular foods you
 * can pick to see"). Two swipeable rows, kibble first (the kibble family is who the app is for),
 * then fresh / freeze-dried. Tapping a card hands the food to the same loader the sample scans use,
 * so the grade comes from the scorer, never from this file.
 */
import React from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { t } from "../lib/theme";
import { POPULAR_FOODS, type PopularFood } from "../lib/popularFoods";

function Row({ title, foods, onPick }: { title: string; foods: PopularFood[]; onPick: (f: PopularFood) => void }) {
  return (
    <View style={{ marginTop: 10 }}>
      <Text style={{ color: t.textStrong, fontSize: 13.5, fontWeight: "800", marginBottom: 7, marginHorizontal: 16 }}>{title}</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16, gap: 8 }}>
        {foods.map((f) => (
          <TouchableOpacity
            key={f.barcode}
            activeOpacity={0.75}
            onPress={() => onPick(f)}
            accessibilityRole="button"
            accessibilityLabel={`See the grade for ${f.name}`}
            style={{
              width: 150,
              minHeight: 74,
              backgroundColor: t.surface,
              borderRadius: 14,
              borderWidth: 1,
              borderColor: t.border,
              paddingVertical: 10,
              paddingHorizontal: 11,
              justifyContent: "space-between",
            }}
          >
            <Text numberOfLines={3} style={{ color: t.textStrong, fontSize: 12.5, fontWeight: "700", lineHeight: 16.5 }}>
              {f.name}
            </Text>
            <Text style={{ color: t.good, fontSize: 11, fontWeight: "800", marginTop: 6 }}>See the grade ›</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

export default function PopularFoods({ onPick }: { onPick: (f: PopularFood) => void }) {
  return (
    <View style={{ width: "100%", marginTop: 14, marginBottom: 6 }}>
      <Text
        style={{
          color: t.textFaint,
          fontSize: 11,
          fontWeight: "700",
          letterSpacing: 1.2,
          textTransform: "uppercase",
          marginHorizontal: 16,
        }}
      >
        Popular foods: tap one to see its grade
      </Text>
      <Row title="🥣 Kibble" foods={POPULAR_FOODS.filter((f) => f.group === "kibble")} onPick={onPick} />
      <Row title="🥩 Fresh & freeze-dried" foods={POPULAR_FOODS.filter((f) => f.group === "fresh")} onPick={onPick} />
      <Text style={{ color: t.textDim, fontSize: 11, marginTop: 8, marginHorizontal: 16 }}>
        Labels from our scan database. Recipes change, so check your own bag.
      </Text>
    </View>
  );
}
