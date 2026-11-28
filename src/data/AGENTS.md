# Golden factual corpus

Applies to `events/`, `companies/`, `people/` and their factual views, not catalog activity JSON stored beside them.

- For qualifying activity, corporate evidence, hiring modality, date substitutes, source handling and historical attribution, use the [Golden evidence contract](../../docs/GOLDEN.md). Start from the checked-in corpus and follow the user's authorized scope.
- Keep factual/editorial separation and the ban on unsupported rankings, adoption conclusions or permanent technology tags. Each Event records a dated observable occurrence, its participants and representative sources.
- Give every source its structured `kind` and, only when the source makes it clear, `dateBasis` ([vocabulary](../../docs/GOLDEN.md#source-modality-and-hiring)); classify the document from its URL, title and summary.
- Preserve source modality: a company posted a role, a paper reports, a patent describes. Hiring text alone is not deployed practice. Employer changes, acquisitions and standards participation alone do not establish methodology transfer; sharing a posting does not make someone an Event participant.
- Strengthen an existing milestone when a source supports the same fact. Reposts, regional variants and repeated hiring do not each require a new Event. Review duplicate warnings rather than treating them as automatic deletion instructions.
- Company `predecessors` and Person `affiliations` reuse sources already verified on Golden Events; `aliases` only widen search. Keep affiliations representative rather than a staff list ([lineage contract](../../docs/GOLDEN.md#company-lineage-and-person-affiliations)).
- [Timeline terminology](../../docs/TIMELINE.md#terminology) defines the coarse `kind` meanings; [the Golden schema](../lib/golden-schema.mjs) owns record shape. Current factual evidence stays in the records, not a duplicate research ledger.
- Stop when the timeline can be responsibly reassessed. Do not retain scratch collections, downloaded pages, exhaustive search logs or speculative notes.
