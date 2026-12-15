---
"@platforma-open/milaboratories.mixcr-clonotyping-2.model": minor
"@platforma-open/milaboratories.mixcr-clonotyping-2": patch
---

Declare `applyParams`, the inverse of `templateParams`: params are written onto the block's data, keeping per-step resource overrides, the table view state and local files the params cannot describe. A kept local library file keeps its gzip flag and species; params set those two only together with a library file of their own.
