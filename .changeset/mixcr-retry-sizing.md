---
"@platforma-open/milaboratories.mixcr-clonotyping-2": patch
"@platforma-open/milaboratories.mixcr-clonotyping-2.workflow": patch
"@platforma-open/milaboratories.mixcr-clonotyping-2.model": patch
"@platforma-open/milaboratories.mixcr-clonotyping-2.ui": patch
"@platforma-open/milaboratories.mixcr-clonotyping-2.kind": patch
---

- On servers that retry out-of-memory jobs, MiXCR steps first request less memory (half the floor, 80% of the per-input rate); each automatic retry doubles it
- Small bug fixes and improvements
