/**
 * Scan history — "My foods" (2026-11-27) → the History tab (2026-11-28, Kyle: "make it so
 * the history log stays after each scan so you can go back and see it").
 *
 * The foods this phone scored, so an owner can reopen one with a tap instead of scanning
 * the bag again. Kept on the phone only (AsyncStorage) — nothing is sent anywhere, and it
 * survives closing the app (not deleting it). Newest first, at most MAX, one entry per
 * food (scanning the same food again moves it to the top with the new date).
 *
 * The label numbers are kept with the food so a reopened food scores exactly as it
 * did the first time.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';

export type MyFoodNutrition = {
  protein_pct: number | null;
  fat_pct: number | null;
  fiber_pct: number | null;
  moisture_pct: number | null;
  carb_pct: number | null;
  omega_ratio: string | null;
} | null;

export type MyFood = {
  name: string;
  raw: string;
  processing: string;
  score: number;
  grade: string;
  at: number;
  nutrition: MyFoodNutrition;
};

const KEY = 'pg_my_foods';
const MAX = 50;

/** Same food = same ingredient list (names vary: "Scanned Product", typos…). */
const keyOf = (f: Pick<MyFood, 'raw'>) =>
  f.raw.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().slice(0, 160);

export async function loadMyFoods(): Promise<MyFood[]> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list.filter((f) => f && typeof f.raw === 'string' && typeof f.name === 'string') : [];
  } catch {
    return [];
  }
}

async function save(list: MyFood[]): Promise<MyFood[]> {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    /* storage full or unavailable — the list just won't persist */
  }
  return list;
}

/** Add (or move to the top) a food that was just scored. `keepDate`: it's the same scan
 *  being looked at again (opened from History, food type changed) — keep the date it was
 *  first scanned, so History doesn't call last week's food "Today". */
export async function rememberFood(food: MyFood, opts: { keepDate?: boolean } = {}): Promise<MyFood[]> {
  if (!food.raw || food.raw.trim().length < 10) return loadMyFoods();
  const k = keyOf(food);
  const all = await loadMyFoods();
  const existing = all.find((f) => keyOf(f) === k);
  const entry = opts.keepDate && existing ? { ...food, at: existing.at } : food;
  return save([entry, ...all.filter((f) => keyOf(f) !== k)].slice(0, MAX));
}

export async function clearMyFoods(): Promise<MyFood[]> {
  return save([]);
}

export async function forgetFood(food: Pick<MyFood, 'raw'>): Promise<MyFood[]> {
  const k = keyOf(food);
  return save((await loadMyFoods()).filter((f) => keyOf(f) !== k));
}

/** "Today" / "Yesterday" / "3 days ago" / "Nov 2". */
export function whenScanned(at: number, now = Date.now()): string {
  const day = 86400000;
  const startOfToday = new Date(now).setHours(0, 0, 0, 0);
  if (at >= startOfToday) return 'Today';
  if (at >= startOfToday - day) return 'Yesterday';
  const days = Math.floor((startOfToday - at) / day) + 1;
  if (days <= 6) return `${days} days ago`;
  return new Date(at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}
