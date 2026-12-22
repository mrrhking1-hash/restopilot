/* ----------------------------------------------------------
   Restaurant (tenant) context
   - Restaurant id comes from `?restaurant=<slug>` in the URL,
     persisted in localStorage for convenience.
   - Defaults to `restopilot` so existing links/history keep working.
   ---------------------------------------------------------- */
export const DEFAULT_RESTAURANT_ID = 'restopilot';
const RESTAURANT_STORAGE_KEY = 'restopilot_restaurant_id';

export function sanitizeRestaurantId(value) {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
}

export function getRestaurantId() {
  try {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = sanitizeRestaurantId(params.get('restaurant'));
    if (fromUrl) {
      if (window.localStorage.getItem(RESTAURANT_STORAGE_KEY) !== fromUrl) {
        window.localStorage.setItem(RESTAURANT_STORAGE_KEY, fromUrl);
      }
      return fromUrl;
    }
    const stored = sanitizeRestaurantId(window.localStorage.getItem(RESTAURANT_STORAGE_KEY));
    if (stored) return stored;
  } catch (_) { /* ignore */ }
  return DEFAULT_RESTAURANT_ID;
}

export function setRestaurantId(value) {
  const id = sanitizeRestaurantId(value) || DEFAULT_RESTAURANT_ID;
  try { window.localStorage.setItem(RESTAURANT_STORAGE_KEY, id); } catch (_) { /* ignore */ }
  return id;
}

/**
 * Scope a localStorage key to the current restaurant.
 * The default restaurant keeps the historical `restopilot_*` keys so
 * existing browsers keep their data with no migration step.
 */
export function tenantKey(name, restaurantId = getRestaurantId()) {
  const rid = sanitizeRestaurantId(restaurantId) || DEFAULT_RESTAURANT_ID;
  return rid === DEFAULT_RESTAURANT_ID ? 'restopilot_' + name : 'restopilot_' + rid + '_' + name;
}

export function restaurantCollectionSegments(restaurantId = getRestaurantId()) {
  return ['restaurants', sanitizeRestaurantId(restaurantId) || DEFAULT_RESTAURANT_ID];
}

export function memberEmailKey(email) {
  return String(email || '').trim().toLowerCase();
}
