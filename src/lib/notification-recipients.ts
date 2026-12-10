export function notificationNames(configured: string[] | undefined, fallback: string[]) {
  return [...new Set((configured?.length ? configured : fallback)
    .map((name) => name.trim().replace(/^@/, "").toLowerCase())
    .filter((name) => /^[a-z0-9_]{5,32}$/.test(name)))];
}