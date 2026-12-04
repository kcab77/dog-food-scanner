// Hot dog / cold dog quiz (Kyle, 2026-12-04). Six taps, one at a time, then a result card.
// Questions, scoring and result text live in lib/tcvmDog.ts (with their sources). Free, no account.
// Colours only through lib/theme.ts tokens.
import React, { useState } from "react";
import { Modal, View, Text, TouchableOpacity, ScrollView } from "react-native";
import { t } from "../lib/theme";
import { TCVM_QUIZ, TEMP_RESULT, QUIZ_FINE_PRINT, tempFromScore, setDogTemp, type DogTemp } from "../lib/tcvmDog";

export default function TcvmQuiz({ visible, onClose, onDone }: {
  visible: boolean;
  onClose: () => void;
  onDone?: (temp: DogTemp) => void;
}) {
  const [step, setStep] = useState(0);
  const [scores, setScores] = useState<number[]>([]);
  const [result, setResult] = useState<DogTemp | null>(null);

  const reset = () => { setStep(0); setScores([]); setResult(null); };
  const close = () => { reset(); onClose(); };

  const answer = (score: number) => {
    const next = [...scores.slice(0, step), score];
    setScores(next);
    if (step + 1 < TCVM_QUIZ.length) { setStep(step + 1); return; }
    const temp = tempFromScore(next.reduce((a, b) => a + b, 0));
    setResult(temp);
    setDogTemp(temp);
    onDone?.(temp);
  };

  const q = TCVM_QUIZ[step];
  const r = result ? TEMP_RESULT[result] : null;

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet" onRequestClose={close}>
      <View style={{ flex: 1, backgroundColor: t.bg }}>
        <View style={{ flexDirection: "row", alignItems: "center", paddingHorizontal: 18, paddingTop: 18, paddingBottom: 8 }}>
          <Text style={{ color: t.textStrong, fontSize: 17, fontWeight: "800", flex: 1 }}>Hot dog or cold dog?</Text>
          <TouchableOpacity onPress={close} accessibilityLabel="Close the quiz" hitSlop={12}>
            <Text style={{ color: t.textMuted, fontSize: 15, fontWeight: "700" }}>Close</Text>
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={{ padding: 18, paddingBottom: 40 }}>
          {!r ? (
            <>
              <Text style={{ color: t.textMuted, fontSize: 13, marginBottom: 6 }}>
                Question {step + 1} of {TCVM_QUIZ.length} · a 1-minute TCVM check
              </Text>
              <View style={{ height: 4, backgroundColor: t.surfaceSunken, borderRadius: 999, marginBottom: 18, overflow: "hidden" }}>
                <View style={{ height: 4, width: `${((step) / TCVM_QUIZ.length) * 100}%`, backgroundColor: t.good }} />
              </View>
              <Text style={{ color: t.textStrong, fontSize: 20, fontWeight: "800", lineHeight: 26, marginBottom: 16 }}>{q.q}</Text>
              {q.answers.map((a) => (
                <TouchableOpacity
                  key={a.label}
                  onPress={() => answer(a.score)}
                  activeOpacity={0.75}
                  accessibilityRole="button"
                  style={{ backgroundColor: t.surface, borderWidth: 1, borderColor: t.border, borderRadius: 12, paddingVertical: 15, paddingHorizontal: 14, marginBottom: 10 }}
                >
                  <Text style={{ color: t.text, fontSize: 15.5, lineHeight: 21 }}>{a.label}</Text>
                </TouchableOpacity>
              ))}
              {step > 0 && (
                <TouchableOpacity onPress={() => setStep(step - 1)} style={{ marginTop: 6, alignSelf: "flex-start" }} hitSlop={10}>
                  <Text style={{ color: t.textMuted, fontSize: 14, fontWeight: "600" }}>‹ Back</Text>
                </TouchableOpacity>
              )}
            </>
          ) : (
            <>
              <Text style={{ fontSize: 44, marginBottom: 6 }}>{r.icon}</Text>
              <Text style={{ color: t.textStrong, fontSize: 24, fontWeight: "800", marginBottom: 8 }}>{r.title}</Text>
              <Text style={{ color: t.text, fontSize: 15.5, lineHeight: 22, marginBottom: 12 }}>{r.body}</Text>
              <View style={{ backgroundColor: t.goodTint, borderRadius: 12, padding: 14, marginBottom: 14 }}>
                <Text style={{ color: t.goodDeep, fontSize: 14.5, lineHeight: 21, fontWeight: "600" }}>{r.feed}</Text>
              </View>
              <Text style={{ color: t.textMuted, fontSize: 13.5, lineHeight: 19, marginBottom: 18 }}>
                Every scan now shows whether a food suits your dog. You can retake this anytime.
              </Text>
              <TouchableOpacity onPress={close} style={{ backgroundColor: t.good, borderRadius: 12, paddingVertical: 14, alignItems: "center", marginBottom: 10 }}>
                <Text style={{ color: t.onAccent, fontSize: 16, fontWeight: "800" }}>Done</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={reset} style={{ alignItems: "center", paddingVertical: 8 }}>
                <Text style={{ color: t.textMuted, fontSize: 14, fontWeight: "600" }}>Retake the quiz</Text>
              </TouchableOpacity>
              <Text style={{ color: t.textDim, fontSize: 12, lineHeight: 17, marginTop: 16 }}>{QUIZ_FINE_PRINT}</Text>
            </>
          )}
        </ScrollView>
      </View>
    </Modal>
  );
}
