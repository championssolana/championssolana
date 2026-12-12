/**
 * CHAMPIONS — integer money math.
 *
 * Floats appear in exactly one place: USD figures shown to humans, which are
 * display-only and never fed back into a calculation.
 */

export const LAMPORTS_PER_SOL = 1_000_000_000n;
export const BPS_DENOMINATOR = 10_000n;

export class MoneyError extends Error {}

export interface SplitResult { buyback: bigint; treasury: bigint }

/**
 * Split by basis points, integer-exact.
 *
 * The remainder always goes to treasury: buyback is the number published and
 * burned against, so it must never round *up* past what was allocated.
 */
export function splitByBps(amount: bigint, buybackBps: bigint): SplitResult {
  if (amount < 0n) throw new MoneyError("cannot split a negative amount");
  if (buybackBps < 0n || buybackBps > BPS_DENOMINATOR) {
    throw new MoneyError(`buybackBps out of range: ${buybackBps}`);
  }
  const buyback = (amount * buybackBps) / BPS_DENOMINATOR;
  return { buyback, treasury: amount - buyback };
}

export interface AllocatableInput {
  /** Lamports that arrived in THIS claim. Never the wallet balance. */
  claimedRaw: bigint;
  networkFeeRaw: bigint;
  minCycleRaw: bigint;
}

export type AllocatableResult =
  | { kind: "execute"; allocatableRaw: bigint; reserveRefundRaw: bigint }
  | { kind: "roll_forward"; reason: string; allocatableRaw: bigint };

/**
 * What a cycle may actually spend.
 *
 * THE TRAP THIS PREVENTS: splitting the wallet *balance* rather than the
 * claimed amount. That re-splits the permanent 0.05 SOL gas reserve every
 * cycle and drains it within a few runs, while looking perfectly healthy in
 * testing. The reserve is never passed in here — it cannot be spent because it
 * is not visible to the function that spends.
 */
export function computeAllocatable(input: AllocatableInput): AllocatableResult {
  const { claimedRaw, networkFeeRaw, minCycleRaw } = input;
  if (claimedRaw < 0n || networkFeeRaw < 0n) {
    throw new MoneyError("claimed and network fee must be non-negative");
  }
  const allocatableRaw = claimedRaw - networkFeeRaw;
  if (allocatableRaw <= 0n) {
    return { kind: "roll_forward", reason: "network fees exceeded the claim", allocatableRaw: 0n };
  }
  if (allocatableRaw < minCycleRaw) {
    return {
      kind: "roll_forward",
      reason: `below minimum cycle size (${formatSol(allocatableRaw)} < ${formatSol(minCycleRaw)} SOL)`,
      allocatableRaw,
    };
  }
  return { kind: "execute", allocatableRaw, reserveRefundRaw: networkFeeRaw };
}

export function spendableBalance(balanceRaw: bigint, reserveRaw: bigint): bigint {
  const spendable = balanceRaw - reserveRaw;
  return spendable > 0n ? spendable : 0n;
}

export function isBelowReserve(balanceRaw: bigint, reserveRaw: bigint): boolean {
  return balanceRaw < reserveRaw;
}

export function minOutWithSlippage(quotedOutRaw: bigint, maxSlippageBps: bigint): bigint {
  if (maxSlippageBps < 0n || maxSlippageBps >= BPS_DENOMINATOR) {
    throw new MoneyError(`maxSlippageBps out of range: ${maxSlippageBps}`);
  }
  return (quotedOutRaw * (BPS_DENOMINATOR - maxSlippageBps)) / BPS_DENOMINATOR;
}

export function toDecimalString(raw: bigint, decimals: number): string {
  const negative = raw < 0n;
  const abs = negative ? -raw : raw;
  const base = 10n ** BigInt(decimals);
  const frac = (abs % base).toString().padStart(decimals, "0").replace(/0+$/, "");
  const body = frac.length > 0 ? `${abs / base}.${frac}` : (abs / base).toString();
  return negative ? `-${body}` : body;
}

export function formatSol(lamports: bigint): string {
  return toDecimalString(lamports, 9);
}
