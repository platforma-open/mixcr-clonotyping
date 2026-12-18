---
"@platforma-open/milaboratories.mixcr-clonotyping-2": patch
"@platforma-open/milaboratories.mixcr-clonotyping-2.workflow": patch
"@platforma-open/milaboratories.mixcr-clonotyping-2.model": patch
"@platforma-open/milaboratories.mixcr-clonotyping-2.ui": patch
---

On servers that retry out-of-memory jobs, MiXCR steps first request less memory (about two thirds of today's request; 80% for `assemble` sized from the clone estimate), and each automatic retry doubles it. Step settings show the lowered first request.
