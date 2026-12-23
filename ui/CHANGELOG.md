# @platforma-open/milaboratories.mixcr-clonotyping.ui

## 3.35.2

### Patch Changes

- @platforma-open/milaboratories.mixcr-clonotyping-2.model@3.35.2

## 3.35.1

### Patch Changes

- e60cc42: On servers that retry out-of-memory jobs, MiXCR steps first request less memory (about two thirds of today's request; 80% for `assemble` sized from the clone estimate), and each automatic retry doubles it. Step settings show the lowered first request.
- 5b24c8a: Give single-cell samples rich in plasma cells more memory for `refineTagsAndSort` and `assemble`, so they no longer run out of memory.
- Updated dependencies [e60cc42]
- Updated dependencies [5b24c8a]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@3.35.1

## 3.35.0

### Patch Changes

- Updated dependencies [57b8328]
- Updated dependencies [383b81a]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@3.35.0

## 3.34.1

### Patch Changes

- 459f882: Update the SDK to 1.98.
- Updated dependencies [459f882]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@3.34.1

## 1.30.2

### Patch Changes

- b929477: Update the SDK (workflow-tengo 6.22.1): the block's renders and commands report into their action contexts, so the Desktop App shows what a running block is doing.
- Updated dependencies [b929477]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.31.2

## 1.30.1

### Patch Changes

- 7f4cfec: Compute the block subtitle without opening the block

  Opening the block no longer rewrites its arguments, so a block run with Run All is not marked
  stale (with everything downstream) the first time someone opens it. The subtitle is computed
  from the block's settings: the input dataset label stored when the user picked the input,
  followed by the chosen chains. A block that was never opened, including one created from a
  template, now shows it too. Existing blocks show stale once after the update. The init-params
  contract no longer carries `defaultBlockLabel`; templates that still contain it keep loading.

- Updated dependencies [7f4cfec]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.31.1

## 1.30.0

### Minor Changes

- 74e3b23: Size bulk and long-read `assemble` memory from align's clone estimate (`estimatedInitialClones`) and aligned read count instead of the .vdjca size. The estimate needs the align report of MiXCR 4.7.0-413-develop or later. UMI and single-cell presets, a global memory override, and a step override that sets more than the memory floor keep the .vdjca sizing. A step memory floor alone replaces the floor of the clone-estimate sizing, and the per-step settings show that floor for the steps it sizes.

  `align` memory floor 32 → 16 GiB. The ladder measured align floors of 4 GiB or less on small inputs; the 32 GiB peaks seen on app.hz were heap fill at the old grant.

  The single-cell clone export is named `mixcr exportClones cells`, apart from the bulk `mixcr exportClones`.

### Patch Changes

- Updated dependencies [74e3b23]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.31.0

## 1.29.0

### Minor Changes

- 358d9ee: Add an optional "Assemble clones by" setting for the RNA-Seq and Exome-Seq presets. Left empty, clones are assembled into the longest contigs as before. A selected feature span replaces that assembly; CDR3 skips contig assembly.

### Patch Changes

- Updated dependencies [358d9ee]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.30.0

## 1.28.1

### Patch Changes

- 35522d7: Release every package through npm trusted publishing (OIDC) so each package's trusted publisher is used before it expires.
- Updated dependencies [35522d7]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.29.1

## 1.28.0

### Minor Changes

- df9ac7f: Per-step resources. "Advanced Settings" gains a Per-step resources section: a memory floor per step, which beats the global memory override for that step and does not re-run finished samples, and a "List the steps of this preset" button that plans the steps before any run.
- df9ac7f: Run MiXCR as one exec per step, the steps `mixcr analyze --dry-run-json` plans for the preset, each with CPU and memory from one per-step table. Each step has its own log, carried in the log column in place of the single log; samples analysed before the update do not run again and keep their single log. The "Advanced Settings" memory and CPU overrides replace each step's grant, as before; the planning step takes neither. Presets that split the reads by a sample tag, and presets without qc checks, are rejected, and the settings say so under the preset picker before any run. Needs a MiXCR build with `--dry-run-json` (milaboratory/mixcr#2156). The MiTool steps are sized from the file each stages (parse from the reads, refine-tags and consensus from the `.mic`) in place of the flat 192 GiB `analyze` had; the refine, qc and planning grants are placeholders until profiled. Most steps now start at 32 GiB, below the 64 GiB floor every `analyze` had: align is a flat 32 GiB, and the MiTool, refine, assemble (UMI, cell and long-read), contig, cell and qc steps grow with their input from 32 GiB. Planning gets 4 GiB; bulk assemble, and any step without its own row, start at 64 GiB. A step that runs out of memory fails the sample with no retry: the "Advanced Settings" memory override, global or per step, is the way to raise it.

### Patch Changes

- Updated dependencies [df9ac7f]
- Updated dependencies [df9ac7f]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.29.0

## 1.27.6

### Patch Changes

- 091de08: Add dog, pig and salmon to the species list

  Show every species as its common name with the scientific name in parentheses

## 1.27.5

### Patch Changes

- Updated dependencies [30380b6]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.28.1

## 1.27.4

### Patch Changes

- afd7ee5: Preview read limit for single-cell presets is no longer reset to 500,000 each time the settings panel is opened

## 1.27.3

### Patch Changes

- Updated dependencies [d8c1472]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.28.0

## 1.27.2

### Patch Changes

- 32eb93e: SDK Update
- Updated dependencies [32eb93e]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.27.2

## 1.27.1

### Patch Changes

- Updated dependencies [e0d7d85]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.27.1

## 1.27.0

### Minor Changes

- 6e46692: Allow single-cell VHH data analysis

### Patch Changes

- Updated dependencies [6e46692]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.27.0

## 1.26.0

### Minor Changes

- 1ed23a7: Add "Impute non-covered parts from germline" option for generic amplicon presets. When enabled, the block exports additional germline-imputed sequence columns for the gene-feature regions outside the assembling feature span (plus the full VDJRegion), reconstructing non-covered parts from the assigned V/J germline. Imputed sequences are not used for clonotype assembly. The option is shown only for presets that expose "Assemble clones by".

### Patch Changes

- Updated dependencies [1ed23a7]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.26.0

## 1.25.2

### Patch Changes

- 06c863f: Input dropdown now requires a `pl7.app/sampleId` axis on the dataset — multiplexed (pre-demux) datasets, which carry a `pl7.app/sampleGroupId` axis instead, no longer appear as valid inputs.

  When the dropdown would be empty, the settings panel now shows an inline hint:

  - multiplexed FASTQ detected → suggest adding a `FASTQ Demultiplexing` block;
  - no FASTQ at all → suggest adding/running a `Samples & Data` block.

- Updated dependencies [06c863f]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.25.2

## 1.25.1

### Patch Changes

- Updated dependencies [6383f7a]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.25.1

## 1.25.0

### Minor Changes

- 9f6939b: Add Preview run mode to quickly validate settings on a fraction of reads before committing to a full analysis
  Update BlockModel to BlockModelV3
  Fix preset list not loading: args() now returns undefined instead of throwing when block is not yet configured, allowing the prerun to run independently of main args validation

### Patch Changes

- Updated dependencies [9f6939b]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.25.0

## 1.24.1

### Patch Changes

- b078936: update clone label to id

## 1.24.0

### Minor Changes

- 34dfe5e: Add supporting cells column

## 1.23.1

### Patch Changes

- 6f30f09: Upgrade MiXCR to 4.7.0-300-develop, add MI_LICENSE_DEBUG env, fix assembleCells column error in SC QC report, show loading spinner while sample list loads
- Updated dependencies [6f30f09]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.24.1

## 1.23.0

### Minor Changes

- 3c8ed71: stop codon replacement and dep updates

### Patch Changes

- Updated dependencies [3c8ed71]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.24.0

## 1.22.0

### Minor Changes

- 984f9d8: Support custom block title and running status

### Patch Changes

- Updated dependencies [984f9d8]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.23.0

## 1.21.0

### Minor Changes

- 4f376a4: Columns with number of clonotypes dropped due stop codon or oof added to qc table. Dependencies updates

### Patch Changes

- Updated dependencies [4f376a4]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.22.0

## 1.20.0

### Minor Changes

- 070fc0b: Min quality checkbox, refactored error correction, dep updates

### Patch Changes

- Updated dependencies [070fc0b]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.21.0

## 1.19.0

### Minor Changes

- d9fe76f: Make receptors required from custom preset

### Patch Changes

- Updated dependencies [d9fe76f]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.20.0

## 1.18.0

### Minor Changes

- 480dfc5: generic presets added

### Patch Changes

- Updated dependencies [480dfc5]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.19.0

## 1.17.3

### Patch Changes

- 40d9788: Update dependencies including MiXCR
- Updated dependencies [40d9788]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.18.2

## 1.17.2

### Patch Changes

- 4809b76: technical release
- Updated dependencies [4809b76]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.18.1

## 1.17.1

### Patch Changes

- c52857c: [block/mixcr] Wrong row paddings

## 1.17.0

### Minor Changes

- 4fcd94b: relaxed mixcr assemble parameters for high diversity datasets

### Patch Changes

- Updated dependencies [4fcd94b]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.18.0

## 1.16.5

### Patch Changes

- a5e2509: sdk update
- Updated dependencies [a5e2509]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.17.3

## 1.16.4

### Patch Changes

- ab1d715: Fix ui bug

## 1.16.3

### Patch Changes

- 9e5b1c7: Fixed: Data is not downloaded in download manager

## 1.16.2

### Patch Changes

- Updated dependencies [4c42a7a]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.17.2

## 1.16.1

### Patch Changes

- c337aa2: Fix [sdk/ui] Broken error propagation: block errors are not showing anymore
- Updated dependencies [c337aa2]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.17.1

## 1.16.0

### Minor Changes

- dde56a2: Raw results export

### Patch Changes

- Updated dependencies [dde56a2]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.17.0

## 1.15.3

### Patch Changes

- 0f20633: migrate to ts-builder
- Updated dependencies [0f20633]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.16.2

## 1.15.2

### Patch Changes

- 093974b: updating dependencies
- Updated dependencies [093974b]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.16.1

## 1.15.1

### Patch Changes

- Updated dependencies [9c3eda0]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.16.0

## 1.15.0

### Minor Changes

- 78e7e7b: New section with QC report table

### Patch Changes

- Updated dependencies [78e7e7b]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.15.0

## 1.14.2

### Patch Changes

- 37f37ee: Updated SDK
- Updated dependencies [37f37ee]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.14.2

## 1.14.1

### Patch Changes

- 8d013c1: Update sdk (use api v2)
- Updated dependencies [8d013c1]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.14.1

## 1.14.0

### Minor Changes

- 4d7746d: Cell Linker Column & SDK Upgrade

### Patch Changes

- Updated dependencies [4d7746d]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.14.0

## 1.13.1

### Patch Changes

- 63a2a9d: Update sdk: fix slide panel closing when modal dialog window is clicked (MILAB-3495 [blocks/mixcr-clonotyping] can’t upload custom preset by choosing file)
- Updated dependencies [63a2a9d]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.13.1

## 1.13.0

### Minor Changes

- a65fef4: Custom settings for memory and CPU count added

### Patch Changes

- Updated dependencies [a65fef4]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.13.0

## 1.12.1

### Patch Changes

- c983163: SDK upgrade
- Updated dependencies [c983163]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.12.1

## 1.12.0

### Minor Changes

- c58e60e: SDK Upgrade

### Patch Changes

- Updated dependencies [c58e60e]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.12.0

## 1.11.2

### Patch Changes

- 1ca5594: Another memory requesting optimization
- Updated dependencies [1ca5594]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.11.2

## 1.11.1

### Patch Changes

- fdf3e57: SDK Upgrade to fixed redundant partitioning of exports
- Updated dependencies [fdf3e57]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.11.1

## 1.11.0

### Minor Changes

- b1f6427: species added, visibility of chain columns set to optional, mixcr updated to 4.7.0-164-develop

### Patch Changes

- Updated dependencies [b1f6427]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.11.0

## 1.10.8

### Patch Changes

- 90a29d2: SDK upgrade
- Updated dependencies [90a29d2]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.10.2

## 1.10.7

### Patch Changes

- e03cacd: updating dependencies and republish software
- Updated dependencies [e03cacd]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.10.1

## 1.10.6

### Patch Changes

- Updated dependencies [4b789fc]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.10.0

## 1.10.5

### Patch Changes

- cd6367a: Added UI control to select receptor or chain
- Updated dependencies [cd6367a]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.9.2

## 1.10.4

### Patch Changes

- e108f59: Dependency upgrade
- Updated dependencies [e108f59]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.9.1

## 1.10.3

### Patch Changes

- Updated dependencies [b5204ea]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.9.0

## 1.10.2

### Patch Changes

- Updated dependencies [3e7235c]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.8.1

## 1.10.1

### Patch Changes

- 885401d: Updated column types

## 1.10.0

### Minor Changes

- 5ca4eb7: Check if custom library json file gzipped or not

### Patch Changes

- Updated dependencies [5ca4eb7]
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.8.0

## 1.9.1

### Patch Changes

- b049d9d: Minor migration to new UI SDK

## 1.9.0

### Minor Changes

- a370729: Custom library species corrected

### Patch Changes

- Updated dependencies [a370729]
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.7.0

## 1.8.0

### Minor Changes

- db3cc0a: Custom reference library from library builder block or file

### Patch Changes

- Updated dependencies [db3cc0a]
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.6.0

## 1.7.2

### Patch Changes

- 9448c22: Use createAgGridColDef "progress" property (just a callback, no need to import ProgressCell)

## 1.7.1

### Patch Changes

- 392d6f3: Add and use @platforma-sdk/eslint-config package (MILAB-1128)
- Updated dependencies [392d6f3]
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.5.1

## 1.7.0

### Minor Changes

- 8652c07: new columns added

### Patch Changes

- Updated dependencies [8652c07]
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.5.0

## 1.6.8

### Patch Changes

- 9454329: Update ui-vue to 1.21.21, model to 1.21.20
- Updated dependencies [9454329]
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.4.4

## 1.6.7

### Patch Changes

- 02b681a: use PlChartStackedBar component
- Updated dependencies [02b681a]
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.4.3

## 1.6.6

### Patch Changes

- b59aa03: added PlAgCellProgress

## 1.6.5

### Patch Changes

- b27bcb1: add PlAgCellStatusTag (need update platforma deps)

## 1.6.4

### Patch Changes

- 3547353: Dependancy versions bump, compatibility fixes

## 1.6.3

### Patch Changes

- 759f4af: Minor fix for intermediate crash if removing samples

## 1.6.2

### Patch Changes

- 87757bd: Overall analysis progress now shown at the top of the block
- 87757bd: SDK upgrade
- Updated dependencies [87757bd]
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.4.2

## 1.6.1

### Patch Changes

- 54155d9: SDK upgrade
- Updated dependencies [54155d9]
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.4.1

## 1.6.0

### Minor Changes

- 9ccb1fd: Support of trace annotations; SDK upgrade

### Patch Changes

- 555bb9c: Added title derivation logic
- f18f2e3: Advanced Settings Section
- 8198363: added component PlAgTextAndButtonCell
- Updated dependencies [9ccb1fd]
- Updated dependencies [53d545e]
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.4.0

## 1.5.2

### Patch Changes

- 1f25d8e: Output colums ordering. SDK upgrade, preset list fixes.
- Updated dependencies [1f25d8e]
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.3.2

## 1.5.1

### Patch Changes

- 9380126: Updated styles for progress-cell
- af5b969: Fix for blinking dropdowns, align reports are now loaded as soon as possible, migration to new SDK.
- Updated dependencies [af5b969]
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.3.1

## 1.5.0

### Minor Changes

- e6fb4f5: Fasta input support. Major SDK upgrade.

### Patch Changes

- Updated dependencies [e6fb4f5]
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.3.0

## 1.4.1

### Patch Changes

- aa9aeeb: fix pl-log-view scrolling issue

## 1.4.0

### Minor Changes

- fddc283: - Cache MiXCR results for 48h
  - Migrate to new pfconv params & fix columns

## 1.3.1

### Patch Changes

- 240c5b2: update ui sdk (auto-hug for the Ghost button) & use 24x24 settings icon
- dc4c8c7: SDK upgrade
- Updated dependencies [dc4c8c7]
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.2.1

## 1.3.0

### Minor Changes

- abd805e: Fix for export table columns for single-cell results

### Patch Changes

- debcc6a: Use PlLogView directly to display any log handle logs
- Updated dependencies [abd805e]
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.2.0

## 1.2.5

### Patch Changes

- 6c574ab: SDK upgrade
- f0d4026: Migration to new theming AgGrid API
- Updated dependencies [6c574ab]
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.1.9

## 1.2.4

### Patch Changes

- 4e79c1d: Preset file support & SDK upgrade
- Updated dependencies [4e79c1d]
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.1.8

## 1.2.3

### Patch Changes

- 5238326: SDK upgrade
- 5238326: Fix for reports for shotgun-type data where TRAD pseudo-chain may appear in alignment reports
- Updated dependencies [5238326]
- Updated dependencies [5238326]
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.1.7

## 1.2.2

### Patch Changes

- 50f6bae: SDK upgrade

## 1.2.1

### Patch Changes

- 9a99a0d: SDK upgrade
- 9a99a0d: fixes quick args multi-set problem
- Updated dependencies [9a99a0d]
- Updated dependencies [9a99a0d]
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.1.6

## 1.2.0

### Minor Changes

- ffe5dc0: - Update Platforma SDK
  - Fix block deduplication bug
  - Better styles for the table component
  - Fix annotation of export counts
  - Fix chain axis nature (scaleCompatible)

## 1.1.6

### Patch Changes

- cb2a1a3: Use PlDropdownRef

## 1.1.5

### Patch Changes

- Logo update
- Updated dependencies
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.1.5

## 1.1.4

### Patch Changes

- 9dc0ce6: update Quality Checks section
- Updated dependencies [9dc0ce6]
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.1.4

## 1.1.3

### Patch Changes

- cf5a66a: add visual reports
- Updated dependencies [cf5a66a]
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.1.3

## 1.1.2

### Patch Changes

- 8057128: ui-vue 1.5.0
- 11fbc06: progress cell v1
- Updated dependencies [11fbc06]
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.1.2

## 1.1.1

### Patch Changes

- c680030: fix settings page layout
- 99b1a7f: SDK upgrade & secrets API usage in workflow
- Updated dependencies [99b1a7f]
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.1.1

## 1.1.0

### Minor Changes

- db5308b: migration to pl-open

### Patch Changes

- Updated dependencies [db5308b]
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.1.0

## 1.0.1

### Patch Changes

- 3a4df33: Initial release
- Updated dependencies [3a4df33]
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.0.1
