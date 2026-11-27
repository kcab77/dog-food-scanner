/**
 * "My foods" (2026-11-27, Kyle: make the ingredient list as easy as possible).
 *
 * The last foods this phone scored, so an owner can reopen one with a tap instead of
 * scanning the bag again. Kept on the phone only (AsyncStorage) — nothing is sent
 * anywhere. Newest first, at most MAX, one entry per food.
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
const MAX = 15;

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

/** Add (or move to the top) a food that was just scored. */
export async function rememberFood(food: MyFood): Promise<MyFood[]> {
  if (!food.raw || food.raw.trim().length < 10) return loadMyFoods();
  const k = keyOf(food);
  const rest = (await loadMyFoods()).filter((f) => keyOf(f) !== k);
  return save([food, ...rest].slice(0, MAX));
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
