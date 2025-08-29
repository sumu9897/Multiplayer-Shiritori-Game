export const LETTERS_RE = /^[a-zA-Z]+$/;

export function normalize(word) {
  return word.trim().toLowerCase();
}

export function lastLetter(word) {
  const s = normalize(word);
  return s[s.length - 1];
}

export async function validateWithDictionaryAPI(word) {
  const endpoint = `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`;
  try {
    const res = await fetch(endpoint);
    return res.ok;
  } catch {
    return false;
  }
}
