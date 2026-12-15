import type { StepResources } from "./args";

/** The fields of a workflow sizing row a per-step override may replace. */
export type StepRule = {
  memFloor: number;
  memIntercept: number;
  memSlope: number;
  cap?: number;
  cpuIntercept: number;
  cpuSlope?: number;
};

/**
 * What `step-defaults.tpl.tengo` reports: the planned steps, or why there are none. `cloneFloor`
 * is set on a step sized from align's clone estimate: the least memory that sizing grants.
 * `sizedBy` is "umis" on a step sized from the UMI count, which only raises `defaultRule`.
 * `retries` is true where the backend retries an out-of-memory job: `defaultRule` and `cloneFloor`
 * are then the lowered first attempt, and each retry doubles the request.
 */
export type StepDefaults =
  | {
      steps: {
        step: string;
        class: string;
        defaultRule: StepRule;
        cloneFloor?: number;
        sizedBy?: "umis";
        retries?: true;
      }[];
      error?: undefined;
    }
  | { error: string; steps?: undefined };

/** What `preset-support.tpl.tengo` reports: whether the block runs the selected preset. */
export type PresetSupport =
  | { supported: true; reason?: undefined }
  | { supported: false; reason: string };

/** Drops steps whose override sets no field, so clearing a row leaves no trace in the args. */
export function dropEmptyOverrides(o: StepResources | undefined): StepResources | undefined {
  if (o === undefined) return undefined;
  const kept = Object.entries(o)
    .map(
      ([step, v]) =>
        [step, Object.fromEntries(Object.entries(v).filter(([, x]) => x !== undefined))] as const,
    )
    .filter(([, v]) => Object.keys(v).length > 0);
  return kept.length > 0 ? Object.fromEntries(kept) : undefined;
}
