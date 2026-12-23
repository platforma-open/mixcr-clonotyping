# @platforma-open/milaboratories.mixcr-clonotyping.workflow

## 3.35.2

### Patch Changes

- a357efc: Clonotype exports of very large samples get all the memory they need

## 3.35.1

### Patch Changes

- e60cc42: On servers that retry out-of-memory jobs, MiXCR steps first request less memory (about two thirds of today's request; 80% for `assemble` sized from the clone estimate), and each automatic retry doubles it. Step settings show the lowered first request.
- 5b24c8a: Give single-cell samples rich in plasma cells more memory for `refineTagsAndSort` and `assemble`, so they no longer run out of memory.

## 3.35.0

## 3.34.1

### Patch Changes

- 459f882: Runs with many samples no longer fail with "cannot eval template: context deadline exceeded".
- 459f882: Update the SDK to 1.98.

## 3.34.0

### Minor Changes

- 672a6f1: Size MiXCR's scratch space with custom metrics (exec.formula.customMetric): :read-stats-metric runs seqkit stats
  and jq over a sample's reads before the first step, and every step's scratch request is a formula over the
  reads, bases per end and longest read it writes; the four metrics share one run per sample. Replaces the
  measurement :mixcr-analyze ran and :run-mixcr read back. Built on workflow-tengo 7.4.0 (custom metrics since
  7.3.0). The preset info commands state their CPU request, which workflow-tengo 7 requires of every exec.

## 3.33.0

### Minor Changes

- b929477: Update the SDK (workflow-tengo 6.22.1): the block's renders and commands report into their action contexts, so the Desktop App shows what a running block is doing.

## 3.32.0

### Minor Changes

- 74e3b23: Size bulk and long-read `assemble` memory from align's clone estimate (`estimatedInitialClones`) and aligned read count instead of the .vdjca size. The estimate needs the align report of MiXCR 4.7.0-413-develop or later. UMI and single-cell presets, a global memory override, and a step override that sets more than the memory floor keep the .vdjca sizing. A step memory floor alone replaces the floor of the clone-estimate sizing, and the per-step settings show that floor for the steps it sizes.

  `align` memory floor 32 → 16 GiB. The ladder measured align floors of 4 GiB or less on small inputs; the 32 GiB peaks seen on app.hz were heap fill at the old grant.

  The single-cell clone export is named `mixcr exportClones cells`, apart from the bulk `mixcr exportClones`.

## 3.31.0

### Minor Changes

- 358d9ee: Add an optional "Assemble clones by" setting for the RNA-Seq and Exome-Seq presets. Left empty, clones are assembled into the longest contigs as before. A selected feature span replaces that assembly; CDR3 skips contig assembly.

## 3.30.4

### Patch Changes

- 9da47cb: Update MiXCR to the versions with the rebuilt Docker images. The old images trust the compromised eMudhra intermediate CAs.

## 3.30.3

### Patch Changes

- c0d095c: Fix the RNA-Seq and Exome-Seq presets, which failed at the second assemblePartial step: each round of a repeated step now writes its own reports.

## 3.30.2

### Patch Changes

- 81a7d7d: Size MiXCR scratch space at four bytes per base of the read pair instead of two. `refineTagsAndSort` ran out of temporary disk during its final sort on 10x 5' BCR samples granted 32 GiB.

## 3.30.1

### Patch Changes

- 35522d7: Release every package through npm trusted publishing (OIDC) so each package's trusted publisher is used before it expires.

## 3.30.0

### Minor Changes

- df9ac7f: Per-step resources. "Advanced Settings" gains a Per-step resources section: a memory floor per step, which beats the global memory override for that step and does not re-run finished samples, and a "List the steps of this preset" button that plans the steps before any run.
- df9ac7f: Run MiXCR as one exec per step, the steps `mixcr analyze --dry-run-json` plans for the preset, each with CPU and memory from one per-step table. Each step has its own log, carried in the log column in place of the single log; samples analysed before the update do not run again and keep their single log. The "Advanced Settings" memory and CPU overrides replace each step's grant, as before; the planning step takes neither. Presets that split the reads by a sample tag, and presets without qc checks, are rejected, and the settings say so under the preset picker before any run. Needs a MiXCR build with `--dry-run-json` (milaboratory/mixcr#2156). The MiTool steps are sized from the file each stages (parse from the reads, refine-tags and consensus from the `.mic`) in place of the flat 192 GiB `analyze` had; the refine, qc and planning grants are placeholders until profiled. Most steps now start at 32 GiB, below the 64 GiB floor every `analyze` had: align is a flat 32 GiB, and the MiTool, refine, assemble (UMI, cell and long-read), contig, cell and qc steps grow with their input from 32 GiB. Planning gets 4 GiB; bulk assemble, and any step without its own row, start at 64 GiB. A step that runs out of memory fails the sample with no retry: the "Advanced Settings" memory override, global or per step, is the way to raise it.

### Patch Changes

- ce0bc99: The QC report passes the `.clns` files to `exportReportsTable` in sorted sample order, so an unchanged run renders the same command and reuses its earlier result.

## 3.29.9

### Patch Changes

- 3fd4ca4: Bump mixcr to 4.7.0-403-develop. The `generic-ont` and `generic-ont-with-umi` presets now assemble contigs by VDJRegion instead of the longest possible contig.

## 3.29.8

### Patch Changes

- a6a9320: Bump mixcr to 4.7.0-395-develop, which bundles gene library v6.5. The library adds IGK and IGL light chains for Macaca mulatta, so IG runs on that species no longer fail at the light-chain export. The update also adds IGK and IGL for Macaca fascicularis and IGH, IGK and IGL for rat, and it raises the maximum number of V hits kept by amplicon presets from 2 to 15.

## 3.29.7

### Patch Changes

- 7bf8dee: Bump mixcr version to 4.7.0-365-develop

## 3.29.6

### Patch Changes

- f458597: fix: size an aggregation shard from the bytes it scans, not the bytes it keeps

  Every shard frames all input TSVs and filters them to its own letters, so each one reads the
  whole cohort however many shards there are. The plan sized the grant from a shard's share
  alone, which understates the need by the cost of the scan. Measured at 1.0 GiB of RAM per GiB
  scanned, taken as 1.5 for margin; the group-by term over the kept rows is unchanged.

  A cohort large enough that the scan term alone passes the 64 GiB target now takes all 26
  shards and requests what it needs, rather than 26 shards that each fit on paper and are
  killed in practice.

## 3.29.5

### Patch Changes

- 231f62f: fix: the aggregation shard grant ignores `perProcessMemGB`

  A shard's grant is already the larger of 64 GiB and its need computed from the bytes it
  keeps, so the override cannot help it and only reduces how many shards run at once. It
  still raises the single unsharded run taken when the backend cannot report blob sizes,
  and it still applies to the MiXCR steps.

## 3.29.4

### Patch Changes

- fd14efa: fix: aggregate the cohort clonotype table in shards

  `aggregate-by-clonotype-key` groups every sample's clonotype rows by `clonotypeKey` and keeps,
  per column, the value from the most abundant sample. ptabler lowers that `maxBy` to
  `top_k_by(k=1).first()`, which polars runs as an in-memory group-by, so one run held every
  group of the cohort at once. The peak followed the number of input rows and no grant could
  change it: a large cohort can need hundreds of GiB in a single run, above any cluster ceiling.
  The step also asked for `max(samples, 32)` cores, and the
  memory need of this plan shape rises with the polars thread count.

  The aggregation now runs in shards. Rows are bucketed by the first letter of `clonotypeKey`
  after digits are removed, upper-cased — the same first letter the clonotype label's five-letter
  prefix uses — so every key lands in exactly one shard, every group is complete inside its shard
  and the label is computed per shard. The shard outputs are disjoint and a final streaming run
  concatenates them. A cohort small enough for one shard runs unfiltered, as before.

  The shard count is chosen from the input volume. The template reads the blob size of every
  input TSV through the backend's `getBlobSize` (the same call `f.size()` resolves through) and
  takes the smallest shard count whose largest shard stays under 64 GiB at 6 GiB of RAM per GiB
  of TSV plus a 2 GiB intercept -- the concat + `maxBy` law measured under MILAB-6874 (4.94 at
  eight threads), at the slope the SDK's default ptabler sizing uses. The memory override raises
  every shard's grant but never the shard count: a request the backend cannot satisfy is clamped
  without notice, so a larger target would only recreate the single oversized run. Each shard
  runs on 8 cores. A backend without `getBlobSize` gets a single shard.

  The `byCloneKey` Parquet import that follows was a flat 24 GiB, which the measured `write_frame`
  law (`4.13 x^0.68` GiB for x GiB of TSV) says holds about 13 GiB of aggregated TSV. Its memory
  is now left to the SDK, which sizes the ptabler run from the blob size of the aggregated TSV
  (`2 GiB + 6 x size`, capped at 256 GiB in workflow-tengo 6.11.0, above the measured need at
  every size it can express). The memory override does not apply to this import: the Xsv output
  passes no floor through, and a fixed request would replace the formula.

  The six other Parquet imports of the block had flat grants of 12, 16 or 24 GiB: the per-sample
  `byCloneKeyBySample` table and the single-cell abundance, aggregates, properties, cell-linker
  and SHM tables. A 16 GiB grant holds about 7 GiB of TSV under the same law, and one deep sample
  can export twice that. Their memory is now left to the same SDK sizing. All seven imports run in
  the medium queue; the Xsv import default is the light queue.

  The QC report run in `export-report` framed every sample's full clonotype TSV and every filter
  TSV in one 8 GiB ptabler run to count clonotypes, reads, out-of-frame and stop-codon clones per
  sample. Those counts are now computed by one ptabler run per sample, sized by the SDK from that
  sample's files with an 8 GiB floor, each reading only that sample's files and writing a one-row
  table; the cohort run frames those rows and the qc
  report, so its input no longer grows with the clonotype or cell count. In single-cell mode the
  per-sample run also computes that sample's cell-pairing statistics from its single-cell chain
  TSVs. The `exportClones` filter runs are unchanged.

  The single-cell per-cell preprocessing run asked for one core and one GiB per sample, with
  floors of 16 and 32. Its memory is now left to the SDK, which sizes the run from the blob size
  of its input TSVs with a 32 GiB floor, and its cpu is pinned at 12, which the formula's slope
  still covers.

  The block moves to workflow-tengo 6.11.0, which ships that sizing formula and `memFloor`.

  The hash override of `aggregate-by-clonotype-key` is new, so a failed aggregation is not
  recovered from its old identity.

## 3.29.3

### Patch Changes

- 2dc34c8: fix: size the QC exportClones steps from the .clns

  The QC report runs `exportClones` twice more per sample — once for the bulk out-of-frame /
  stop-codon counts and once per chain in single-cell mode — and both asked for a flat 16 GiB.
  `exportClones` loads the whole CloneSet and applies `--chains` after the load, so those runs
  cost what the main clonotype export costs; only the column list is smaller. On a large `.clns`
  they OOM at the 12.8 GiB heap the `main` entrypoint hands the JVM out of 16 GiB, while the main
  export beside them now gets a request sized from the file.

  Both now use the same rule as the main export, moved into `:mem-formula` as `exportRam`:

      ram = clamp(8 GiB + perByte x size(clns), floorGiB, 256 GiB)

  with `floorGiB` 24 and `perByte` 30. The report template also moves from the `main` MiXCR
  entrypoint to `memory-from-limits`, which every other template in the block already uses. The
  entrypoint sets the heap fraction the JVM gets, so one entrypoint means one coefficient.

  The `perProcessMemGB` override now raises the floor instead of replacing the rule. A project
  that set it below the floor requested that value and OOMed; a value below the floor now has no
  effect, and the data term still applies above one above it. This is how
  `aggregate-by-clonotype-key` already treats the same override. An override above the 256 GiB
  cap also raises the cap — `between()` asserts `lo <= hi`, so a floor raised past a fixed cap
  would have failed the step outright rather than clamped.

## 3.29.2

### Patch Changes

- 732f0c6: fix: size the exportClones formula from the measured regression

  The bulk export rule was `clamp(16 x size(clns), 16 GiB, 128 GiB)`. Five measured samples,
  with a `.clns` from 0.13 to 1.31 GiB, show that the rule gives the two largest samples 40%
  less memory than they use:

  | `.clns` GiB | measured peak |    old grant | new grant |
  | ----------: | ------------: | -----------: | --------: |
  |       0.125 |         10.31 |        16.00 |     16.00 |
  |       0.152 |         10.57 |        16.00 |     16.00 |
  |       0.410 |         15.86 |        16.00 |     20.31 |
  |       1.116 |         30.76 | 17.85 (fail) |     41.48 |
  |       1.308 |         42.26 | 20.92 (fail) |     47.23 |

  The fit is `export peak = 6.4 + 25.0 x clns_GiB`, with R2 0.970. The `memory-from-limits`
  entrypoint gives `-Xmx = 0.85 x grant`. The grant must therefore carry the peak divided by
  0.85, which is `7.5 + 29.4 x clns_GiB`. Three values change:

  - **Intercept, 8 GiB.** JVM overhead and reference-library overhead do not scale with the
    file. The previous rule had no constant term, so it started at zero, and the 16 GiB floor
    did all the work until the file became large enough to fail. The intercept is a fitted
    term and not a second floor, so the formula adds it and does not clamp it.
    It applies to both exports.
  - **Bulk coefficient, 16 to 30.** The single-cell coefficient stays at 32. Every measured
    sample is a bulk export, so no measurement supports or contradicts that value. The
    single-cell path does gain the same intercept, because JVM overhead and reference-library
    overhead do not depend on the path.
  - **Cap, 128 to 256 GiB.** With the new coefficient the old cap applies at a 4.1 GiB
    `.clns`, which a 60M-read sample can reach. It now applies at 8.5 GiB.

  The floors do not change. They are 16 GiB for bulk and 24 GiB for single-cell, and they
  still carry the two smallest samples.

  The template `hash_override` UUID also changes. This forces a one-time recompute of cached
  export results. Without the new UUID the new sizing does not reach a project that has
  already run the export.

## 3.29.1

### Patch Changes

- 2f6dcf9: Analyze no longer passes `--use-local-temp`. The SDK now guarantees a temporary
  directory on every backend the block can meet, so MiXCR keeps its temporary files
  off the working directory on shared storage in all cases.

## 3.29.0

### Minor Changes

- 73e912a: Analyze asks the backend for disposable disk space sized from the sample's reads, so
  its temporary files no longer land in the working directory on shared storage.

  This reduces single sample computation bill by ~25-40% on large samples, where
  EFS I/O cost starts to be comparable or larger than cost of compute itself.

  To have an effect, you need backend version 4.4.1 or above.
  On older backends this optimisation is just ignored and computations run as usual.

## 3.28.4

### Patch Changes

- 86d727d: Analyze counts input size once when sizing its memory request, cutting a 110 GiB
  preset with 31.75 GiB of reads from 237 GiB to 127 GiB.

  The per-analysis baseline — 64 GiB, or 110 and 192 GiB for contig/cell and MiTool
  presets — is already a total-memory value for the run, so adding a size-derived term
  on top of it counted the input twice. The request is now
  `clamp(4 x size, baseMemGiB, 256 GiB)`, making the baseline the lower bound it was
  always meant to be. Small inputs still receive the full baseline, and both the
  256 GiB cap and the "Advanced Settings" memory override behave as before.

  The analyze template's `hash_override` UUID also changes, which forces a one-time
  recompute of cached analyze results.

## 3.28.3

### Patch Changes

- 9f35bb7: fix: size the exportClones execs from the .clns instead of a flat 12 GiB

  `exportClones` requested a constant 12 GiB (or `perProcessMemGB / 4`) — a number
  unrelated to what the command holds in memory. It reads the entire CloneSet into
  heap, and single-cell exports then materialise a second, expanded list — one clone
  per (clonotype × cell), each with its own split TagCount — then sort and re-rank it.
  `--chains` filters only after that division, so exporting one chain group still pays
  the whole-file cost.

  Under the `memory-from-limits` entrypoint a 12 GiB grant yields 8788 MiB of heap,
  because the non-heap reserve is a flat 3500 MiB. A 10.7k-cell / 26.7k-clone 10x BCR
  sample exhausted it: `exportClones` died with `OutOfMemoryError`, taking the
  `clonotypes`, `clonotypeTables` and `qcReportTable` outputs with it.

  - RAM is now `clamp(perByte × size(clns), floor, 128 GiB)` — 16 GiB and 16× for the
    bulk export, 24 GiB and 32× for the single-cell export, which pays the per-cell
    expansion. 24 GiB yields 20889 MiB of heap, 2.4× the ceiling that failed. The floors
    are kept tight because `-Xms` is half the grant: the request is a hard pre-allocation,
    and a sample runs one bulk plus one single-cell export per chain group.
  - An Advanced Settings memory override now applies as-is rather than quartered,
    matching how the analyze step treats the same setting. Projects that set it will
    request 4× more for the export step than before.
  - The two PTabler steps now inherit workflow-tengo 6.8's built-in input-volume
    formula, as the rest of the single-cell pipeline already does. They previously took
    ⅔ of the mixcr step's budget.

## 3.28.2

### Patch Changes

- 7289088: fix: size single-cell PTabler steps by input volume

  Bump @platforma-sdk/workflow-tengo to 6.8.2. The single-cell pipeline's
  unsized `pt.workflow()` steps (cell grouping, output processing, SHM) now
  request CPU/RAM from the built-in input-size formula instead of the backend
  default, fixing out-of-memory failures on large datasets.

## 3.28.1

### Patch Changes

- 32eb93e: SDK Update

## 3.28.0

### Minor Changes

- 6e46692: Allow single-cell VHH data analysis

## 3.27.1

### Patch Changes

- a297368: Size MiXCR analyze memory from the input reads' file size on top of the per-analysis floor. The per-analysis baseline (64 / 110 / 192 GiB for default / contig-cell / single-cell+MiTool) stays as a floor; memory then grows linearly with the R1+R2 FASTQ blob size (4 bytes of RAM per byte), clamped to 256 GiB. File size is read from blob metadata (getBlobSize) with no pre-exec. The explicit "Advanced Settings" memory override is unchanged; on backends that can't evaluate resource formulas the baseline is the static fallback.

## 3.27.0

### Minor Changes

- 1ed23a7: Add "Impute non-covered parts from germline" option for generic amplicon presets. When enabled, the block exports additional germline-imputed sequence columns for the gene-feature regions outside the assembling feature span (plus the full VDJRegion), reconstructing non-covered parts from the assigned V/J germline. Imputed sequences are not used for clonotype assembly. The option is shown only for presets that expose "Assemble clones by".

## 3.26.3

### Patch Changes

- a825a2c: Fix workflow prepare logic

## 3.26.2

### Patch Changes

- 2820448: Make axis label visible by default

## 3.26.1

### Patch Changes

- 532cd70: Bump mixr version to 4.7.0-347-develop (switch back to default GC)

## 3.26.0

### Minor Changes

- 9f6939b: Add Preview run mode to quickly validate settings on a fraction of reads before committing to a full analysis
  Update BlockModel to BlockModelV3
  Fix preset list not loading: args() now returns undefined instead of throwing when block is not yet configured, allowing the prerun to run independently of main args validation

## 3.25.1

### Patch Changes

- 0cd5ea3: Upgrade MiXCR to 4.7.0-343-develop — packed NucleotideSequence storage for 4x memory reduction

## 3.25.0

### Minor Changes

- 979cbf8: Add descriptions to key columns from QC table and include number of clonotypes dropped from un-paired cells

## 3.24.6

### Patch Changes

- eea91d6: Filter non productive sequences for single cell data

## 3.24.5

### Patch Changes

- b078936: update clone label to id

## 3.24.4

### Patch Changes

- ba314b9: Upgrade MiXCR to 4.7.0-317-develop — increases JVM non-heap memory headroom to fix OOM on export

## 3.24.3

### Patch Changes

- 0080f2b: Upgrade MiXCR software to 4.7.0-316-develop

## 3.24.2

### Patch Changes

- b1187f5: Include discrete values in isotype annotation

## 3.24.1

### Patch Changes

- 2730802: Fix custom library usage

## 3.24.0

### Minor Changes

- 34dfe5e: Add supporting cells column

## 3.23.6

### Patch Changes

- b8a3a50: New mutation columns

## 3.23.5

### Patch Changes

- 5279399: Fix memory request for pt invocation

## 3.23.4

### Patch Changes

- 9c08972: Update RNA-seq preset

## 3.23.3

### Patch Changes

- 81cea8f: Use topChains (intersection of best V/J/C hits) to enforce exclusivity when analyzing TRA or TRD

## 3.23.2

### Patch Changes

- 40ec375: Upgrade MiXCR to 4.7.0-302-develop

## 3.23.1

### Patch Changes

- 6f30f09: Upgrade MiXCR to 4.7.0-300-develop, add MI_LICENSE_DEBUG env, fix assembleCells column error in SC QC report, show loading spinner while sample list loads

## 3.23.0

### Minor Changes

- 3c8ed71: stop codon replacement and dep updates

## 3.22.0

### Minor Changes

- 22562b1: qc table multiple UMI support

## 3.21.0

### Minor Changes

- 075b011: custom library bug fix

## 3.20.0

### Minor Changes

- 984f9d8: Support custom block title and running status

## 3.19.0

### Minor Changes

- 4f376a4: Columns with number of clonotypes dropped due stop codon or oof added to qc table. Dependencies updates

## 3.18.0

### Minor Changes

- 070fc0b: Min quality checkbox, refactored error correction, dep updates

## 3.17.1

### Patch Changes

- 5d90233: Hide non-relevant columns

## 3.17.0

### Minor Changes

- 480dfc5: generic presets added

## 3.16.0

### Minor Changes

- d6683f6: assemblingFeature fix

### Patch Changes

- 40d9788: Update dependencies including MiXCR

## 3.15.1

### Patch Changes

- 4809b76: technical release

## 3.15.0

### Minor Changes

- 224eef5: clonotypeKey now includes cHit instead of cGene in splitByC case

## 3.14.0

### Minor Changes

- 4fcd94b: relaxed mixcr assemble parameters for high diversity datasets

## 3.13.0

### Minor Changes

- 27f25bc: isProductive values changed to true or false

## 3.12.1

### Patch Changes

- a5e2509: sdk update

## 3.12.0

### Minor Changes

- fa19090: clonotypeLabel in export raw data

## 3.11.0

### Minor Changes

- 58a43db: Better memory management in export

## 3.10.1

### Patch Changes

- fed5c72: Support parquet format (update SDK)

## 3.10.0

### Minor Changes

- d2b6d24: fix number of reads, clonotypes, cells in report table

## 3.9.0

### Minor Changes

- 913c474: MILAB-2682: MI_USE_SYSTEM_CA forces MiXCR to trust system installed certificates

## 3.8.2

### Patch Changes

- 4b0cf15: Technical release: 0 CVEs

## 3.8.1

### Patch Changes

- 6991800: No UI queue usage

## 3.8.0

### Minor Changes

- 48c8ea4: core features fixes

## 3.7.2

### Patch Changes

- 4c42a7a: Fix [blocks/mixcr-clonotyping] in the end of calculations results table starts to blink

## 3.7.1

### Patch Changes

- c337aa2: Fix [sdk/ui] Broken error propagation: block errors are not showing anymore

## 3.7.0

### Minor Changes

- dde56a2: Raw results export

## 3.6.1

### Patch Changes

- 0f20633: migrate to ts-builder

## 3.6.0

### Minor Changes

- 9965185: add library files to qc report command

## 3.5.2

### Patch Changes

- 98a1801: Use MiXCR version with fixed locale settings that have '.' in floats

## 3.5.1

### Patch Changes

- c87ddf9: Update workflow-tengo dependency: new python run environment with pip issue fix for windows

## 3.5.0

### Minor Changes

- 2154ea5: in export-report template infer_scema changed to false

### Patch Changes

- 093974b: updating dependencies

## 3.4.0

### Minor Changes

- fdd3f2f: fix tracing for single cell

## 3.3.0

### Minor Changes

- 8cee126: min quality columns added

## 3.2.1

### Patch Changes

- ebad6c6: Fixes export error on SC presets without UMI

## 3.2.0

### Minor Changes

- 73af94c: nLengthTotalAdded column NA regex fix

## 3.1.1

### Patch Changes

- 12d4102: Update sdk version

## 3.1.0

### Minor Changes

- 78e7e7b: New section with QC report table

## 3.0.4

### Patch Changes

- 97fc3cf: Update sdk to fix issue with broken python venv

## 3.0.3

### Patch Changes

- 37f37ee: Updated SDK

## 3.0.2

### Patch Changes

- 59ead64: Fix for multi-barcode single cell presets

## 3.0.1

### Patch Changes

- 8d013c1: Update sdk (use api v2)

## 3.0.0

### Major Changes

- 5cd5710: Updated MiXCR

## 2.26.0

### Minor Changes

- 4d7746d: Cell Linker Column & SDK Upgrade

## 2.25.0

### Minor Changes

- 427ffa6: Include junction lengths and total number of added nt

## 2.24.0

### Minor Changes

- 35856bb: Fix for caching and deduplication & SDK Upgrade

## 2.23.3

### Patch Changes

- 63a2a9d: Update sdk: fix slide panel closing when modal dialog window is clicked (MILAB-3495 [blocks/mixcr-clonotyping] can’t upload custom preset by choosing file)

## 2.23.2

### Patch Changes

- 81ac330: Bugfix TCR Gamma export

## 2.23.1

### Patch Changes

- 5fcc5ba: Updated top chains discrete values formatting in export specifications.

## 2.23.0

### Minor Changes

- e152a2f: SDK Upgrade: fix for compatibility issues with old platformas and final migration to request-based task scheduling

## 2.22.0

### Minor Changes

- a65fef4: Custom settings for memory and CPU count added

## 2.21.2

### Patch Changes

- af64907: Update SDK dependencies to get fresh fixes

## 2.21.1

### Patch Changes

- c983163: SDK upgrade

## 2.21.0

### Minor Changes

- c58e60e: SDK Upgrade

## 2.20.8

### Patch Changes

- 26b311c: - MiXCR upgrade
  - fix for file lock safeguard error
  - better memory management

## 2.20.7

### Patch Changes

- da51497: Fix for missing C gene and null clonotype key as a result

## 2.20.6

### Patch Changes

- 47f13d9: Fix for multiple clonotype label columns in SC analysis

## 2.20.5

### Patch Changes

- 1ca5594: Another memory requesting optimization

## 2.20.4

### Patch Changes

- 983f157: Workfolder will now be used for temp files in mixcr analysis

## 2.20.3

### Patch Changes

- c255e13: Better memory formula for memory allocation in mixcr

## 2.20.2

### Patch Changes

- 583db83: MiXCR Upgrade, fixed Gene Feature in Rapid 10x Preset

## 2.20.1

### Patch Changes

- 5b492d7: MiXCR Upgrade Rapid 10x preset

## 2.20.0

### Minor Changes

- CPU and Memory requests for all jobs

## 2.19.4

### Patch Changes

- da76979: MiXCR Software upgrade, export memory increase

## 2.19.3

### Patch Changes

- 865b5f5: Added cpu and ram requirements

## 2.19.2

### Patch Changes

- fc18b70: SDK Upgrade: fixes await logic and prevents unexpected freezes

## 2.19.1

### Patch Changes

- fdf3e57: SDK Upgrade to fixed redundant partitioning of exports

## 2.19.0

### Minor Changes

- 4f09d25: - All table transformations migrated from ptransform and custop python scripts to universal PT API
  - Enhance export specifications by adding format property for fraction and sequence columns

## 2.18.3

### Patch Changes

- 46c5291: increase pip install timeout

## 2.18.2

### Patch Changes

- dab4944: Update workflow-tengo SDK to bring fresh fixes for python execution on windows

## 2.18.1

### Patch Changes

- 7840b40: update dependencies

## 2.18.0

### Minor Changes

- 2a9ce2a: - added two aggregated columns: Mean Fraction Of UMIs/Reads, Supprting UMIs/Reads
  - support for RNA-Seq preset
  - fallback for in-frame features for amino-acid sequence columns (for FR4 and VDJRegion)
  - annotation strings for nucleotide and amino-acid sequences of assembling feature

## 2.17.0

### Minor Changes

- 50d0b31: isAssemblingFeature in domain

## 2.16.0

### Minor Changes

- 632c7c0: fixed bugs with assemblingFeature and updated ptransform to 1.4.0

## 2.15.1

### Patch Changes

- 1c2dc52: Add --force-overwrite option to avoid rare bug

## 2.15.0

### Minor Changes

- 20cd6f5: Exporting library if provided as file & attaching libraryId to clns output spec

## 2.14.2

### Patch Changes

- 7a78090: Drop logs in mixcr export to prevent CID conflicts in results deduplication

## 2.14.1

### Patch Changes

- 748457a: Upgrade mixcr version to prevent crash with custom library with custom C gene names

## 2.14.0

### Minor Changes

- dc86a17: single cell export and removing columns for secondary clones except CDR3 aa

## 2.13.0

### Minor Changes

- b1f6427: species added, visibility of chain columns set to optional, mixcr updated to 4.7.0-164-develop

## 2.12.0

### Minor Changes

- 90a29d2: Fix mixcr-analyze template hash

### Patch Changes

- 90a29d2: SDK upgrade
- Updated dependencies [18e0e70]
- Updated dependencies [90a29d2]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.hash-column@1.1.1
  - @platforma-open/milaboratories.mixcr-clonotyping-2.single-cell-scripts@1.1.3

## 2.11.0

### Minor Changes

- 0db1bdf: Migration to hash-based cloonotype keys

### Patch Changes

- Updated dependencies [0db1bdf]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.hash-column@1.1.0

## 2.10.1

### Patch Changes

- e03cacd: updating dependencies and republish software
- Updated dependencies [e03cacd]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.single-cell-scripts@1.1.2

## 2.10.0

### Minor Changes

- b334fd0: Aggregated column "Number Of Samples" added to per-clonotype output
  Exported clonotypes are limited only to productive & full-receptor

## 2.9.0

### Minor Changes

- 1de5b81: MiXCR upgrade to increase export process memory

## 2.8.2

### Patch Changes

- e84b4df: SDK upgrade to fix empty tables issues & minor corrections to column generation logic

## 2.8.1

### Patch Changes

- f838dd2: Remove CDR3 length column from output

## 2.8.0

### Minor Changes

- 22a4bd4: passing library into exportClones template

## 2.7.0

### Minor Changes

- a3d8933: ampliseq preset bug correction

## 2.6.1

### Patch Changes

- 24b689b: Fixes spec for mutation columns (adds pl7.app/vdj/gene domain to make column ids for V and J genes distinguishable)

## 2.6.0

### Minor Changes

- 4b789fc: Added CDR3 length; removed unnecessary columns; removed pf from outputs

## 2.5.1

### Patch Changes

- fedc4ee: Added clonotype key label column for bulk data
- Updated dependencies [fedc4ee]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.single-cell-scripts@1.1.1

## 2.5.0

### Minor Changes

- 8643dbf: Output column signeture refactoring:
  - chain and receptor information moved to clonotype key axis
  - clonotypingRunId domain also moved to clonotype key axis

## 2.4.1

### Patch Changes

- cd6367a: Added UI control to select receptor or chain

## 2.4.0

### Minor Changes

- 46dd332: Update value options in Productive column

## 2.3.3

### Patch Changes

- 675cd29: Fix for output column domains, ordering and visibility

## 2.3.2

### Patch Changes

- 43d3a75: updated MiXCR

## 2.3.1

### Patch Changes

- e108f59: Dependency upgrade
- Updated dependencies [e108f59]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.single-cell-scripts@1.1.0

## 2.3.0

### Minor Changes

- 71e5326: Full SC data suppport

### Patch Changes

- Updated dependencies [71e5326]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.single-cell-scripts@1.0.2

## 2.2.2

### Patch Changes

- eeed3eb: Allow N/A in topChain

## 2.2.1

### Patch Changes

- 40f2800: MiXCR upgrade, higher memory limit in export

## 2.2.0

### Minor Changes

- 4b82d2d: Source domain for output columns changed from pl7.app/blockId to pl7.app/vdj/clonotypingRunId

## 2.1.1

### Patch Changes

- aed9be8: Fixes trace information propagation
  Enhances export specifications by adding block and segment annotations
  Updates abundance labels
  Refines chain names in the model

## 2.1.0

### Minor Changes

- a168fe3: pl7.app/abundance/isPrimary and pl7.app/isAnchor annotations added to the output columns

## 2.0.1

### Patch Changes

- 6c45177: Chain is added to output columns domain
- Updated dependencies [6c45177]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.sc-clonotype-builder@1.0.1

## 2.0.0

### Major Changes

- f3e6573: First build of MiXCR Clonotyping 2
  - clonotypeKey based output

## 1.15.0

### Minor Changes

- 5ca4eb7: Check if custom library json file gzipped or not
- a4dc2aa: Columns annotation for descrete filtering

## 1.14.1

### Patch Changes

- b049d9d: SDK upgrade to fix sporadic validation errors in workflow execution

## 1.14.0

### Minor Changes

- c6b6860: library added to processColumns in precess tpl

## 1.13.0

### Minor Changes

- 95a3ac2: Migration to AggregateV2 API

## 1.12.0

### Minor Changes

- db3cc0a: Custom reference library from library builder block or file

## 1.11.0

### Minor Changes

- 53900ff: productive feature bug correction

## 1.10.0

### Minor Changes

- 8652c07: new columns added

## 1.9.8

### Patch Changes

- 9454329: Update ui-vue to 1.21.21, model to 1.21.20

## 1.9.7

### Patch Changes

- e1fe8bf: revert exec braces

## 1.9.6

### Patch Changes

- a6f9198: wf: escape braces or else backend will try to eval these expressions and fail with error

## 1.9.5

### Patch Changes

- 02b681a: use PlChartStackedBar component

## 1.9.4

### Patch Changes

- 2fbd0c8: Update workflow-sdk to new version (better deduplication and recovery)

## 1.9.3

### Patch Changes

- b2bf6b4: Fix for presets undefined assemlingFeature (i.e. rna-seq)

## 1.9.2

### Patch Changes

- 87757bd: SDK upgrade

## 1.9.1

### Patch Changes

- 54155d9: SDK upgrade
- 54155d9: Export clns column label correction

## 1.9.0

### Minor Changes

- 9ccb1fd: Support of trace annotations; SDK upgrade

## 1.8.2

### Patch Changes

- 1f25d8e: Output colums ordering. SDK upgrade, preset list fixes.

## 1.8.1

### Patch Changes

- af5b969: Fix for blinking dropdowns, align reports are now loaded as soon as possible, migration to new SDK.

## 1.8.0

### Minor Changes

- e6fb4f5: Fasta input support. Major SDK upgrade.

## 1.7.0

### Minor Changes

- fddc283: - Cache MiXCR results for 48h
  - Migrate to new pfconv params & fix columns

## 1.6.2

### Patch Changes

- 204e8ff: Fix alphabet annotation

## 1.6.1

### Patch Changes

- 87eb0db: WF SDK Upgrade, PFrames export fix
- dc4c8c7: SDK upgrade

## 1.6.0

### Minor Changes

- 6ac0c86: "pl7.app/table/visibility" & "pl7.app/table/orderPriority" annotations added to export columns
- abd805e: Fix for export table columns for single-cell results

### Patch Changes

- 6ac0c86: Fix for dense annotation

## 1.5.1

### Patch Changes

- 6c574ab: SDK upgrade

## 1.5.0

### Minor Changes

- ba1094c: Multilate fastq support.

## 1.4.1

### Patch Changes

- 4e79c1d: Preset file support & SDK upgrade

## 1.4.0

### Minor Changes

- 5238326: Now block exports \*.assembledCells.clns for presets where cell assembly is applied to the data

### Patch Changes

- 5238326: SDK upgrade

## 1.3.0

### Minor Changes

- 50f6bae: mixcr software upgrade, new version should allocate 85% of available memory in container environment

### Patch Changes

- 11af733: workflow: bump wf, fix paths on windows in workdir lib
- 797f5bf: all preset-export / -list mixcr commands moved to ui execution queue to prevent blocking of initial execution setup and subsequent online deduplication

## 1.2.1

### Patch Changes

- 9a99a0d: SDK upgrade
- 9a99a0d: fixes error when using presets with floating assembling features

## 1.2.0

### Minor Changes

- ffe5dc0: - Update Platforma SDK
  - Fix block deduplication bug
  - Better styles for the table component
  - Fix annotation of export counts
  - Fix chain axis nature (scaleCompatible)

## 1.1.4

### Patch Changes

- 4b70a39: chore: fix software.mixcr pkg name

## 1.1.3

### Patch Changes

- be26771: Pass MI_LICENSE secret to mixcr commands

## 1.1.2

### Patch Changes

- Logo update

## 1.1.1

### Patch Changes

- 99b1a7f: SDK upgrade & secrets API usage in workflow

## 1.1.0

### Minor Changes

- db5308b: migration to pl-open

## 1.0.1

### Patch Changes

- 3a4df33: Initial release
