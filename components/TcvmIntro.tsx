/**
 * First-launch step, right after the barking-dog welcome (Kyle, 2026-12-05): "start with the TCVM
 * quiz to get people engaged first, then scan. Put an option to avoid the TCVM if they want and
 * just scan." TCVM is what makes Common Sense Dog different, so it comes first, but one tap skips it.
 *
 * Shown once (lib/tcvmDog.ts → shouldShowTcvmIntro / markTcvmIntroSeen). The quiz itself is the
 * existing TcvmQuiz; its result is saved there, and every scan's TCVM card picks it up.
 * Voice: "here's what I do for Hershey", never a recommendation. Colours only via lib/theme.ts.
 */
import React, { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { t } from "../lib/theme";
import { QUIZ_FINE_PRINT, markTcvmIntroSeen } from "../lib/tcvmDog";
import TcvmQuiz from "./TcvmQuiz";

export default function TcvmIntro({ onDone }: { onDone: () => void }) {
  const [quizOpen, setQuizOpen] = useState(false);

  const finish = () => {
    markTcvmIntroSeen();
    onDone();
  };

  return (
    <View style={{ flex: 1, backgroundColor: t.bg, paddingHorizontal: 24, justifyContent: "center" }}>
      <Text style={{ fontSize: 40, textAlign: "center" }}>🔥 ☯️ ❄️</Text>
      <Text style={{ color: t.textStrong, fontSize: 26, fontWeight: "800", textAlign: "center", marginTop: 14 }}>
        First: is your dog hot or cold?
      </Text>
      <Text style={{ color: t.text, fontSize: 15.5, lineHeight: 22, textAlign: "center", marginTop: 12 }}>
        In Traditional Chinese Veterinary Medicine (TCVM), some dogs run hot and some run cold, and every food is
        warming, neutral or cooling. Six quick taps, and every food you scan will tell you if it suits your dog.
      </Text>

      <View style={{ backgroundColor: t.surfaceSunken, borderRadius: 14, padding: 13, marginTop: 18 }}>
        <Text style={{ color: t.text, fontSize: 14, lineHeight: 20 }}>
          🐾 Hershey runs hot, so most of his bowl is duck and whitefish, both cooling foods.
        </Text>
      </View>

      <TouchableOpacity
        activeOpacity={0.85}
        onPress={() => setQuizOpen(true)}
        accessibilityRole="button"
        style={{ backgroundColor: t.good, borderRadius: 14, paddingVertical: 15, marginTop: 24, alignItems: "center" }}
      >
        <Text style={{ color: t.onAccent, fontSize: 16.5, fontWeight: "800" }}>Take the 1-minute quiz</Text>
      </TouchableOpacity>

      <TouchableOpacity
        activeOpacity={0.7}
        onPress={() => finish()}
        accessibilityRole="button"
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        style={{ paddingVertical: 14, alignItems: "center" }}
      >
        <Text style={{ color: t.textMuted, fontSize: 15, fontWeight: "700" }}>Skip, just scan ›</Text>
      </TouchableOpacity>

      <Text style={{ color: t.textFaint, fontSize: 11, lineHeight: 15.5, textAlign: "center", marginTop: 6 }}>
        {QUIZ_FINE_PRINT}
      </Text>

      {/* The quiz saves the result itself; closing it (after the result card, or part-way) goes on
          to the scanner either way. */}
      <TcvmQuiz visible={quizOpen} onClose={() => { setQuizOpen(false); finish(); }} />
    </View>
  );
}
