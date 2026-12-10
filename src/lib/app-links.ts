export const DEFAULT_BOT_USERNAME = "SilverStallionBot";
export const TON_MANIFEST_PATH = "/api/public/tonconnect-manifest.json";

export function botLink(username: string | null | undefined) {
  const name = username?.trim().replace(/^@+/, "") || DEFAULT_BOT_USERNAME;
  if (!/^[a-zA-Z0-9_]{5,32}$/.test(name)) throw new Error("Invalid Telegram bot username");
  return `https://t.me/${name}`;
}

export function inviteLink(username: string | null | undefined, tgId: number) {
  if (!Number.isSafeInteger(tgId) || tgId <= 0) throw new Error("Open TALON in Telegram to invite");
  return `${botLink(username)}?startapp=r${tgId}`;
}

export function externalLink(value: string) {
  const url = new URL(value.trim());
  if (!["https:", "http:"].includes(url.protocol) || url.username || url.password) throw new Error("Invalid link");
  if (["t.me", "telegram.me", "www.t.me", "www.telegram.me"].includes(url.hostname.toLowerCase())) {
    url.protocol = "https:";
    url.hostname = "t.me";
  }
  return url;
}