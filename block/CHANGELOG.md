# @platforma-open/milaboratories.mixcr-clonotyping

## 3.35.2

### Patch Changes

- a357efc: Clonotype exports of very large samples get all the memory they need

## 3.35.1

### Patch Changes

- e60cc42: On servers that retry out-of-memory jobs, MiXCR steps first request less memory (about two thirds of today's request; 80% for `assemble` sized from the clone estimate), and each automatic retry doubles it. Step settings show the lowered first request.
- 5b24c8a: Give single-cell samples rich in plasma cells more memory for `refineTagsAndSort` and `assemble`, so they no longer run out of memory.

## 3.35.0

### Patch Changes

- 57b8328: Declare `applyParams`, the inverse of `templateParams`: params are written onto the block's data, keeping per-step resource overrides, the table view state and local files the params cannot describe. A kept local library file keeps its gzip flag and species; params set those two only together with a library file of their own.
- 383b81a: Migrate data of old versions that leaves the receptor chains, the block label or the clone clustering mode unset to the values the block ran with: all three receptor groups, an empty label and the default clustering. A block with unset chains runs again with all three receptor groups, as old versions ran it.

## 3.34.1

### Patch Changes

- 459f882: Runs with many samples no longer fail with "cannot eval template: context deadline exceeded".
- 459f882: Update the SDK to 1.98.

## 2.26.1

### Patch Changes

- 3f27500: Point the block's repository link to the current GitHub repository.

## 2.26.0

### Minor Changes

- 74e3b23: Size bulk and long-read `assemble` memory from align's clone estimate (`estimatedInitialClones`) and aligned read count instead of the .vdjca size. The estimate needs the align report of MiXCR 4.7.0-413-develop or later. UMI and single-cell presets, a global memory override, and a step override that sets more than the memory floor keep the .vdjca sizing. A step memory floor alone replaces the floor of the clone-estimate sizing, and the per-step settings show that floor for the steps it sizes.

  `align` memory floor 32 → 16 GiB. The ladder measured align floors of 4 GiB or less on small inputs; the 32 GiB peaks seen on app.hz were heap fill at the old grant.

  The single-cell clone export is named `mixcr exportClones cells`, apart from the bulk `mixcr exportClones`.

## 2.25.1

### Patch Changes

- 0e51efd: Update workflow-tengo to 6.17.3 (ptabler 2.3.0). The SDK sends the ptabler workflow as gzip-compressed JSON, so a run with many samples no longer fails with "grpc: received message larger than max".

## 2.25.0

### Minor Changes

- 358d9ee: Add an optional "Assemble clones by" setting for the RNA-Seq and Exome-Seq presets. Left empty, clones are assembled into the longest contigs as before. A selected feature span replaces that assembly; CDR3 skips contig assembly.

## 2.24.4

### Patch Changes

- 9da47cb: Update MiXCR to the versions with the rebuilt Docker images. The old images trust the compromised eMudhra intermediate CAs.

## 2.24.3

### Patch Changes

- c0d095c: Fix the RNA-Seq and Exome-Seq presets, which failed at the second assemblePartial step: each round of a repeated step now writes its own reports.

## 2.24.2

### Patch Changes

- 81a7d7d: Size MiXCR scratch space at four bytes per base of the read pair instead of two. `refineTagsAndSort` ran out of temporary disk during its final sort on 10x 5' BCR samples granted 32 GiB.

## 2.24.1

### Patch Changes

- 35522d7: Release every package through npm trusted publishing (OIDC) so each package's trusted publisher is used before it expires.

## 2.24.0

### Minor Changes

- df9ac7f: Per-step resources. "Advanced Settings" gains a Per-step resources section: a memory floor per step, which beats the global memory override for that step and does not re-run finished samples, and a "List the steps of this preset" button that plans the steps before any run.
- df9ac7f: Run MiXCR as one exec per step, the steps `mixcr analyze --dry-run-json` plans for the preset, each with CPU and memory from one per-step table. Each step has its own log, carried in the log column in place of the single log; samples analysed before the update do not run again and keep their single log. The "Advanced Settings" memory and CPU overrides replace each step's grant, as before; the planning step takes neither. Presets that split the reads by a sample tag, and presets without qc checks, are rejected, and the settings say so under the preset picker before any run. Needs a MiXCR build with `--dry-run-json` (milaboratory/mixcr#2156). The MiTool steps are sized from the file each stages (parse from the reads, refine-tags and consensus from the `.mic`) in place of the flat 192 GiB `analyze` had; the refine, qc and planning grants are placeholders until profiled. Most steps now start at 32 GiB, below the 64 GiB floor every `analyze` had: align is a flat 32 GiB, and the MiTool, refine, assemble (UMI, cell and long-read), contig, cell and qc steps grow with their input from 32 GiB. Planning gets 4 GiB; bulk assemble, and any step without its own row, start at 64 GiB. A step that runs out of memory fails the sample with no retry: the "Advanced Settings" memory override, global or per step, is the way to raise it.

## 2.23.14

### Patch Changes

- 091de08: Add dog, pig and salmon to the species list

  Show every species as its common name with the scientific name in parentheses

## 2.23.13

### Patch Changes

- 30380b6: Preset from file no longer inherits species, material type, alignment modes, tag pattern or assemble-by settings left over from a previously selected built-in preset

## 2.23.12

### Patch Changes

- 3fd4ca4: Bump mixcr to 4.7.0-403-develop. The `generic-ont` and `generic-ont-with-umi` presets now assemble contigs by VDJRegion instead of the longest possible contig.

## 2.23.11

### Patch Changes

- a6a9320: Bump mixcr to 4.7.0-395-develop, which bundles gene library v6.5. The library adds IGK and IGL light chains for Macaca mulatta, so IG runs on that species no longer fail at the light-chain export. The update also adds IGK and IGL for Macaca fascicularis and IGH, IGK and IGL for rat, and it raises the maximum number of V hits kept by amplicon presets from 2 to 15.

## 2.23.10

### Patch Changes

- bcf7bed: Update SDK: PlAgDataTable no longer recreates its grid in an endless loop

## 2.23.9

### Patch Changes

- afd7ee5: Preview read limit for single-cell presets is no longer reset to 500,000 each time the settings panel is opened

## 2.23.8

### Patch Changes

- 7bf8dee: Bump mixcr version to 4.7.0-365-develop

## 2.23.7

### Patch Changes

- f458597: fix: size an aggregation shard from the bytes it scans, not the bytes it keeps

  Every shard frames all input TSVs and filters them to its own letters, so each one reads the
  whole cohort however many shards there are. The plan sized the grant from a shard's share
  alone, which understates the need by the cost of the scan. Measured at 1.0 GiB of RAM per GiB
  scanned, taken as 1.5 for margin; the group-by term over the kept rows is unchanged.

  A cohort large enough that the scan term alone passes the 64 GiB target now takes all 26
  shards and requests what it needs, rather than 26 shards that each fit on paper and are
  killed in practice.

## 2.23.6

### Patch Changes

- 231f62f: fix: the aggregation shard grant ignores `perProcessMemGB`

  A shard's grant is already the larger of 64 GiB and its need computed from the bytes it
  keeps, so the override cannot help it and only reduces how many shards run at once. It
  still raises the single unsharded run taken when the backend cannot report blob sizes,
  and it still applies to the MiXCR steps.

## 2.23.5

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

## 2.23.4

### Patch Changes

- e820119: Move to workflow-tengo 6.10.5

## 2.23.3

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

## 2.23.2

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

## 2.23.1

### Patch Changes

- 2f6dcf9: Analyze no longer passes `--use-local-temp`. The SDK now guarantees a temporary
  directory on every backend the block can meet, so MiXCR keeps its temporary files
  off the working directory on shared storage in all cases.

## 2.23.0

### Minor Changes

- 73e912a: Analyze asks the backend for disposable disk space sized from the sample's reads, so
  its temporary files no longer land in the working directory on shared storage.

  This reduces single sample computation bill by ~25-40% on large samples, where
  EFS I/O cost starts to be comparable or larger than cost of compute itself.

  To have an effect, you need backend version 4.4.1 or above.
  On older backends this optimisation is just ignored and computations run as usual.

## 2.22.0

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

## 2.21.4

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

## 2.21.3

### Patch Changes

- 7289088: fix: size single-cell PTabler steps by input volume

  Bump @platforma-sdk/workflow-tengo to 6.8.2. The single-cell pipeline's
  unsized `pt.workflow()` steps (cell grouping, output processing, SHM) now
  request CPU/RAM from the built-in input-size formula instead of the backend
  default, fixing out-of-memory failures on large datasets.

## 2.21.2

### Patch Changes

- 32eb93e: SDK Update

## 2.21.1

### Patch Changes

- e0d7d85: fix: label fields made optional

## 2.21.0

### Minor Changes

- 6e46692: Allow single-cell VHH data analysis

## 2.20.0

### Minor Changes

- f3f4b14: Adopt the slim facade: the block is published via the `block/` package with a from-pack-v2 BlockPointer and zero `@platforma-sdk/*` runtime dependencies. Tests consume `samples-and-data` through its published facade only.

## 2.19.1

### Patch Changes

- Updated dependencies [a297368]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.27.1

## 2.19.0

### Minor Changes

- 1ed23a7: Add "Impute non-covered parts from germline" option for generic amplicon presets. When enabled, the block exports additional germline-imputed sequence columns for the gene-feature regions outside the assembling feature span (plus the full VDJRegion), reconstructing non-covered parts from the assigned V/J germline. Imputed sequences are not used for clonotype assembly. The option is shown only for presets that expose "Assemble clones by".

### Patch Changes

- Updated dependencies [1ed23a7]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.27.0
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.26.0
  - @platforma-open/milaboratories.mixcr-clonotyping-2.ui@1.26.0

## 2.18.5

### Patch Changes

- Updated dependencies [a825a2c]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.26.3

## 2.18.4

### Patch Changes

- Updated dependencies [2820448]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.26.2

## 2.18.3

### Patch Changes

- Updated dependencies [06c863f]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.25.2
  - @platforma-open/milaboratories.mixcr-clonotyping-2.ui@1.25.2

## 2.18.2

### Patch Changes

- Updated dependencies [532cd70]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.26.1

## 2.18.1

### Patch Changes

- Updated dependencies [6383f7a]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.25.1
  - @platforma-open/milaboratories.mixcr-clonotyping-2.ui@1.25.1

## 2.18.0

### Minor Changes

- 9f6939b: Add Preview run mode to quickly validate settings on a fraction of reads before committing to a full analysis
  Update BlockModel to BlockModelV3
  Fix preset list not loading: args() now returns undefined instead of throwing when block is not yet configured, allowing the prerun to run independently of main args validation

### Patch Changes

- Updated dependencies [9f6939b]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.25.0
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.26.0
  - @platforma-open/milaboratories.mixcr-clonotyping-2.ui@1.25.0

## 2.17.8

### Patch Changes

- Updated dependencies [0cd5ea3]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.25.1

## 2.17.7

### Patch Changes

- Updated dependencies [979cbf8]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.25.0

## 2.17.6

### Patch Changes

- eea91d6: Filter non productive sequences for single cell data
- Updated dependencies [eea91d6]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.24.6

## 2.17.5

### Patch Changes

- Updated dependencies [b078936]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.24.5
  - @platforma-open/milaboratories.mixcr-clonotyping-2.ui@1.24.1

## 2.17.4

### Patch Changes

- Updated dependencies [ba314b9]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.24.4

## 2.17.3

### Patch Changes

- Updated dependencies [0080f2b]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.24.3

## 2.17.2

### Patch Changes

- Updated dependencies [b1187f5]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.24.2

## 2.17.1

### Patch Changes

- Updated dependencies [2730802]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.24.1

## 2.17.0

### Minor Changes

- 0a52727: Added "Supporting cells" p-column for single cell clonotyping

### Patch Changes

- Updated dependencies [34dfe5e]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.24.0
  - @platforma-open/milaboratories.mixcr-clonotyping-2.ui@1.24.0

## 2.16.6

### Patch Changes

- Updated dependencies [b8a3a50]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.23.6

## 2.16.5

### Patch Changes

- Updated dependencies [5279399]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.23.5

## 2.16.4

### Patch Changes

- Updated dependencies [9c08972]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.23.4

## 2.16.3

### Patch Changes

- Updated dependencies [81cea8f]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.23.3

## 2.16.2

### Patch Changes

- Updated dependencies [40ec375]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.23.2

## 2.16.1

### Patch Changes

- Updated dependencies [6f30f09]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.23.1
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.24.1
  - @platforma-open/milaboratories.mixcr-clonotyping-2.ui@1.23.1

## 2.16.0

### Minor Changes

- 3c8ed71: stop codon replacement and dep updates

### Patch Changes

- Updated dependencies [3c8ed71]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.23.0
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.24.0
  - @platforma-open/milaboratories.mixcr-clonotyping-2.ui@1.23.0

## 2.15.2

### Patch Changes

- Updated dependencies [22562b1]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.22.0

## 2.15.1

### Patch Changes

- Updated dependencies [075b011]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.21.0

## 2.15.0

### Minor Changes

- 984f9d8: Support custom block title and running status

### Patch Changes

- Updated dependencies [984f9d8]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.20.0
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.23.0
  - @platforma-open/milaboratories.mixcr-clonotyping-2.ui@1.22.0

## 2.14.0

### Minor Changes

- 4f376a4: Columns with number of clonotypes dropped due stop codon or oof added to qc table. Dependencies updates

### Patch Changes

- Updated dependencies [4f376a4]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.19.0
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.22.0
  - @platforma-open/milaboratories.mixcr-clonotyping-2.ui@1.21.0

## 2.13.0

### Minor Changes

- 070fc0b: Min quality checkbox, refactored error correction, dep updates

### Patch Changes

- Updated dependencies [070fc0b]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.18.0
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.21.0
  - @platforma-open/milaboratories.mixcr-clonotyping-2.ui@1.20.0

## 2.12.27

### Patch Changes

- Updated dependencies [5d90233]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.17.1

## 2.12.26

### Patch Changes

- Updated dependencies [d9fe76f]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.20.0
  - @platforma-open/milaboratories.mixcr-clonotyping-2.ui@1.19.0

## 2.12.25

### Patch Changes

- Updated dependencies [480dfc5]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.17.0
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.19.0
  - @platforma-open/milaboratories.mixcr-clonotyping-2.ui@1.18.0

## 2.12.24

### Patch Changes

- 40d9788: Update dependencies including MiXCR
- Updated dependencies [d6683f6]
- Updated dependencies [40d9788]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.16.0
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.18.2
  - @platforma-open/milaboratories.mixcr-clonotyping-2.ui@1.17.3

## 2.12.23

### Patch Changes

- 4809b76: technical release
- Updated dependencies [4809b76]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.18.1
  - @platforma-open/milaboratories.mixcr-clonotyping-2.ui@1.17.2
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.15.1

## 2.12.22

### Patch Changes

- Updated dependencies [c52857c]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.ui@1.17.1

## 2.12.21

### Patch Changes

- Updated dependencies [224eef5]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.15.0

## 2.12.20

### Patch Changes

- Updated dependencies [4fcd94b]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.14.0
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.18.0
  - @platforma-open/milaboratories.mixcr-clonotyping-2.ui@1.17.0

## 2.12.19

### Patch Changes

- Updated dependencies [27f25bc]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.13.0

## 2.12.18

### Patch Changes

- a5e2509: sdk update
- Updated dependencies [a5e2509]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.17.3
  - @platforma-open/milaboratories.mixcr-clonotyping-2.ui@1.16.5
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.12.1

## 2.12.17

### Patch Changes

- Updated dependencies [fa19090]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.12.0

## 2.12.16

### Patch Changes

- Updated dependencies [ab1d715]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.ui@1.16.4

## 2.12.15

### Patch Changes

- Updated dependencies [9e5b1c7]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.ui@1.16.3

## 2.12.14

### Patch Changes

- Updated dependencies [58a43db]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.11.0

## 2.12.13

### Patch Changes

- Updated dependencies [fed5c72]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.10.1

## 2.12.12

### Patch Changes

- Updated dependencies [d2b6d24]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.10.0

## 2.12.11

### Patch Changes

- Updated dependencies [913c474]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.9.0

## 2.12.10

### Patch Changes

- 4b0cf15: Technical release: 0 CVEs
- Updated dependencies [4b0cf15]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.8.2

## 2.12.9

### Patch Changes

- Updated dependencies [6991800]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.8.1

## 2.12.8

### Patch Changes

- Updated dependencies [48c8ea4]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.8.0

## 2.12.7

### Patch Changes

- 4c42a7a: Fix [blocks/mixcr-clonotyping] in the end of calculations results table starts to blink
- Updated dependencies [4c42a7a]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.17.2
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.7.2
  - @platforma-open/milaboratories.mixcr-clonotyping-2.ui@1.16.2

## 2.12.6

### Patch Changes

- c337aa2: Fix [sdk/ui] Broken error propagation: block errors are not showing anymore
- Updated dependencies [c337aa2]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.17.1
  - @platforma-open/milaboratories.mixcr-clonotyping-2.ui@1.16.1
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.7.1

## 2.12.5

### Patch Changes

- Updated dependencies [dde56a2]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.7.0
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.17.0
  - @platforma-open/milaboratories.mixcr-clonotyping-2.ui@1.16.0

## 2.12.4

### Patch Changes

- 0f20633: migrate to ts-builder
- Updated dependencies [0f20633]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.6.1
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.16.2
  - @platforma-open/milaboratories.mixcr-clonotyping-2.ui@1.15.3

## 2.12.3

### Patch Changes

- Updated dependencies [9965185]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.6.0

## 2.12.2

### Patch Changes

- Updated dependencies [98a1801]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.5.2

## 2.12.1

### Patch Changes

- Updated dependencies [c87ddf9]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.5.1

## 2.12.0

### Minor Changes

- cde33c9: bump software build depndencies
- cde33c9: update software depnedencies

## 2.11.6

### Patch Changes

- 093974b: updating dependencies
- Updated dependencies [093974b]
- Updated dependencies [2154ea5]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.5.0
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.16.1
  - @platforma-open/milaboratories.mixcr-clonotyping-2.ui@1.15.2

## 2.11.5

### Patch Changes

- Updated dependencies [fdd3f2f]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.4.0

## 2.11.4

### Patch Changes

- Updated dependencies [8cee126]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.3.0

## 2.11.3

### Patch Changes

- 69b3f0d: Update description

## 2.11.2

### Patch Changes

- ebad6c6: Fixes export error on SC presets without UMI
- Updated dependencies [ebad6c6]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.2.1

## 2.11.1

### Patch Changes

- Updated dependencies [73af94c]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.2.0

## 2.11.0

### Minor Changes

- 9c3eda0: - Fix for block upgrade error, not able to show absent report table from previous results
  - Fix for region_not_covered error in junction length

### Patch Changes

- Updated dependencies [9c3eda0]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.16.0
  - @platforma-open/milaboratories.mixcr-clonotyping-2.ui@1.15.1

## 2.10.7

### Patch Changes

- Updated dependencies [12d4102]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.1.1

## 2.10.6

### Patch Changes

- Updated dependencies [78e7e7b]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.1.0
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.15.0
  - @platforma-open/milaboratories.mixcr-clonotyping-2.ui@1.15.0

## 2.10.5

### Patch Changes

- Updated dependencies [97fc3cf]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.0.4

## 2.10.4

### Patch Changes

- 37f37ee: Updated SDK
- Updated dependencies [37f37ee]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.14.2
  - @platforma-open/milaboratories.mixcr-clonotyping-2.ui@1.14.2
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.0.3

## 2.10.3

### Patch Changes

- 59ead64: Fix for multi-barcode single cell presets
- Updated dependencies [59ead64]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.0.2

## 2.10.2

### Patch Changes

- 8d013c1: Update sdk (use api v2)
- Updated dependencies [8d013c1]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.14.1
  - @platforma-open/milaboratories.mixcr-clonotyping-2.ui@1.14.1
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.0.1

## 2.10.1

### Patch Changes

- Updated dependencies [5cd5710]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@3.0.0

## 2.10.0

### Minor Changes

- 4d7746d: Cell Linker Column & SDK Upgrade

### Patch Changes

- Updated dependencies [4d7746d]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.26.0
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.14.0
  - @platforma-open/milaboratories.mixcr-clonotyping-2.ui@1.14.0

## 2.9.1

### Patch Changes

- Updated dependencies [427ffa6]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.25.0

## 2.9.0

### Minor Changes

- 35856bb: Fix for caching and deduplication & SDK Upgrade

### Patch Changes

- Updated dependencies [35856bb]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.24.0

## 2.8.3

### Patch Changes

- 63a2a9d: Update sdk: fix slide panel closing when modal dialog window is clicked (MILAB-3495 [blocks/mixcr-clonotyping] can’t upload custom preset by choosing file)
- Updated dependencies [63a2a9d]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.13.1
  - @platforma-open/milaboratories.mixcr-clonotyping-2.ui@1.13.1
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.23.3

## 2.8.2

### Patch Changes

- Updated dependencies [81ac330]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.23.2

## 2.8.1

### Patch Changes

- Updated dependencies [5fcc5ba]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.23.1

## 2.8.0

### Minor Changes

- e152a2f: SDK Upgrade: fix for compatibility issues with old platformas and final migration to request-based task scheduling

### Patch Changes

- Updated dependencies [e152a2f]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.23.0

## 2.7.3

### Patch Changes

- Updated dependencies [a65fef4]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.22.0
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.13.0
  - @platforma-open/milaboratories.mixcr-clonotyping-2.ui@1.13.0

## 2.7.2

### Patch Changes

- Updated dependencies [af64907]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.21.2

## 2.7.1

### Patch Changes

- c983163: SDK upgrade
- Updated dependencies [c983163]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.12.1
  - @platforma-open/milaboratories.mixcr-clonotyping-2.ui@1.12.1
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.21.1

## 2.7.0

### Minor Changes

- c58e60e: SDK Upgrade

### Patch Changes

- Updated dependencies [c58e60e]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.12.0
  - @platforma-open/milaboratories.mixcr-clonotyping-2.ui@1.12.0
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.21.0

## 2.6.8

### Patch Changes

- 26b311c: - MiXCR upgrade
  - fix for file lock safeguard error
  - better memory management
- Updated dependencies [26b311c]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.20.8

## 2.6.7

### Patch Changes

- da51497: Fix for missing C gene and null clonotype key as a result
- Updated dependencies [da51497]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.20.7

## 2.6.6

### Patch Changes

- 47f13d9: Fix for multiple clonotype label columns in SC analysis
- Updated dependencies [47f13d9]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.20.6

## 2.6.5

### Patch Changes

- 1ca5594: Another memory requesting optimization
- Updated dependencies [1ca5594]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.11.2
  - @platforma-open/milaboratories.mixcr-clonotyping-2.ui@1.11.2
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.20.5

## 2.6.4

### Patch Changes

- 983f157: Workfolder will now be used for temp files in mixcr analysis
- Updated dependencies [983f157]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.20.4

## 2.6.3

### Patch Changes

- c255e13: Better memory formula for memory allocation in mixcr
- Updated dependencies [c255e13]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.20.3

## 2.6.2

### Patch Changes

- 583db83: MiXCR Upgrade, fixed Gene Feature in Rapid 10x Preset
- Updated dependencies [583db83]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.20.2

## 2.6.1

### Patch Changes

- 5b492d7: MiXCR Upgrade Rapid 10x preset
- Updated dependencies [5b492d7]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.20.1

## 2.6.0

### Minor Changes

- CPU and Memory requests for all jobs

### Patch Changes

- Updated dependencies
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.20.0

## 2.5.7

### Patch Changes

- da76979: MiXCR Software upgrade, export memory increase
- Updated dependencies [da76979]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.19.4

## 2.5.6

### Patch Changes

- Updated dependencies [865b5f5]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.19.3

## 2.5.5

### Patch Changes

- 66ac06d: chore :fix version

## 2.5.4

### Patch Changes

- 40e5ad1: chore: revert for MSA

## 2.5.3

### Patch Changes

- 99fb0f4: chore: update deps

## 2.5.2

### Patch Changes

- fc18b70: SDK Upgrade: fixes await logic and prevents unexpected freezes
- Updated dependencies [fc18b70]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.19.2

## 2.5.1

### Patch Changes

- fdf3e57: SDK Upgrade to fixed redundant partitioning of exports
- Updated dependencies [fdf3e57]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.11.1
  - @platforma-open/milaboratories.mixcr-clonotyping-2.ui@1.11.1
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.19.1

## 2.5.0

### Minor Changes

- 4f09d25: - All table transformations migrated from ptransform and custop python scripts to universal PT API
  - Enhance export specifications by adding format property for fraction and sequence columns

### Patch Changes

- Updated dependencies [4f09d25]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.19.0

## 2.4.7

### Patch Changes

- Updated dependencies [46c5291]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.18.3

## 2.4.6

### Patch Changes

- 800ce81: update runenv-python

## 2.4.5

### Patch Changes

- 4fe4a50: update transitive dependencies

## 2.4.4

### Patch Changes

- e198e5f: python scripts doesn't execute without installed python

## 2.4.3

### Patch Changes

- Updated dependencies [dab4944]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.18.2

## 2.4.2

### Patch Changes

- Updated dependencies [7840b40]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.18.1

## 2.4.1

### Patch Changes

- a501b25: bump workflow tengo version

## 2.4.0

### Minor Changes

- 2a9ce2a: - added two aggregated columns: Mean Fraction Of UMIs/Reads, Supprting UMIs/Reads
  - support for RNA-Seq preset
  - fallback for in-frame features for amino-acid sequence columns (for FR4 and VDJRegion)
  - annotation strings for nucleotide and amino-acid sequences of assembling feature

### Patch Changes

- Updated dependencies [2a9ce2a]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.18.0

## 2.3.12

### Patch Changes

- Updated dependencies [50d0b31]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.17.0

## 2.3.11

### Patch Changes

- 9e609d1: bump version of runenv-python-3 in trasitive deps

## 2.3.10

### Patch Changes

- Updated dependencies [632c7c0]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.16.0

## 2.3.9

### Patch Changes

- 671e6b8: bump runenv-python-3 to allow venv to work on windows

## 2.3.8

### Patch Changes

- Updated dependencies [1c2dc52]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.15.1

## 2.3.7

### Patch Changes

- Updated dependencies [20cd6f5]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.15.0

## 2.3.6

### Patch Changes

- Updated dependencies [7a78090]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.14.2

## 2.3.5

### Patch Changes

- Updated dependencies [748457a]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.14.1

## 2.3.4

### Patch Changes

- Updated dependencies [dc86a17]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.14.0

## 2.3.3

### Patch Changes

- Updated dependencies [b1f6427]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.13.0
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.11.0
  - @platforma-open/milaboratories.mixcr-clonotyping-2.ui@1.11.0

## 2.3.2

### Patch Changes

- 531175b: Updated block metadata

## 2.3.1

### Patch Changes

- 90a29d2: SDK upgrade
- Updated dependencies [90a29d2]
- Updated dependencies [90a29d2]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.12.0
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.10.2
  - @platforma-open/milaboratories.mixcr-clonotyping-2.ui@1.10.8

## 2.3.0

### Minor Changes

- 0db1bdf: Migration to hash-based cloonotype keys

### Patch Changes

- Updated dependencies [0db1bdf]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.11.0

## 2.2.10

### Patch Changes

- e03cacd: updating dependencies and republish software
- Updated dependencies [e03cacd]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.10.1
  - @platforma-open/milaboratories.mixcr-clonotyping-2.ui@1.10.7
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.10.1

## 2.2.9

### Patch Changes

- Updated dependencies [b334fd0]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.10.0

## 2.2.8

### Patch Changes

- Updated dependencies [1de5b81]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.9.0

## 2.2.7

### Patch Changes

- Updated dependencies [e84b4df]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.8.2

## 2.2.6

### Patch Changes

- Updated dependencies [f838dd2]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.8.1

## 2.2.5

### Patch Changes

- Updated dependencies [22a4bd4]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.8.0

## 2.2.4

### Patch Changes

- Updated dependencies [a3d8933]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.7.0

## 2.2.3

### Patch Changes

- Updated dependencies [24b689b]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.6.1

## 2.2.2

### Patch Changes

- Updated dependencies [4b789fc]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.6.0
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.10.0
  - @platforma-open/milaboratories.mixcr-clonotyping-2.ui@1.10.6

## 2.2.1

### Patch Changes

- Updated dependencies [fedc4ee]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.5.1

## 2.2.0

### Minor Changes

- 8643dbf: Output column signeture refactoring:
  - chain and receptor information moved to clonotype key axis
  - clonotypingRunId domain also moved to clonotype key axis

### Patch Changes

- Updated dependencies [8643dbf]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.5.0

## 2.1.6

### Patch Changes

- Updated dependencies [cd6367a]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.4.1
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.9.2
  - @platforma-open/milaboratories.mixcr-clonotyping-2.ui@1.10.5

## 2.1.5

### Patch Changes

- Updated dependencies [46dd332]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.4.0

## 2.1.4

### Patch Changes

- Updated dependencies [675cd29]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.3.3

## 2.1.3

### Patch Changes

- Updated dependencies [43d3a75]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.3.2

## 2.1.2

### Patch Changes

- df71006: chore: republish block

## 2.1.1

### Patch Changes

- e108f59: Dependency upgrade
- Updated dependencies [e108f59]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.9.1
  - @platforma-open/milaboratories.mixcr-clonotyping-2.ui@1.10.4
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.3.1

## 2.1.0

### Minor Changes

- 71e5326: Full support for SC data

### Patch Changes

- Updated dependencies [71e5326]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.3.0

## 2.0.9

### Patch Changes

- Updated dependencies [eeed3eb]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.2.2

## 2.0.8

### Patch Changes

- Updated dependencies [40f2800]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.2.1

## 2.0.7

### Patch Changes

- Updated dependencies [4b82d2d]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.2.0

## 2.0.6

### Patch Changes

- Updated dependencies [b5204ea]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.9.0
  - @platforma-open/milaboratories.mixcr-clonotyping-2.ui@1.10.3

## 2.0.5

### Patch Changes

- Updated dependencies [aed9be8]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.1.1

## 2.0.4

### Patch Changes

- Updated dependencies [3e7235c]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.model@1.8.1
  - @platforma-open/milaboratories.mixcr-clonotyping-2.ui@1.10.2

## 2.0.3

### Patch Changes

- Updated dependencies [a168fe3]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.1.0

## 2.0.2

### Patch Changes

- dff8738: Fixes wrong link in block description

## 2.0.1

### Patch Changes

- Updated dependencies [6c45177]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.0.1

## 2.0.0

### Major Changes

- f3e6573: First build of MiXCR Clonotyping 2
  - clonotypeKey based output

### Patch Changes

- Updated dependencies [f3e6573]
  - @platforma-open/milaboratories.mixcr-clonotyping-2.workflow@2.0.0

## 1.8.13

### Patch Changes

- Updated dependencies [885401d]
  - @platforma-open/milaboratories.mixcr-clonotyping.ui@1.10.1

## 1.8.12

### Patch Changes

- Updated dependencies [5ca4eb7]
- Updated dependencies [a4dc2aa]
  - @platforma-open/milaboratories.mixcr-clonotyping.workflow@1.15.0
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.8.0
  - @platforma-open/milaboratories.mixcr-clonotyping.ui@1.10.0

## 1.8.11

### Patch Changes

- Updated dependencies [b049d9d]
- Updated dependencies [b049d9d]
  - @platforma-open/milaboratories.mixcr-clonotyping.ui@1.9.1
  - @platforma-open/milaboratories.mixcr-clonotyping.workflow@1.14.1

## 1.8.10

### Patch Changes

- Updated dependencies [c6b6860]
  - @platforma-open/milaboratories.mixcr-clonotyping.workflow@1.14.0

## 1.8.9

### Patch Changes

- Updated dependencies [95a3ac2]
  - @platforma-open/milaboratories.mixcr-clonotyping.workflow@1.13.0

## 1.8.8

### Patch Changes

- Updated dependencies [a370729]
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.7.0
  - @platforma-open/milaboratories.mixcr-clonotyping.ui@1.9.0

## 1.8.7

### Patch Changes

- Updated dependencies [db3cc0a]
  - @platforma-open/milaboratories.mixcr-clonotyping.workflow@1.12.0
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.6.0
  - @platforma-open/milaboratories.mixcr-clonotyping.ui@1.8.0

## 1.8.6

### Patch Changes

- Updated dependencies [9448c22]
  - @platforma-open/milaboratories.mixcr-clonotyping.ui@1.7.2

## 1.8.5

### Patch Changes

- Updated dependencies [392d6f3]
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.5.1
  - @platforma-open/milaboratories.mixcr-clonotyping.ui@1.7.1

## 1.8.4

### Patch Changes

- 29ff040: MILAB-680

## 1.8.3

### Patch Changes

- Updated dependencies [53900ff]
  - @platforma-open/milaboratories.mixcr-clonotyping.workflow@1.11.0

## 1.8.2

### Patch Changes

- 07bbe21: pfconv update

## 1.8.1

### Patch Changes

- 7632e59: pfconv update

## 1.8.0

### Minor Changes

- 8652c07: new columns added

### Patch Changes

- Updated dependencies [8652c07]
  - @platforma-open/milaboratories.mixcr-clonotyping.workflow@1.10.0
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.5.0
  - @platforma-open/milaboratories.mixcr-clonotyping.ui@1.7.0

## 1.7.7

### Patch Changes

- 983fedf: chore: fix changelog

## 1.7.6

### Patch Changes

- 9454329: Update ui-vue to 1.21.21, model to 1.21.20
- Updated dependencies [9454329]
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.4.4
  - @platforma-open/milaboratories.mixcr-clonotyping.ui@1.6.8
  - @platforma-open/milaboratories.mixcr-clonotyping.workflow@1.9.8

## 1.7.5

### Patch Changes

- Updated dependencies [e1fe8bf]
  - @platforma-open/milaboratories.mixcr-clonotyping.workflow@1.9.7

## 1.7.4

### Patch Changes

- Updated dependencies [a6f9198]
  - @platforma-open/milaboratories.mixcr-clonotyping.workflow@1.9.6

## 1.7.3

### Patch Changes

- 02b681a: use PlChartStackedBar component
- Updated dependencies [02b681a]
  - @platforma-open/milaboratories.mixcr-clonotyping.ui@1.6.7
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.4.3
  - @platforma-open/milaboratories.mixcr-clonotyping.workflow@1.9.5

## 1.7.2

### Patch Changes

- Updated dependencies [b59aa03]
  - @platforma-open/milaboratories.mixcr-clonotyping.ui@1.6.6

## 1.7.1

### Patch Changes

- Updated dependencies [b27bcb1]
  - @platforma-open/milaboratories.mixcr-clonotyping.ui@1.6.5

## 1.7.0

### Minor Changes

- 50dc3f7: chore: bump version

## 1.6.1

### Patch Changes

- Updated dependencies [3547353]
  - @platforma-open/milaboratories.mixcr-clonotyping.ui@1.6.4

## 1.6.0

### Minor Changes

- 151c138: chore: update ci wf

### Patch Changes

- Updated dependencies [759f4af]
  - @platforma-open/milaboratories.mixcr-clonotyping.ui@1.6.3

## 1.5.4

### Patch Changes

- Updated dependencies [2fbd0c8]
  - @platforma-open/milaboratories.mixcr-clonotyping.workflow@1.9.4

## 1.5.3

### Patch Changes

- Updated dependencies [b2bf6b4]
  - @platforma-open/milaboratories.mixcr-clonotyping.workflow@1.9.3

## 1.5.2

### Patch Changes

- 87757bd: SDK upgrade
- Updated dependencies [87757bd]
- Updated dependencies [87757bd]
  - @platforma-open/milaboratories.mixcr-clonotyping.ui@1.6.2
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.4.2
  - @platforma-open/milaboratories.mixcr-clonotyping.workflow@1.9.2

## 1.5.1

### Patch Changes

- 54155d9: SDK upgrade
- Updated dependencies [54155d9]
- Updated dependencies [54155d9]
  - @platforma-open/milaboratories.mixcr-clonotyping.workflow@1.9.1
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.4.1
  - @platforma-open/milaboratories.mixcr-clonotyping.ui@1.6.1

## 1.5.0

### Minor Changes

- 9ccb1fd: Support of trace annotations; SDK upgrade

### Patch Changes

- 8198363: added component PlAgTextAndButtonCell
- ce4d025: ui-vue 1.10.18
- Updated dependencies [555bb9c]
- Updated dependencies [f18f2e3]
- Updated dependencies [9ccb1fd]
- Updated dependencies [53d545e]
- Updated dependencies [8198363]
  - @platforma-open/milaboratories.mixcr-clonotyping.ui@1.6.0
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.4.0
  - @platforma-open/milaboratories.mixcr-clonotyping.workflow@1.9.0

## 1.4.2

### Patch Changes

- 1f25d8e: Output colums ordering. SDK upgrade, preset list fixes.
- Updated dependencies [1f25d8e]
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.3.2
  - @platforma-open/milaboratories.mixcr-clonotyping.ui@1.5.2
  - @platforma-open/milaboratories.mixcr-clonotyping.workflow@1.8.2

## 1.4.1

### Patch Changes

- 9380126: Updated styles for progress-cell
- af5b969: Fix for blinking dropdowns, align reports are now loaded as soon as possible, migration to new SDK.
- Updated dependencies [9380126]
- Updated dependencies [af5b969]
  - @platforma-open/milaboratories.mixcr-clonotyping.ui@1.5.1
  - @platforma-open/milaboratories.mixcr-clonotyping.workflow@1.8.1
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.3.1

## 1.4.0

### Minor Changes

- e6fb4f5: Fasta input support. Major SDK upgrade.

### Patch Changes

- Updated dependencies [e6fb4f5]
  - @platforma-open/milaboratories.mixcr-clonotyping.workflow@1.8.0
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.3.0
  - @platforma-open/milaboratories.mixcr-clonotyping.ui@1.5.0

## 1.3.1

### Patch Changes

- Updated dependencies [aa9aeeb]
  - @platforma-open/milaboratories.mixcr-clonotyping.ui@1.4.1

## 1.3.0

### Minor Changes

- fddc283: - Cache MiXCR results for 48h
  - Migrate to new pfconv params & fix columns

### Patch Changes

- Updated dependencies [fddc283]
  - @platforma-open/milaboratories.mixcr-clonotyping.workflow@1.7.0
  - @platforma-open/milaboratories.mixcr-clonotyping.ui@1.4.0

## 1.2.10

### Patch Changes

- Updated dependencies [204e8ff]
  - @platforma-open/milaboratories.mixcr-clonotyping.workflow@1.6.2

## 1.2.9

### Patch Changes

- 240c5b2: update ui sdk (auto-hug for the Ghost button) & use 24x24 settings icon
- dc4c8c7: SDK upgrade
- Updated dependencies [240c5b2]
- Updated dependencies [87eb0db]
- Updated dependencies [dc4c8c7]
  - @platforma-open/milaboratories.mixcr-clonotyping.ui@1.3.1
  - @platforma-open/milaboratories.mixcr-clonotyping.workflow@1.6.1
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.2.1

## 1.2.8

### Patch Changes

- debcc6a: Use PlLogView directly to display any log handle logs
- Updated dependencies [6ac0c86]
- Updated dependencies [6ac0c86]
- Updated dependencies [debcc6a]
- Updated dependencies [abd805e]
  - @platforma-open/milaboratories.mixcr-clonotyping.workflow@1.6.0
  - @platforma-open/milaboratories.mixcr-clonotyping.ui@1.3.0
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.2.0

## 1.2.7

### Patch Changes

- 6c574ab: SDK upgrade
- Updated dependencies [6c574ab]
- Updated dependencies [f0d4026]
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.1.9
  - @platforma-open/milaboratories.mixcr-clonotyping.ui@1.2.5
  - @platforma-open/milaboratories.mixcr-clonotyping.workflow@1.5.1

## 1.2.6

### Patch Changes

- Updated dependencies [ba1094c]
  - @platforma-open/milaboratories.mixcr-clonotyping.workflow@1.5.0

## 1.2.5

### Patch Changes

- 4e79c1d: Preset file support & SDK upgrade
- Updated dependencies [4e79c1d]
  - @platforma-open/milaboratories.mixcr-clonotyping.workflow@1.4.1
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.1.8
  - @platforma-open/milaboratories.mixcr-clonotyping.ui@1.2.4

## 1.2.4

### Patch Changes

- 5238326: SDK upgrade
- Updated dependencies [5238326]
- Updated dependencies [5238326]
- Updated dependencies [5238326]
  - @platforma-open/milaboratories.mixcr-clonotyping.workflow@1.4.0
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.1.7
  - @platforma-open/milaboratories.mixcr-clonotyping.ui@1.2.3

## 1.2.3

### Patch Changes

- Updated dependencies [11af733]
- Updated dependencies [50f6bae]
- Updated dependencies [50f6bae]
- Updated dependencies [797f5bf]
  - @platforma-open/milaboratories.mixcr-clonotyping.workflow@1.3.0
  - @platforma-open/milaboratories.mixcr-clonotyping.ui@1.2.2

## 1.2.2

### Patch Changes

- 9a99a0d: SDK upgrade
- Updated dependencies [9a99a0d]
- Updated dependencies [9a99a0d]
- Updated dependencies [9a99a0d]
- Updated dependencies [9a99a0d]
  - @platforma-open/milaboratories.mixcr-clonotyping.workflow@1.2.1
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.1.6
  - @platforma-open/milaboratories.mixcr-clonotyping.ui@1.2.1

## 1.2.1

### Patch Changes

- 57faff1: Update SDK

## 1.2.0

### Minor Changes

- ffe5dc0: - Update Platforma SDK
  - Fix block deduplication bug
  - Better styles for the table component
  - Fix annotation of export counts
  - Fix chain axis nature (scaleCompatible)

### Patch Changes

- Updated dependencies [ffe5dc0]
  - @platforma-open/milaboratories.mixcr-clonotyping.workflow@1.2.0
  - @platforma-open/milaboratories.mixcr-clonotyping.ui@1.2.0

## 1.1.9

### Patch Changes

- 4b70a39: chore: fix software.mixcr pkg name
- cb2a1a3: Use PlDropdownRef
- Updated dependencies [4b70a39]
- Updated dependencies [cb2a1a3]
  - @platforma-open/milaboratories.mixcr-clonotyping.workflow@1.1.4
  - @platforma-open/milaboratories.mixcr-clonotyping.ui@1.1.6

## 1.1.7

### Patch Changes

- Updated dependencies [be26771]
  - @platforma-open/milaboratories.mixcr-clonotyping.workflow@1.1.3

## 1.1.6

### Patch Changes

- Logo update
- Updated dependencies
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.1.5
  - @platforma-open/milaboratories.mixcr-clonotyping.ui@1.1.5
  - @platforma-open/milaboratories.mixcr-clonotyping.workflow@1.1.2

## 1.1.5

### Patch Changes

- Updated dependencies [9dc0ce6]
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.1.4
  - @platforma-open/milaboratories.mixcr-clonotyping.ui@1.1.4

## 1.1.4

### Patch Changes

- Updated dependencies [cf5a66a]
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.1.3
  - @platforma-open/milaboratories.mixcr-clonotyping.ui@1.1.3

## 1.1.3

### Patch Changes

- dd6bab9: build script fixes
- 2e2ff70: fix to build scripts

## 1.1.2

### Patch Changes

- 99b1a7f: SDK upgrade & secrets API usage in workflow
- Updated dependencies [c680030]
- Updated dependencies [99b1a7f]
  - @platforma-open/milaboratories.mixcr-clonotyping.ui@1.1.1
  - @platforma-open/milaboratories.mixcr-clonotyping.workflow@1.1.1
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.1.1

## 1.1.1

### Patch Changes

- 09a7eb1: SDK upgrade

## 1.1.0

### Minor Changes

- db5308b: migration to pl-open

### Patch Changes

- Updated dependencies [db5308b]
  - @platforma-open/milaboratories.mixcr-clonotyping.workflow@1.1.0
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.1.0
  - @platforma-open/milaboratories.mixcr-clonotyping.ui@1.1.0

## 1.0.1

### Patch Changes

- 3a4df33: Initial release
- Updated dependencies [3a4df33]
  - @platforma-open/milaboratories.mixcr-clonotyping.model@1.0.1
  - @platforma-open/milaboratories.mixcr-clonotyping.ui@1.0.1
  - @platforma-open/milaboratories.mixcr-clonotyping.workflow@1.0.1
