import type { BlockParams } from "@platforma-open/milaboratories.mixcr-clonotyping-2.kind";
import {
  isImportFileHandleIndex,
  type ImportFileHandle,
  type ImportFileHandleIndex,
} from "@platforma-sdk/model";
import type { BlockData } from "./index";

/** What the fields with a default hold in a new block, until the user or the params set them. */
export function paramDefaults(): Pick<
  BlockData,
  "customBlockLabel" | "chains" | "cloneClusteringMode" | "runMode"
> {
  return {
    customBlockLabel: "",
    chains: ["IG", "TCRAB", "TCRGD"],
    cloneClusteringMode: "default",
    runMode: "full",
  };
}

/**
 * Projects block data onto the kind's params, for template export — the inverse of
 * {@link applyParams}.
 *
 * `tableState` is view state and never crosses the boundary. File-valued fields are dropped
 * unless they are `index://` handles: an `upload://` handle names an import local to this
 * machine and would resolve nowhere else. The library file's gzip flag and species describe the
 * file, so they cross only with it.
 */
export function templateParams(data: BlockData): BlockParams {
  const libraryFile = portableHandle(data.libraryFile);
  return {
    input: data.input,
    inputLibrary: data.inputLibrary,
    libraryFile,
    isLibraryFileGzipped: libraryFile === undefined ? undefined : data.isLibraryFileGzipped,

    preset: portablePreset(data.preset),
    presetCommonName: data.presetCommonName,
    isGenericPreset: data.isGenericPreset,
    species: data.species,
    customSpecies: libraryFile === undefined ? undefined : data.customSpecies,
    materialType: data.materialType,
    leftAlignmentMode: data.leftAlignmentMode,
    rightAlignmentMode: data.rightAlignmentMode,
    tagPattern: data.tagPattern,
    assembleClonesBy: data.assembleClonesBy,
    assembleContigsBy: data.assembleContigsBy,
    imputeGermline: data.imputeGermline,
    chains: data.chains,
    scHeavyOnly: data.scHeavyOnly,
    cloneClusteringMode: data.cloneClusteringMode,
    exportMinQuality: data.exportMinQuality,
    stopCodonTypes: data.stopCodonTypes,
    stopCodonReplacements: data.stopCodonReplacements,

    runMode: data.runMode,
    limitInput: data.limitInput,
    perProcessMemGB: data.perProcessMemGB,
    perProcessCPUs: data.perProcessCPUs,
    // `stepResources` stays out: a per-step override is tuned to one cluster, and a template may
    // open on another.

    customBlockLabel: data.customBlockLabel,
    title: data.title,
  };
}

/**
 * Puts params onto block data — the inverse of {@link templateParams}. A block created from
 * params gets them on top of its defaults; a block reconfigured by them gets them on top of its
 * current data.
 *
 * Every field the params name is written from them; one they leave out is unset, or takes its
 * default from {@link paramDefaults}. The two file fields are the exception: the projection
 * drops a local `upload://` file, so params without one say nothing about it, and the data keeps
 * a local library file or preset file of its own. A portable `index://` file would have been
 * projected, so it is unset like any other field. The library file's gzip flag and species go
 * with the file: params set them only when they bring a library file, and otherwise the data
 * keeps its own, so a kept local `.json.gz` library keeps the flag and species it needs.
 *
 * Never projected, so kept: `stepResources`, the `listStepsParams` snapshot and `tableState`.
 */
export function applyParams(data: BlockData, params: BlockParams): BlockData {
  const defaults = paramDefaults();
  const library = params.libraryFile === undefined ? data : params;
  return {
    ...data,
    input: params.input,
    inputLibrary: params.inputLibrary,
    libraryFile: params.libraryFile ?? localHandle(data.libraryFile),
    isLibraryFileGzipped: library.isLibraryFileGzipped,

    preset: params.preset ?? localPreset(data.preset),
    presetCommonName: params.presetCommonName,
    isGenericPreset: params.isGenericPreset,
    species: params.species,
    customSpecies: library.customSpecies,
    materialType: params.materialType,
    leftAlignmentMode: params.leftAlignmentMode,
    rightAlignmentMode: params.rightAlignmentMode,
    tagPattern: params.tagPattern,
    assembleClonesBy: params.assembleClonesBy,
    assembleContigsBy: params.assembleContigsBy,
    imputeGermline: params.imputeGermline,
    chains: params.chains ?? defaults.chains,
    scHeavyOnly: params.scHeavyOnly,
    cloneClusteringMode: params.cloneClusteringMode ?? defaults.cloneClusteringMode,
    exportMinQuality: params.exportMinQuality,
    stopCodonTypes: params.stopCodonTypes,
    stopCodonReplacements: params.stopCodonReplacements,

    runMode: params.runMode ?? defaults.runMode,
    limitInput: params.limitInput,
    perProcessMemGB: params.perProcessMemGB,
    perProcessCPUs: params.perProcessCPUs,

    customBlockLabel: params.customBlockLabel ?? defaults.customBlockLabel,
    title: params.title,
  };
}

// ---------------------------------------------------------------------------
// Internals
// ---------------------------------------------------------------------------

/** Keeps a file handle only if it survives leaving this machine. */
function portableHandle(handle: ImportFileHandle | undefined): ImportFileHandleIndex | undefined {
  return handle !== undefined && isImportFileHandleIndex(handle) ? handle : undefined;
}

function portablePreset(preset: BlockData["preset"]): BlockParams["preset"] {
  if (preset === undefined) return undefined;
  if (preset.type === "name") return preset;
  const file = portableHandle(preset.file);
  return file === undefined ? undefined : { type: "file", file };
}

/** The handle {@link portableHandle} drops, which params can never describe. */
function localHandle(handle: ImportFileHandle | undefined): ImportFileHandle | undefined {
  return handle !== undefined && portableHandle(handle) === undefined ? handle : undefined;
}

/** The preset {@link portablePreset} drops: a preset file local to this machine. */
function localPreset(preset: BlockData["preset"]): BlockData["preset"] {
  return preset !== undefined && portablePreset(preset) === undefined ? preset : undefined;
}
