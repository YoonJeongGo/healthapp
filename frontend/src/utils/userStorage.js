// src/utils/userStorage.js
const CURRENT_USER_KEY = "currentUser";
const DISPLAY_NAME_KEY = "loginName";

export const LEGACY_KEYS = [
  "customSelected",
  "trainingPlan.mode",
  "trainingPlan.mapping",
  "exerciseReason",
  "exerciseRecords",
];

export function getCurrentUser() {
  return localStorage.getItem(CURRENT_USER_KEY) || null;
}
export function getDisplayName() {
  return localStorage.getItem(DISPLAY_NAME_KEY) || null;
}
export function setCurrentUser(userId, displayName) {
  if (userId) localStorage.setItem(CURRENT_USER_KEY, userId);
  if (displayName) localStorage.setItem(DISPLAY_NAME_KEY, displayName);
  window.dispatchEvent(new Event("login-change"));
}
export function clearCurrentUser() {
  localStorage.removeItem(CURRENT_USER_KEY);
  localStorage.removeItem(DISPLAY_NAME_KEY);
  window.dispatchEvent(new Event("login-change"));
}
function userKey(userId, baseKey) {
  return `user:${userId}:${baseKey}`;
}
export function loadJSON(baseKey, fallback) {
  const uid = getCurrentUser();
  if (!uid) return fallback;
  try {
    const raw = localStorage.getItem(userKey(uid, baseKey));
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}
export function saveJSON(baseKey, value) {
  const uid = getCurrentUser();
  if (!uid) return;
  try {
    localStorage.setItem(userKey(uid, baseKey), JSON.stringify(value));
  } catch {}
}
export function loadString(baseKey, fallback = "") {
  const uid = getCurrentUser();
  if (!uid) return fallback;
  const v = localStorage.getItem(userKey(uid, baseKey));
  return v ?? fallback;
}
export function saveString(baseKey, value) {
  const uid = getCurrentUser();
  if (!uid) return;
  localStorage.setItem(userKey(uid, baseKey), value);
}
export function migrateLegacyToUser(userId) {
  if (!userId) return;
  try {
    LEGACY_KEYS.forEach((k) => {
      const raw = localStorage.getItem(k);
      if (raw == null) return;
      const target = userKey(userId, k);
      if (localStorage.getItem(target) == null) {
        localStorage.setItem(target, raw);
      }
      // 필요하면 전역 데이터 삭제하고 싶을 때 아래 주석 해제
      // localStorage.removeItem(k);
    });
  } catch {}
}
