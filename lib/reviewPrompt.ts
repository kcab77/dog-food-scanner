// "Rate PawGrade" after the 3rd real scan (Kyle, 2026-12-04: "add a rate PawGrade after 3 scans").
// Uses Apple's own review sheet (expo-store-review). Apple decides whether it actually appears
// (at most 3 times a year, and never in TestFlight builds), so this asks once and never nags.
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as StoreReview from "expo-store-review";

const COUNT_KEY = "scans_for_review";
const ASKED_KEY = "review_prompt_asked";
const ASK_AFTER = 3;

/** Call after a real (non-demo, non-rescore) scan finishes scoring. Never throws. */
export async function countScanAndMaybeAskForReview(): Promise<boolean> {
  try {
    const n = Number((await AsyncStorage.getItem(COUNT_KEY)) || "0") + 1;
    await AsyncStorage.setItem(COUNT_KEY, String(n));
    if (n < ASK_AFTER) return false;
    if (await AsyncStorage.getItem(ASKED_KEY)) return false;
    if (!(await StoreReview.isAvailableAsync())) return false;
    await AsyncStorage.setItem(ASKED_KEY, new Date().toISOString());
    // Let them see their score first.
    setTimeout(() => { StoreReview.requestReview().catch(() => {}); }, 2500);
    return true;
  } catch {
    return false;
  }
}
