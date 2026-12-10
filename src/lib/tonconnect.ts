import type { TonConnectUI } from "@tonconnect/ui";
import type { PaymentIntent } from "./game/types";
import { botLink, TON_MANIFEST_PATH } from "./app-links";

let instance: TonConnectUI | null = null;

async function getUI(botUsername: string | null) {
  if (instance) return instance;
  const { TonConnectUI } = await import("@tonconnect/ui");
  instance = new TonConnectUI({
    manifestUrl: `${window.location.origin}${TON_MANIFEST_PATH}`,
    actionsConfiguration: { twaReturnUrl: `${botLink(botUsername)}?startapp` as `${string}://${string}` },
  });
  return instance;
}

function openAndWaitConnected(ui: TonConnectUI) {
  return new Promise<void>((resolve, reject) => {
    if (ui.connected) return resolve();
    let offStatus = () => {};
    let offModal = () => {};
    let settled = false;
    const finish = (error?: Error) => {
      if (settled) return;
      settled = true;
      clearTimeout(timeout);
      offStatus();
      offModal();
      if (error) reject(error); else resolve();
    };
    const timeout = setTimeout(() => finish(new Error("Wallet connection timed out. Please try again.")), 120_000);
    offStatus = ui.onStatusChange((w) => { if (w) finish(); }, (error) => finish(error));
    offModal = ui.onModalStateChange((s) => { if (s.status === "closed" && !ui.connected) finish(new Error("Wallet not connected")); });
    void ui.openModal().then(() => { if (ui.connected) finish(); }).catch((error: Error) => finish(error));
  });
}

async function accountAddress(ui: TonConnectUI) {
  const account = ui.account;
  if (!account) return null;
  const { CHAIN, toUserFriendlyAddress } = await import("@tonconnect/sdk");
  if (account.chain !== CHAIN.MAINNET) throw new Error("Switch your wallet to TON mainnet before continuing");
  return toUserFriendlyAddress(account.address, false);
}

/** Restores an existing TON Connect session without opening a wallet modal. */
export async function restoreTonWallet(botUsername: string | null) {
  const ui = await getUI(botUsername);
  await ui.connectionRestored;
  return accountAddress(ui);
}

export async function connectTonWallet(botUsername: string | null, change = false) {
  const ui = await getUI(botUsername);
  await ui.connectionRestored;
  if (change && ui.connected) await ui.disconnect();
  if (!ui.connected) {
    await openAndWaitConnected(ui);
  }
  const address = await accountAddress(ui);
  if (!address) throw new Error("Wallet address is unavailable");
  return address;
}

export async function payWithTonConnect(intent: PaymentIntent, botUsername: string | null) {
  const ui = await getUI(botUsername);
  const address = await connectTonWallet(botUsername);
  await ui.sendTransaction({
    validUntil: Math.floor(Date.now() / 1000) + 600,
    messages: [{ address: intent.address, amount: intent.nano, payload: intent.payload }],
  });
  return address;
}
