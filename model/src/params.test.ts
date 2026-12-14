import { kind, type BlockParams } from "@platforma-open/milaboratories.mixcr-clonotyping-2.kind";
import {
  createPlDataTableStateV2,
  type ImportFileHandle,
  type ImportFileHandleIndex,
  type PlDataTableStateV2,
  type PlRef,
  type PObjectId,
} from "@platforma-sdk/model";
import { describe, expect, test } from "vitest";
import { dataModel, type BlockData } from "./index";
import { applyParams, templateParams } from "./params";

const defaults = (): BlockData => dataModel.getDefaultData().data;

/** Params as the block receives them: through JSON, which drops undefined keys, then the kind's parser. */
const asReceived = (params: BlockParams): BlockParams =>
  kind.parseInitializationParams(JSON.parse(JSON.stringify(params)));

const ref = (blockId: string, name: string): PlRef => ({ __isRef: true, blockId, name });

const indexFile = (path: string) =>
  `index://index/${encodeURIComponent(JSON.stringify({ storageId: "library", path }))}` as ImportFileHandleIndex;

const uploadFile = (path: string) =>
  `upload://upload/${encodeURIComponent(JSON.stringify({ localPath: path, pathSignature: "sig", sizeBytes: "10", modificationTime: "1" }))}` as ImportFileHandle;

/** Table view state the user changed: a sort on the QC table. */
function viewedTable(): PlDataTableStateV2 {
  const state = createPlDataTableStateV2();
  return {
    ...state,
    stateCache: [
      {
        sourceId: "qc-report",
        gridState: {},
        sorting: [
          {
            column: { type: "column", id: "reads" as PObjectId },
            ascending: false,
            naAndAbsentAreLeastValues: true,
          },
        ],
        hiddenColIds: [],
        sheetsState: [],
        filtersState: null,
        defaultFiltersState: null,
      },
    ],
    pTableParams: { ...state.pTableParams, sourceId: "qc-report" },
  } as PlDataTableStateV2;
}

/** Every field the params describe set, with an `index://` library file. */
function configured(): BlockData {
  return {
    ...defaults(),
    input: ref("block-reads", "pl7.app/sequencing/data"),
    inputLibrary: ref("block-library", "pl7.app/vdj/library"),
    libraryFile: indexFile("libraries/custom.json.gz"),
    isLibraryFileGzipped: true,

    preset: { type: "name", name: "milab-human-rna-tcr-umi-multiplex" },
    presetCommonName: "MiLaboratories Human TCR RNA Multiplex",
    isGenericPreset: false,
    species: "hsa",
    customSpecies: "",
    materialType: "rna",
    leftAlignmentMode: "floating",
    rightAlignmentMode: "rigid",
    tagPattern: "^(R1:*)\\^(UMI:N{12})(R2:*)",
    assembleClonesBy: "CDR3",
    assembleContigsBy: "VDJRegion",
    imputeGermline: true,
    chains: ["TCRAB"],
    scHeavyOnly: false,
    cloneClusteringMode: "relaxed",
    exportMinQuality: true,
    stopCodonTypes: ["amber", "opal"],
    stopCodonReplacements: { amber: "Q", opal: "W" },

    runMode: "dry",
    limitInput: 100000,
    perProcessMemGB: 32,
    perProcessCPUs: 8,

    customBlockLabel: "TCR clonotypes",
    title: "Reads (batch 2)",
  };
}

/** What the params do not describe: step overrides, the step-list snapshot, table view state. */
function withLocalState(data: BlockData): BlockData {
  return {
    ...data,
    stepResources: { align: { memFloor: 24, cap: 64 }, assemble: { cpuIntercept: 4 } },
    listStepsParams: {
      tagPattern: data.tagPattern,
      assembleClonesBy: data.assembleClonesBy,
      assembleContigsBy: data.assembleContigsBy,
      cloneClusteringMode: data.cloneClusteringMode,
    },
    tableState: viewedTable(),
  };
}

/** Files only this machine can open: they never reach the params. */
function withLocalFiles(data: BlockData): BlockData {
  return {
    ...data,
    libraryFile: uploadFile("/home/user/library.json"),
    preset: { type: "file", file: uploadFile("/home/user/preset.yaml") },
    presetCommonName: "preset.yaml",
  };
}

const samples: Record<string, () => BlockData> = {
  defaults,
  configured,
  "configured, with local state": () => withLocalState(configured()),
  "configured, with local files": () => withLocalFiles(withLocalState(configured())),
  "an index:// preset file": () => ({
    ...configured(),
    preset: { type: "file", file: indexFile("presets/custom.yaml") },
    presetCommonName: "custom.yaml",
  }),
};

describe("applyParams(d, templateParams(d)) is d", () => {
  for (const [name, make] of Object.entries(samples)) {
    test(name, () => {
      const data = make();
      expect(applyParams(data, asReceived(templateParams(data)))).toEqual(data);
    });
  }
});

describe("templateParams(applyParams(d, p)) does not depend on d", () => {
  for (const [paramsName, makeParams] of Object.entries(samples)) {
    for (const [dataName, makeData] of Object.entries(samples)) {
      test(`params of ${paramsName}, onto ${dataName}`, () => {
        const params = asReceived(templateParams(makeParams()));
        expect(templateParams(applyParams(makeData(), params))).toEqual(
          templateParams(applyParams(defaults(), params)),
        );
      });
    }
  }
});

describe("applyParams", () => {
  test("from defaults, it builds what init built from the same params", () => {
    // `init` took the params before `applyParams` existed: it spread them over the defaults of
    // four fields and a fresh table state.
    const oldInit = (params: BlockParams | undefined): BlockData => ({
      ...params,
      customBlockLabel: params?.customBlockLabel ?? "",
      chains: params?.chains ?? ["IG", "TCRAB", "TCRGD"],
      cloneClusteringMode: params?.cloneClusteringMode ?? "default",
      tableState: createPlDataTableStateV2(),
      runMode: params?.runMode ?? "full",
    });
    expect(defaults()).toEqual(oldInit(undefined));
    for (const params of [
      {},
      { input: ref("block-reads", "pl7.app/sequencing/data"), chains: ["IG"] },
      templateParams(configured()),
      templateParams(withLocalFiles(configured())),
    ]) {
      const received = asReceived(params);
      expect(applyParams(defaults(), received)).toEqual(oldInit(received));
    }
  });

  test("keeps the step overrides, the step-list snapshot and the table view state", () => {
    const current = withLocalState(configured());
    const result = applyParams(current, asReceived({ chains: ["IG"] }));
    expect(result.stepResources).toEqual(current.stepResources);
    expect(result.listStepsParams).toEqual(current.listStepsParams);
    expect(result.tableState).toEqual(current.tableState);
  });

  test("unsets what the params leave out, and defaults the fields that have a default", () => {
    const result = applyParams(withLocalState(configured()), asReceived({ chains: ["IG"] }));
    expect(result.input).toBeUndefined();
    expect(result.preset).toBeUndefined();
    expect(result.libraryFile).toBeUndefined();
    expect(result.tagPattern).toBeUndefined();
    expect(result.limitInput).toBeUndefined();
    expect(result.chains).toEqual(["IG"]);
    expect(result.runMode).toBe("full");
    expect(result.cloneClusteringMode).toBe("default");
    expect(result.customBlockLabel).toBe("");
  });

  test("keeps a local file the params cannot describe, and replaces it with one they bring", () => {
    const current = withLocalFiles(configured());
    const kept = applyParams(current, asReceived({}));
    expect(kept.libraryFile).toBe(current.libraryFile);
    expect(kept.preset).toEqual(current.preset);

    const libraryFile = indexFile("libraries/other.json");
    const replaced = applyParams(
      current,
      asReceived({ libraryFile, preset: { type: "name", name: "generic-amplicon" } }),
    );
    expect(replaced.libraryFile).toBe(libraryFile);
    expect(replaced.preset).toEqual({ type: "name", name: "generic-amplicon" });
  });

  test("keeps the gzip flag and species of a local library file it keeps", () => {
    const current: BlockData = {
      ...configured(),
      libraryFile: uploadFile("/home/user/library.json.gz"),
      isLibraryFileGzipped: true,
      customSpecies: "lama",
    };
    for (const params of [{}, templateParams(defaults()), { isLibraryFileGzipped: false }]) {
      const kept = applyParams(current, asReceived(params));
      expect(kept.libraryFile).toBe(current.libraryFile);
      expect(kept.isLibraryFileGzipped).toBe(true);
      expect(kept.customSpecies).toBe("lama");
    }
  });

  test("takes the gzip flag and species of a library file the params bring", () => {
    const current: BlockData = {
      ...configured(),
      libraryFile: uploadFile("/home/user/library.json.gz"),
      isLibraryFileGzipped: true,
      customSpecies: "lama",
    };
    const libraryFile = indexFile("libraries/other.json");
    const replaced = applyParams(
      current,
      asReceived({ libraryFile, isLibraryFileGzipped: false, customSpecies: "mmu" }),
    );
    expect(replaced.libraryFile).toBe(libraryFile);
    expect(replaced.isLibraryFileGzipped).toBe(false);
    expect(replaced.customSpecies).toBe("mmu");
  });
});
