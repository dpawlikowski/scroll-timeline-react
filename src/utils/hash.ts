/**
 * Fast DJB2 hash algorithm for generating unique, stable string IDs.
 * Used for preventing duplicate keyframes generation in custom animations.
 * 
 * @param str The string to hash
 * @returns A base36 string representation of the hash
 */
export function hashString(str: string): string {
  let hash = 5381;
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 33) ^ str.charCodeAt(i);
  }
  return (hash >>> 0).toString(36);
}
