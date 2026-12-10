import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Check, Loader2, RefreshCw, Wallet } from "lucide-react";
import { toast } from "sonner";
import { Drawer, DrawerContent, DrawerTitle, DrawerDescription } from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { checkPayment, saveConnectedWallet, startPayment } from "@/lib/game.functions";
import { fmtGram } from "@/lib/game/format";
import type { GameState, PaymentIntent, PaymentKind } from "@/lib/game/types";
import { STATE_KEY } from "@/lib/game/use-game";
import { haptic } from "@/lib/telegram-webapp";
import { payWithTonConnect } from "@/lib/tonconnect";

interface PayRequest {
  kind: PaymentKind;
  item: string | null;
  title: string;
  image?: ReactNode;
  onPaid?: (intent: PaymentIntent) => void;
}

const Ctx = createContext<(r: PayRequest) => void>(() => undefined);
export const usePay = () => useContext(Ctx);
type Status = "idle" | "creating" | "ready" | "sending" | "checking" | "waiting" | "paid" | "expired";

export function PaymentProvider({ children }: { children: ReactNode }) {
  const qc = useQueryClient();
  const [req, setReq] = useState<PayRequest | null>(null);
  const [intent, setIntent] = useState<PaymentIntent | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const generation = useRef(0);
  const active = useRef(false);
  const sending = useRef(false);
  const checking = useRef(false);
  const confirmed = useRef(false);
  const sent = useRef(false);

  const stopPoll = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  }, []);

  const close = useCallback(() => {
    generation.current++;
    stopPoll();
    active.current = false;
    sending.current = false;
    checking.current = false;
    confirmed.current = false;
    sent.current = false;
    setReq(null);
    setIntent(null);
    setStatus("idle");
  }, [stopPoll]);

  useEffect(() => () => { generation.current++; stopPoll(); }, [stopPoll]);

  const open = useCallback((r: PayRequest) => {
    const s = qc.getQueryData<GameState>(STATE_KEY);
    if (!s || s.demo) { toast("Open TALON in Telegram to buy upgrades"); return; }
    if (active.current) return;
    active.current = true;
    const version = ++generation.current;
    confirmed.current = false;
    sent.current = false;
    haptic.tap();
    setReq(r);
    setIntent(null);
    setStatus("creating");
    void startPayment({ data: { kind: r.kind, item: r.item } }).then((i) => {
      if (version !== generation.current) return;
      setIntent(i);
      setStatus("ready");
    }).catch((e: Error) => {
      if (version !== generation.current) return;
      toast.error(e.message);
      close();
    });
  }, [qc, close]);

  const check = async (quiet = false): Promise<boolean> => {
    if (!intent || checking.current || confirmed.current) return confirmed.current;
    const version = generation.current;
    checking.current = true;
    if (!quiet) setStatus("checking");
    try {
      const r = await checkPayment({ data: { id: intent.id } });
      if (version !== generation.current) return true;
      if (r.status === "paid") {
        confirmed.current = true;
        stopPoll();
        setStatus("paid");
        haptic.success();
        toast.success("Payment confirmed — upgrade is live!");
        req?.onPaid?.(intent);
        void qc.invalidateQueries();
        timer.current = setTimeout(close, 1200);
        return true;
      }
      if (r.status === "expired") {
        stopPoll();
        setStatus("expired");
        return true;
      }
      if (!quiet) { setStatus("waiting"); toast("Payment is still pending. Check again shortly — don't pay twice."); }
    } catch (e) {
      if (version !== generation.current) return true;
      if (!quiet) { setStatus("waiting"); toast.error((e as Error).message); }
    } finally {
      if (version === generation.current) checking.current = false;
    }
    return false;
  };

  const startPolling = () => {
    stopPoll();
    setStatus("checking");
    const version = generation.current;
    let attempts = 0;
    const poll = async () => {
      if (version !== generation.current) return;
      attempts++;
      const done = await check(true);
      if (done || version !== generation.current) return;
      if (attempts >= 36) {
        setStatus("waiting");
        toast("Confirmation is taking longer. Check the payment again — don't pay twice.");
        return;
      }
      timer.current = setTimeout(() => void poll(), 5000);
    };
    timer.current = setTimeout(() => void poll(), 5000);
  };

  const payWallet = async () => {
    if (!intent || sending.current || sent.current) return;
    const version = generation.current;
    sending.current = true;
    setStatus("sending");
    try {
      const s = qc.getQueryData<GameState>(STATE_KEY);
      const address = await payWithTonConnect(intent, s?.settings.botUsername ?? null);
      if (version !== generation.current) return;
      sent.current = true;
      await saveConnectedWallet({ data: { address } }).catch(() => null);
      if (version !== generation.current) return;
      toast("Sent! Confirming on-chain…");
      startPolling();
    } catch (e) {
      if (version !== generation.current) return;
      setStatus("ready");
      const msg = (e as Error).message;
      if (!/reject|closed|not connected/i.test(msg)) toast.error(msg);
    } finally {
      if (version === generation.current) sending.current = false;
    }
  };

  const submitted = status === "checking" || status === "waiting" || status === "expired";
  return (
    <Ctx.Provider value={open}>
      {children}
      <Drawer open={!!req} onOpenChange={(o) => !o && close()}>
        <DrawerContent className="border-none bg-cream">
          <div className="mx-auto w-full max-w-[440px] px-5 pb-8 pt-2">
            <div className="flex items-center gap-4">
              {req?.image && <div className="size-20 shrink-0">{req.image}</div>}
              <div className="min-w-0">
                <DrawerTitle className="text-[22px] font-extrabold">{req?.title}</DrawerTitle>
                <DrawerDescription className="mt-0.5 text-[13px] font-semibold text-muted-foreground">Pay in GRAM on TON · confirms automatically</DrawerDescription>
              </div>
            </div>
            <div className="panel hue-lemon mt-5 px-5 py-6 text-center">
              <div className="eyebrow">Amount</div>
              <div className="display num mt-2 text-[54px]">{intent ? fmtGram(intent.amountGram) : "…"}<span className="ml-1.5 text-[22px]">GRAM</span></div>
            </div>
            {status === "creating" && <div className="mt-6 flex justify-center"><Loader2 className="size-6 animate-spin" /></div>}
            {intent && status !== "paid" && (
              <div className="mt-5 space-y-3">
                <Button size="lg" className="w-full" onClick={payWallet} disabled={status === "sending" || submitted}>
                  {status === "sending" ? <Loader2 className="animate-spin" /> : <Wallet />}
                  {status === "sending" ? "Opening wallet…" : submitted ? "Payment submitted" : "Connect wallet & pay"}
                </Button>
                {status === "checking" && <p role="status" className="flex items-center justify-center gap-2 text-[13px] font-semibold text-muted-foreground"><Loader2 className="size-4 animate-spin" /> Confirming payment automatically…</p>}
                {status === "waiting" && <><p role="status" className="text-center text-[13px] font-semibold text-muted-foreground">Awaiting confirmation. No need to pay again.</p><Button variant="glass" className="w-full" onClick={() => void check()}><RefreshCw /> Check payment</Button></>}
                {status === "expired" && <p role="status" className="text-center text-[13px] font-semibold text-destructive">This payment has expired. Contact the bot admin if you sent funds.</p>}
              </div>
            )}
            {status === "paid" && <div className="mt-6 flex flex-col items-center gap-2 text-center"><div className="grid size-14 animate-pop place-items-center rounded-full bg-success text-success-foreground"><Check className="size-7" /></div><div className="text-[17px] font-extrabold">Paid. Enjoy the boost!</div></div>}
          </div>
        </DrawerContent>
      </Drawer>
    </Ctx.Provider>
  );
}
