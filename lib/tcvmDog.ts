// Hot dog / cold dog: the TCVM constitution quiz (Kyle, 2026-12-04).
//
// SOURCES (Kyle's own; his NotebookLM "TCVM" notebook wasn't exported to Drive, so these are what
// it produced or he wrote):
//   - his NotebookLM TCVM infographic (assets/images/tcvm-energetic-bowl.jpg): the "Hot" pet (red
//     ears, panting, inflammation, seeks cool surfaces, red eyes/tongue) and the "Cold" pet
//     (stiffness, chilly limbs, low energy, pale tongue, weak hind end, slow to get moving)
//   - his vault note "TCVM Food Therapy — The Energetic Bowl": hot = seeks cool surfaces, pants
//     readily, red tongue, red eyes, always thirsty, restless at night, red itchy skin; cold = seeks
//     blankets and sun, cold extremities, pale tongue, low energy, stiff mornings, softer stool;
//     neutral = no strong signs, rotate freely; "only be strict about avoiding warming proteins if
//     a dog is showing active heat signs"
//   - his TCVM chart (Kyle 2026-12-04: the infographic wins): cooling = duck, rabbit, cod, whitefish;
//     neutral = beef, pork, turkey; warming = chicken, venison, lamb.
import AsyncStorage from "@react-native-async-storage/async-storage";

export type DogTemp = "hot" | "cold" | "neutral";
export type QuizAnswer = { label: string; score: 1 | 0 | -1 }; // +1 hot, -1 cold

export const TCVM_QUIZ: { q: string; answers: QuizAnswer[] }[] = [
  {
    q: "Where does your dog like to lie down?",
    answers: [
      { label: "Cool floors, tile, the bathroom", score: 1 },
      { label: "Anywhere, it depends", score: 0 },
      { label: "Blankets, sunny spots, by the heater", score: -1 },
    ],
  },
  {
    q: "How much does your dog pant?",
    answers: [
      { label: "A lot, even when resting or in mild weather", score: 1 },
      { label: "Only after exercise or on hot days", score: 0 },
      { label: "Hardly ever", score: -1 },
    ],
  },
  {
    q: "Lift the lip. What color is the tongue?",
    answers: [
      { label: "Deep red", score: 1 },
      { label: "Healthy pink", score: 0 },
      { label: "Pale pink", score: -1 },
    ],
  },
  {
    q: "How much does your dog drink?",
    answers: [
      { label: "Always at the water bowl", score: 1 },
      { label: "A normal amount", score: 0 },
      { label: "Not much", score: -1 },
    ],
  },
  {
    q: "What's your dog's energy like?",
    answers: [
      { label: "Restless, especially at night", score: 1 },
      { label: "Steady", score: 0 },
      { label: "Low energy, stiff and slow in the mornings", score: -1 },
    ],
  },
  {
    q: "Which sounds most like your dog?",
    answers: [
      { label: "Red, itchy skin or red eyes", score: 1 },
      { label: "None of these", score: 0 },
      { label: "Cold paws or ears, or softer stools", score: -1 },
    ],
  },
];

export function tempFromScore(total: number): DogTemp {
  return total >= 2 ? "hot" : total <= -2 ? "cold" : "neutral";
}

export const TEMP_RESULT: Record<DogTemp, { title: string; icon: string; body: string; feed: string }> = {
  hot: {
    title: "Your dog runs hot",
    icon: "🔥",
    body: "In TCVM, a hot dog does best when the bowl leans cooling. Feed against the heat.",
    feed: "Cooling: duck, rabbit, cod, whitefish. Fine: beef, pork, turkey. Limit as a staple: chicken, venison, lamb.",
  },
  cold: {
    title: "Your dog runs cold",
    icon: "❄️",
    body: "In TCVM, a cold dog does best when the bowl leans warming.",
    feed: "Warming: chicken, venison, lamb. Fine: beef, pork, turkey. Go easy on: duck, rabbit, whitefish.",
  },
  neutral: {
    title: "Your dog is balanced",
    icon: "⚖️",
    body: "No strong signs either way, like most dogs. Rotate proteins freely.",
    feed: "Only get strict if your dog starts showing heat signs: panting, red skin, always thirsty.",
  },
};

export const QUIZ_FINE_PRINT =
  "TCVM (Traditional Chinese Veterinary Medicine) is a traditional framework, not something trials have tested. " +
  "It's not a diagnosis: nonstop thirst, red eyes or stiffness can also be medical, so mention them to your vet.";

const KEY = "tcvm_dog_temp";

export async function getDogTemp(): Promise<DogTemp | null> {
  try {
    const v = await AsyncStorage.getItem(KEY);
    return v === "hot" || v === "cold" || v === "neutral" ? v : null;
  } catch {
    return null;
  }
}

export async function setDogTemp(v: DogTemp): Promise<void> {
  try { await AsyncStorage.setItem(KEY, v); } catch {}
}

// First-launch TCVM step (Kyle, 2026-12-05: "start with the TCVM quiz to get people engaged first,
// then scan; put an option to skip it and just scan"). Shown once: after the quiz, or after Skip.
const INTRO_KEY = "tcvm_intro_seen_v1";

/** True when the first-launch "hot dog or cold dog?" step should show: never seen, no result saved. */
export async function shouldShowTcvmIntro(): Promise<boolean> {
  try {
    if (await AsyncStorage.getItem(INTRO_KEY)) return false;
    return (await getDogTemp()) === null;
  } catch {
    return false;
  }
}

export async function markTcvmIntroSeen(): Promise<void> {
  try { await AsyncStorage.setItem(INTRO_KEY, "1"); } catch {}
}

/** One line on a scan: does this food suit this dog? food = the v2 energetics overall. */
export function matchLine(dog: DogTemp, food: string): string | null {
  if (food === "Unknown") return null;
  if (dog === "neutral") return "⚖️ Your dog is balanced, so any protein works. Rotate.";
  if (dog === "hot") {
    if (food === "Cooling") return "✅ Good match: a cooling food for a dog who runs hot.";
    if (food === "Warming") return "⚠️ This food runs warm, and your dog runs hot. Look for duck, rabbit or whitefish.";
    if (food === "Mixed") return "🔄 Mixed: some warming protein. Fine now and then for a hot dog; cooling is better as a staple.";
    return "⚖️ Neutral food: fine for a hot dog. Cooling proteins suit even better.";
  }
  if (food === "Warming") return "✅ Good match: a warming food for a dog who runs cold.";
  if (food === "Cooling") return "⚠️ This food runs cool, and your dog runs cold. Chicken, venison or lamb suit better.";
  if (food === "Mixed") return "🔄 Mixed: fine for a cold dog. Warming proteins suit even better.";
  return "⚖️ Neutral food: fine for a cold dog. Warming proteins suit even better.";
}
