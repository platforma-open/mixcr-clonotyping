# @platforma-open/milaboratories.mixcr-clonotyping.model

## 3.35.2

### Patch Changes

- Updated dependencies [a357efc]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.kind@1.3.1

## 3.35.1

### Patch Changes

- e60cc42: On servers that retry out-of-memory jobs, MiXCR steps first request less memory (about two thirds of today's request; 80% for `assemble` sized from the clone estimate), and each automatic retry doubles it. Step settings show the lowered first request.
- 5b24c8a: Give single-cell samples rich in plasma cells more memory for `refineTagsAndSort` and `assemble`, so they no longer run out of memory.

## 3.35.0

### Minor Changes

- 57b8328: Declare `applyParams`, the inverse of `templateParams`: params are written onto the block's data, keeping per-step resource overrides, the table view state and local files the params cannot describe. A kept local library file keeps its gzip flag and species; params set those two only together with a library file of their own.

### Patch Changes

- 383b81a: Migrate data of old versions that leaves the receptor chains, the block label or the clone clustering mode unset to the values the block ran with: all three receptor groups, an empty label and the default clustering. A block with unset chains runs again with all three receptor groups, as old versions ran it.

## 3.34.1

### Patch Changes

- 459f882: Update the SDK to 1.98.

## 1.31.2

### Patch Changes

- b929477: Update the SDK (workflow-tengo 6.22.1): the block's renders and commands report into their action contexts, so the Desktop App shows what a running block is doing.

## 1.31.1

### Patch Changes

- 7f4cfec: Compute the block subtitle without opening the block

  Opening the block no longer rewrites its arguments, so a block run with Run All is not marked
  stale (with everything downstream) the first time someone opens it. The subtitle is computed
  from the block's settings: the input dataset label stored when the user picked the input,
  followed by the chosen chains. A block that was never opened, including one created from a
  template, now shows it too. Existing blocks show stale once after the update. The init-params
  contract no longer carries `defaultBlockLabel`; templates that still contain it keep loading.

- Updated dependencies [7f4cfec]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.kind@1.3.0

## 1.31.0

### Minor Changes

- 74e3b23: Size bulk and long-read `assemble` memory from align's clone estimate (`estimatedInitialClones`) and aligned read count instead of the .vdjca size. The estimate needs the align report of MiXCR 4.7.0-413-develop or later. UMI and single-cell presets, a global memory override, and a step override that sets more than the memory floor keep the .vdjca sizing. A step memory floor alone replaces the floor of the clone-estimate sizing, and the per-step settings show that floor for the steps it sizes.

  `align` memory floor 32 → 16 GiB. The ladder measured align floors of 4 GiB or less on small inputs; the 32 GiB peaks seen on app.hz were heap fill at the old grant.

  The single-cell clone export is named `mixcr exportClones cells`, apart from the bulk `mixcr exportClones`.

## 1.30.0

### Minor Changes

- 358d9ee: Add an optional "Assemble clones by" setting for the RNA-Seq and Exome-Seq presets. Left empty, clones are assembled into the longest contigs as before. A selected feature span replaces that assembly; CDR3 skips contig assembly.

### Patch Changes

- Updated dependencies [358d9ee]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.kind@1.2.0

## 1.29.1

### Patch Changes

- 35522d7: Release every package through npm trusted publishing (OIDC) so each package's trusted publisher is used before it expires.

## 1.29.0

### Minor Changes

- df9ac7f: Per-step resources. "Advanced Settings" gains a Per-step resources section: a memory floor per step, which beats the global memory override for that step and does not re-run finished samples, and a "List the steps of this preset" button that plans the steps before any run.
- df9ac7f: Run MiXCR as one exec per step, the steps `mixcr analyze --dry-run-json` plans for the preset, each with CPU and memory from one per-step table. Each step has its own log, carried in the log column in place of the single log; samples analysed before the update do not run again and keep their single log. The "Advanced Settings" memory and CPU overrides replace each step's grant, as before; the planning step takes neither. Presets that split the reads by a sample tag, and presets without qc checks, are rejected, and the settings say so under the preset picker before any run. Needs a MiXCR build with `--dry-run-json` (milaboratory/mixcr#2156). The MiTool steps are sized from the file each stages (parse from the reads, refine-tags and consensus from the `.mic`) in place of the flat 192 GiB `analyze` had; the refine, qc and planning grants are placeholders until profiled. Most steps now start at 32 GiB, below the 64 GiB floor every `analyze` had: align is a flat 32 GiB, and the MiTool, refine, assemble (UMI, cell and long-read), contig, cell and qc steps grow with their input from 32 GiB. Planning gets 4 GiB; bulk assemble, and any step without its own row, start at 64 GiB. A step that runs out of memory fails the sample with no retry: the "Advanced Settings" memory override, global or per step, is the way to raise it.

## 1.28.1

### Patch Changes

- 30380b6: Preset from file no longer inherits species, material type, alignment modes, tag pattern or assemble-by settings left over from a previously selected built-in preset

## 1.28.0

### Minor Changes

- d8c1472: Add the mandatory block kind and migrate the model to the new column access API

  The block now declares a `kind/` package carrying its identity and its
  init-params contract — the fields a project template supplies to seed a new
  instance. The model consumes them in `init` and projects the same set back out
  via `templateParams`, so export and apply are inverses. File-valued params are
  narrowed to `index://` handles, since an `upload://` handle names an import
  local to one machine and would not resolve after a template is applied
  elsewhere.

  Model column access moves off the removed/deprecated surface: `ColumnLazy` →
  `DataColumn`, `resultPool.getSpecByRef` → `Column(ref).getSpec()`, and all three
  `getPColumns()` call sites → `ColumnsCollection`, which resolves ids host-side
  instead of materialising specs and data in the sandbox.

### Patch Changes

- Updated dependencies [d8c1472]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.kind@1.1.0

## 1.27.2

### Patch Changes

- 32eb93e: SDK Update

## 1.27.1

### Patch Changes

- e0d7d85: fix: label fields made optional

## 1.27.0

### Minor Changes

- 6e46692: Allow single-cell VHH data analysis

## 1.26.0

### Minor Changes

- 1ed23a7: Add "Impute non-covered parts from germline" option for generic amplicon presets. When enabled, the block exports additional germline-imputed sequence columns for the gene-feature regions outside the assembling feature span (plus the full VDJRegion), reconstructing non-covered parts from the assigned V/J germline. Imputed sequences are not used for clonotype assembly. The option is shown only for presets that expose "Assemble clones by".

## 1.25.2

### Patch Changes

- 06c863f: Input dropdown now requires a `pl7.app/sampleId` axis on the dataset — multiplexed (pre-demux) datasets, which carry a `pl7.app/sampleGroupId` axis instead, no longer appear as valid inputs.

  When the dropdown would be empty, the settings panel now shows an inline hint:

  - multiplexed FASTQ detected → suggest adding a `FASTQ Demultiplexing` block;
  - no FASTQ at all → suggest adding/running a `Samples & Data` block.

## 1.25.1

### Patch Changes

- 6383f7a: Fix issue with sample label loader animation

## 1.25.0

### Minor Changes

- 9f6939b: Add Preview run mode to quickly validate settings on a fraction of reads before committing to a full analysis
  Update BlockModel to BlockModelV3
  Fix preset list not loading: args() now returns undefined instead of throwing when block is not yet configured, allowing the prerun to run independently of main args validation

## 1.24.1

### Patch Changes

- 6f30f09: Upgrade MiXCR to 4.7.0-300-develop, add MI_LICENSE_DEBUG env, fix assembleCells column error in SC QC report, show loading spinner while sample list loads

## 1.24.0

### Minor Changes

- 3c8ed71: stop codon replacement and dep updates

## 1.23.0

### Minor Changes

- 984f9d8: Support custom block title and running status

## 1.22.0

### Minor Changes

- 4f376a4: Columns with number of clonotypes dropped due stop codon or oof added to qc table. Dependencies updates

## 1.21.0

### Minor Changes

- 070fc0b: Min quality checkbox, refactored error correction, dep updates

## 1.20.0

### Minor Changes

- d9fe76f: Make receptors required from custom preset

## 1.19.0

### Minor Changes

- 480dfc5: generic presets added

## 1.18.2

### Patch Changes

- 40d9788: Update dependencies including MiXCR

## 1.18.1

### Patch Changes

- 4809b76: technical release

## 1.18.0

### Minor Changes

- 4fcd94b: relaxed mixcr assemble parameters for high diversity datasets

## 1.17.3

### Patch Changes

- a5e2509: sdk update

## 1.17.2

### Patch Changes

- 4c42a7a: Fix [blocks/mixcr-clonotyping] in the end of calculations results table starts to blink

## 1.17.1

### Patch Changes

- c337aa2: Fix [sdk/ui] Broken error propagation: block errors are not showing anymore

## 1.17.0

### Minor Changes

- dde56a2: Raw results export

## 1.16.2

### Patch Changes

- 0f20633: migrate to ts-builder

## 1.16.1

### Patch Changes

- 093974b: updating dependencies

## 1.16.0

### Minor Changes

- 9c3eda0: - Fix for block upgrade error, not able to show absent report table from previous results
  - Fix for region_not_covered error in junction length

## 1.15.0

### Minor Changes

- 78e7e7b: New section with QC report table

## 1.14.2

### Patch Changes

- 37f37ee: Updated SDK

## 1.14.1

### Patch Changes

- 8d013c1: Update sdk (use api v2)

## 1.14.0

### Minor Changes

- 4d7746d: Cell Linker Column & SDK Upgrade

## 1.13.1

### Patch Changes

- 63a2a9d: Update sdk: fix slide panel closing when modal dialog window is clicked (MILAB-3495 [blocks/mixcr-clonotyping] can’t upload custom preset by choosing file)

## 1.13.0

### Minor Changes

- a65fef4: Custom settings for memory and CPU count added

## 1.12.1

### Patch Changes

- c983163: SDK upgrade

## 1.12.0

### Minor Changes

- c58e60e: SDK Upgrade

## 1.11.2

### Patch Changes

- 1ca5594: Another memory requesting optimization

## 1.11.1

### Patch Changes

- fdf3e57: SDK Upgrade to fixed redundant partitioning of exports

## 1.11.0

### Minor Changes

- b1f6427: species added, visibility of chain columns set to optional, mixcr updated to 4.7.0-164-develop

## 1.10.2

### Patch Changes

- 90a29d2: SDK upgrade

## 1.10.1

### Patch Changes

- e03cacd: updating dependencies and republish software

## 1.10.0

### Minor Changes

- 4b789fc: Added CDR3 length; removed unnecessary columns; removed pf from outputs

## 1.9.2

### Patch Changes

- cd6367a: Added UI control to select receptor or chain

## 1.9.1

### Patch Changes

- e108f59: Dependency upgrade

## 1.9.0

### Minor Changes

- b5204ea: Adding chains to BlockArgs

## 1.8.1

### Patch Changes

- 3e7235c: Chains arg added to model

## 1.8.0

### Minor Changes

- 5ca4eb7: Check if custom library json file gzipped or not

## 1.7.0

### Minor Changes

- a370729: Custom library species corrected

## 1.6.0

### Minor Changes

- db3cc0a: Custom reference library from library builder block or file

## 1.5.1

### Patch Changes

- 392d6f3: Add and use @platforma-sdk/eslint-config package (MILAB-1128)

## 1.5.0

### Minor Changes

- 8652c07: new columns added

## 1.4.4

### Patch Changes

- 9454329: Update ui-vue to 1.21.21, model to 1.21.20

## 1.4.3

### Patch Changes

- 02b681a: use PlChartStackedBar component

## 1.4.2

### Patch Changes

- 87757bd: SDK upgrade

## 1.4.1

### Patch Changes

- 54155d9: SDK upgrade

## 1.4.0

### Minor Changes

- 9ccb1fd: Support of trace annotations; SDK upgrade

### Patch Changes

- 53d545e: Fix for empty chain name in report

## 1.3.2

### Patch Changes

- 1f25d8e: Output colums ordering. SDK upgrade, preset list fixes.

## 1.3.1

### Patch Changes

- af5b969: Fix for blinking dropdowns, align reports are now loaded as soon as possible, migration to new SDK.

## 1.3.0

### Minor Changes

- e6fb4f5: Fasta input support. Major SDK upgrade.

## 1.2.1

### Patch Changes

- dc4c8c7: SDK upgrade

## 1.2.0

### Minor Changes

- abd805e: Fix for export table columns for single-cell results

## 1.1.9

### Patch Changes

- 6c574ab: SDK upgrade

## 1.1.8

### Patch Changes

- 4e79c1d: Preset file support & SDK upgrade

## 1.1.7

### Patch Changes

- 5238326: SDK upgrade
- 5238326: Fix for reports for shotgun-type data where TRAD pseudo-chain may appear in alignment reports

## 1.1.6

### Patch Changes

- 9a99a0d: SDK upgrade
- 9a99a0d: fixes absence of mitool-based presets

## 1.1.5

### Patch Changes

- Logo update

## 1.1.4

### Patch Changes

- 9dc0ce6: update Quality Checks section

## 1.1.3

### Patch Changes

- cf5a66a: add visual reports

## 1.1.2

### Patch Changes

- 11fbc06: progress cell v1

## 1.1.1

### Patch Changes

- 99b1a7f: SDK upgrade & secrets API usage in workflow

## 1.1.0

### Minor Changes

- db5308b: migration to pl-open

## 1.0.1

### Patch Changes

- 3a4df33: Initial release
