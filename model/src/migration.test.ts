import { kind } from "@platforma-open/milaboratories.mixcr-clonotyping-2.kind";
import { createPlDataTableStateV2, type PlRef } from "@platforma-sdk/model";
import { describe, expect, test } from "vitest";
import { blockArgs, blockSubtitle, dataModel, type BlockData } from "./index";
import { applyParams, templateParams } from "./params";

const ref = (blockId: string, name: string): PlRef => ({ __isRef: true, blockId, name });

/** Data a block of an old version saved: chains, label and clustering mode unset. */
function oldData(): BlockData {
  return {
    input: ref("block-reads", "pl7.app/sequencing/data"),
    preset: { type: "name", name: "milab-human-rna-tcr-umi-multiplex" },
    species: "hsa",
    title: "Reads (batch 2)",
    tableState: createPlDataTableStateV2(),
    runMode: "full",
  };
}

const migrate = (version: string, data: unknown): BlockData =>
  dataModel.migrate({ version, data }).data;

/** Old data at each version it can be stored at. */
const fromVersions: Record<string, (data: BlockData) => BlockData> = {
  v1: (data) => migrate("v1", { ...data, defaultBlockLabel: "Reads (batch 2) - " }),
  v2: (data) => migrate("v2", data),
};

for (const [version, migrateFrom] of Object.entries(fromVersions)) {
  describe(`migrating old data from ${version}`, () => {
    test("sets the unset fields to what the block ran with", () => {
      const migrated = migrateFrom(oldData());
      expect(migrated.chains).toEqual(["IG", "TCRAB", "TCRGD"]);
      expect(migrated.customBlockLabel).toBe("");
      expect(migrated.cloneClusteringMode).toBe("default");
    });

    test("makes a block with unset chains runnable, with all three receptor groups", () => {
      expect(() => blockArgs(oldData())).toThrow("Chains selection is required");
      expect(blockArgs(migrateFrom(oldData()))?.chains).toEqual(["IG", "TCRAB", "TCRGD"]);
    });

    test("keeps the subtitle and the args of a block with chains set", () => {
      const old = { ...oldData(), chains: ["IG"] };
      const migrated = migrateFrom(old);
      expect(blockSubtitle(migrated)).toBe(blockSubtitle(old));
      // The args carry the clustering mode as the data holds it. The workflow runs an unset one
      // as "default", so the only difference is one the run cannot see.
      expect(blockArgs(old)?.cloneClusteringMode).toBeUndefined();
      expect(blockArgs(migrated)?.cloneClusteringMode).toBe("default");
      expect({ ...blockArgs(migrated), cloneClusteringMode: undefined }).toEqual(blockArgs(old));
    });

    test("keeps the values the data holds", () => {
      for (const set of [
        { chains: ["TCRAB"], customBlockLabel: "TCR clonotypes", cloneClusteringMode: "off" },
        { chains: [], customBlockLabel: "", cloneClusteringMode: "relaxed" },
      ] as const) {
        const old = { ...oldData(), ...set, chains: [...set.chains] };
        expect(migrateFrom(old)).toEqual(old);
      }
    });

    test("applyParams(m, templateParams(m)) is m", () => {
      const roundTrip = (data: BlockData) =>
        applyParams(
          data,
          kind.parseInitializationParams(JSON.parse(JSON.stringify(templateParams(data)))),
        );
      for (const old of [
        oldData(),
        { ...oldData(), chains: ["IG"] },
        { tableState: createPlDataTableStateV2(), runMode: "full" as const },
      ]) {
        // Unmigrated, the unset fields come back as defaults.
        expect(roundTrip(old)).not.toEqual(old);
        const migrated = migrateFrom(old);
        expect(roundTrip(migrated)).toEqual(migrated);
      }
    });
  });
}
