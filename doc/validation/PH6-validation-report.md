# PH6 — Migration to ESLint 10: validation report

**Project:** Climat Guardian  
**Repository:** `museebolo/climat_guardian`  
**Component:** `nextjs-interface`  
**Branch:** `refactor/eslint-recommended-rules`  
**Reference commit:** `44ef0e6` (abbreviated)  
**Migration commit:** `ec9f8ce` (abbreviated)  
**Report date:** 29 December 2026  
**Revision:** 1.0 — repository-ready edition  
**Status:** Candidate accepted and local migration commit validated; evidence archiving and remote CI pending.

## 1. Executive summary

PH6 completes the migration of the Climat Guardian Next.js interface from ESLint 9 to ESLint 10. It follows the dependency consolidation, configuration modernization and remediation documented in [PH3-09](PH3-09-validation-report.md).

The migration updates only two direct development dependencies, ESLint and `@eslint/js`, together with the required transitive lockfile changes. All application sources, ESLint and TypeScript configuration files, other direct dependencies and production dependency trees are preserved.

| Indicator | Reference (R) | Candidate (C) |
| --- | ---: | ---: |
| ESLint | 9.39.5 | 10.17.0 |
| @eslint/js | 9.39.5 | 10.0.1 |
| Linted files | 61 | 61 |
| Lint errors | 0 | 0 |
| Lint warnings | 0 | 0 |
| Fatal diagnostics | 0 | 0 |
| Synthetic rule scenarios passed | 16/16 | 16/16 |
| Lockfile package entries | 386 | 363 |
| Median lint duration | 2.164 s | 2.123 s |
| Median peak RSS | 432.914 MiB | 449.691 MiB |
| Clean installation, lint, formatting, build, TypeScript | PASS | PASS |

Three additional recommended ESLint rules are enabled and the protection against shadowing `globalThis` is strengthened. The existing code requires no further remediation. The final local commit contains exactly two files, with 196 insertions and 438 deletions; 66 other tracked interface files are unchanged.

All completed acceptance checks passed within the defined scope. No new regression was demonstrated by these checks. This conclusion does not establish exhaustive rule equivalence, application-wide functional non-regression, production deployment readiness or the absence of security vulnerabilities.

## 2. Scope and relationship to the modernization roadmap

The initial roadmap assigns PH0 to baseline verification, PH1 to Radix UI, PH2 to forms and calendar, PH3 to Next.js and its tooling, PH4 to ESLint configuration modernization, PH5 to TypeScript ESLint, PH6 to ESLint 10, PH7 to assessment of TypeScript 7, and PH8 to CI and dependency harmonization.

The earlier work recorded as PH3-09 had already strengthened the ESLint policy and eliminated its diagnostics. PH6 uses that accepted configuration and source baseline; it does not reopen the earlier remediation.

### 2.1 Objectives

- Migrate to ESLint 10 using a strictly resolved dependency graph.
- Preserve every non-targeted direct dependency, application source and configuration file.
- Compare effective configurations, file coverage and observed lint behavior.
- Verify that the recommended rule changes operate as expected.
- Establish installation reproducibility, technical validation and performance measurements in a common environment.
- Integrate only the accepted candidate and preserve the supporting evidence.

### 2.2 Non-goals and limitations

PH6 does not upgrade Next.js, React, TypeScript or TypeScript ESLint beyond their reference versions. It does not introduce new type-aware presets, alter the CI workflows, correct historical application defects, publish GitHub issues, or deploy the application.

The complete PH3-09 browser/functional campaign was not repeated. This deliberate scope decision was approved because the application sources and production dependency graph are unchanged. The known defects and observations from that campaign remain separate. A production Compose deployment and remote GitHub CI were not executed as part of PH6.

## 3. Reference and controlled environment

### 3.1 Repository baseline

The reference is local commit `44ef0e6`, after the following commits:

| Commit | Description |
| --- | --- |
| `c9a813f` | Consolidate lint dependencies and plugins |
| `455af79` | Enable recommended robustness rules and resolve violations |
| `250c257` | Reorganize documentation directory |
| `44ef0e6` | Add PH3-09 validation report |

The reference working tree was clean. Two isolated copies of the tracked interface were extracted from the same revision: R (ESLint 9 reference) and C (ESLint 10 candidate). Their initial contents and SHA-256 manifests were verified before changes.

### 3.2 Toolchain

| Component | Reference | Candidate |
| --- | --- | --- |
| Next.js | 16.5.3 | Unchanged |
| React / React DOM | 19.3.1 | Unchanged |
| TypeScript | 6.0.3 | Unchanged |
| TypeScript ESLint | 8.77.0 | Unchanged |
| Next.js ESLint plugin | 16.5.3 | Unchanged |
| React Hooks ESLint plugin | 7.1.1 | Unchanged |
| globals | 17.15.0 (locked) | Unchanged |
| ESLint | 9.39.5 | 10.17.0 |
| @eslint/js | 9.39.5 | 10.0.1 |
| Node.js (comparative tests) | 24.24.0 | 24.24.0 |
| npm (comparative tests) | 11.21.3 | 11.21.3 |
| Platform | Linux/x64 | Linux/x64 |

Comparative tests use the same existing Node.js 24 Docker image (Alpine Linux), identified by:

```
sha256:e5e5b585ad6229f99ce53561121c776d74814b6c461703ea8608af9f5ebde92c
```

The repository's development and production Node Dockerfiles and relevant CI setup already specify Node.js 24. The native host reported Node.js 20.19.2 and npm 9.2.0; its existing installation was not replaced.

## 4. Dependency compatibility and controlled migration (PH6-01 to PH6-04)

Registry metadata and the reference lockfile were examined before installation. Eight installed packages with an ESLint peer constraint accepted ESLint 10.17.0; no conflicting ESLint peer constraint was observed. TypeScript ESLint 8.77.0 declared support for the selected ESLint major and the retained TypeScript 6.0.3.

Only these direct declarations changed:

```diff
-    "@eslint/js": "^9.39.5",
+    "@eslint/js": "^10.0.1",
-    "eslint": "^9.39.5",
+    "eslint": "^10.17.0",
```

The candidate lockfile was first resolved without installing dependencies or executing lifecycle scripts. Strict peer dependency resolution was used, without force or legacy-peer-deps mode. The candidate retained the existing lockfile format.

### 4.1 Lockfile delta

| Metric | Count |
| --- | ---: |
| Reference package entries | 386 |
| Candidate package entries | 363 |
| Added entries | 10 |
| Removed entries | 33 |
| Updated entries | 16 |
| Metadata-only changes | 0 |
| Net change | −23 |
| Potential production entries changed | 0 |

The removal of the legacy `@eslint/eslintrc` dependency and associated development dependencies is part of the observed delta. ESLint's parser, configuration internals and cache-related dependencies also change. The latter introduce stricter Node.js engine requirements in the resolved graph.

### 4.2 Runtime compatibility decision

Although the selected ESLint release itself declares support for Node.js 20.19 and later supported major versions, three candidate transitive entries were incompatible with the native Node.js 20.19.2 environment:

| Locked package | Declared Node.js requirement |
| --- | --- |
| hashery 3.0.6 | >=22.18 |
| hookified 3.3.1 | >=22.18.0 |
| qified 0.13.4 | >=22 |

The common optional Windows IA-32 entry `@img/sharp-win32-ia32@0.35.5` has a Node.js 20 engine restriction, but is platform-specific and unchanged between R and C. It did not prevent installation on the tested Linux/x64 platform.

The approved resolution was to validate both environments using the existing Node.js 24 container rather than bypass engine requirements, modify the candidate to retain native Node.js 20 compatibility, or upgrade the host during PH6.

### 4.3 Clean installations

Both R and C passed `npm ci` using development dependencies, strict peer dependencies and engine-strict mode, without force or legacy peer dependency handling. The four package/lockfile SHA-256 checks were unchanged afterwards.

## 5. Effective configuration and lint scope (PH6-05)

Next.js route type generation succeeded in both series and produced identical `next-env.d.ts` files. The complete ESLint API run reported the same 61 files, matching the previously established PH3-09 lint scope.

| Control | R | C |
| --- | ---: | ---: |
| Lint scope | 61 | 61 |
| Affected files | 0 | 0 |
| Errors | 0 | 0 |
| Warnings | 0 | 0 |
| Fatals | 0 | 0 |
| Fixable errors / warnings | 0 / 0 | 0 / 0 |

Effective flat configurations were captured for all 61 files. API and CLI configuration outputs agreed for the two representative files checked in each environment.

### 5.1 Rule changes

Six distinct core rule IDs changed in the effective configuration.

| Rule | R | C | Scope |
| --- | --- | --- | ---: |
| no-unassigned-vars | Absent | Error | 61 |
| no-useless-assignment | Absent | Error | 61 |
| preserve-caught-error | Absent | Error, new effective default options | 61 |
| no-shadow-restricted-names | Error, reportGlobalThis=false | Error, reportGlobalThis=true | 61 |
| no-constant-binary-expression | Error | Error, checkRelationalComparisons=false | 61 |
| no-unused-vars | Severity 2 or 0 | Same severity with explicit default options | 61 |

The three newly enabled rules account for 183 per-file rule severity increases (three rules × 61 files). No severity reduction was observed. This figure is not a count of new distinct rules, errors or warnings.

All serialized plugin rule configurations were identical for the 61 files, including TypeScript ESLint, Next.js and React Hooks. Equality of serialized settings is not an exhaustive proof of identical plugin behavior across ESLint engines.

The core `no-unused-vars` rule stays active on the three JavaScript module configuration files and disabled on the remaining 58 files. The TypeScript-specific unused-variable policy remains unchanged.

### 5.2 Language options

The only languageOptions differences observed were the following three parser-version changes:

| File | R | C |
| --- | --- | --- |
| eslint.config.mjs | Espree 10.4.0 | Espree 11.2.0 |
| next.config.mjs | Espree 10.4.0 | Espree 11.2.0 |
| postcss.config.mjs | Espree 10.4.0 | Espree 11.2.0 |

All other serialized language options were identical.

### 5.3 Targeted rule experiments

Eight paired examples (one violating case and one correct case) were analyzed with ESLint's lintText API under the project's actual file-specific configurations. The expected result was evaluated for the named target rule; other possible non-fatal diagnostics in synthetic snippets were not the subject of these assertions.

| Scenario | Target rule | R violations | C violations |
| --- | --- | ---: | ---: |
| P01 — read unassigned variable | no-unassigned-vars | 0 | 1 |
| P02 — unused assignment | no-useless-assignment | 0 | 1 |
| P03 — loss of caught error | preserve-caught-error | 0 | 1 |
| P04 — shadow globalThis | no-shadow-restricted-names | 0 | 1 |
| P05 — constant binary expression | no-constant-binary-expression | 1 | 1 |
| P06 — unused JavaScript variable | no-unused-vars | 1 | 1 |
| P07 — unused TypeScript variable | @typescript-eslint/no-unused-vars | 1 | 1 |
| P08 — explicit any | @typescript-eslint/no-explicit-any | 1 | 1 |

All eight correct examples produced zero target-rule diagnostics in each engine. All expected diagnostics had error severity; no fatal or unattributed diagnostic was observed in these probes.

**Result:** 16/16 scenarios passed in R and 16/16 in C (32/32 total). The tests confirm additional detection in the targeted examples and preservation of the four previously active controls tested. They do not establish exhaustive coverage of all rules or every changed rule option.

## 6. Remediation (PH6-06)

No diagnostic was reported on the actual candidate project. Therefore no application source correction, ESLint suppression, configuration override, or TypeScript configuration change was required.

PH6-06 was closed without implementation changes.

## 7. Technical validation and non-regression (PH6-07)

### 7.1 Technical checks

All eight comparative controls passed with the same Node.js 24 image. The checks in this stage ran without network access.

| Check | R | C |
| --- | --- | --- |
| npm run lint | PASS | PASS |
| npm run format:check | PASS | PASS |
| npm run build | PASS | PASS |
| tsc --noEmit --incremental false | PASS | PASS |
| Tracked source/configuration integrity | PASS | PASS |
| Manifest integrity | PASS | PASS |

### 7.2 Dependency trees and audit

Both complete installed dependency trees and both production dependency trees were successfully enumerated. R contained the intended ESLint 9 and @eslint/js 9 versions; C contained the intended ESLint 10 and @eslint/js 10 versions, without an additional ESLint 9 installation reported in its complete tree.

The complete production dependency trees were equal, not merely the top-level production dependency declarations.

Four npm audits succeeded: full and production-only audits for each series. Each reported zero findings (info, low, moderate, high and critical). Audit results describe the registry advisories applicable at the time of the checks, not an exhaustive security assessment.

### 7.3 Performance

An initial single-run comparison observed a 3.3% reduction in elapsed time and a 47.3% increase in peak RSS. These observations motivated a repeated experiment rather than a conclusion based on one run.

The repeated experiment reused the same measurement script and image for R and C, with cache and network access disabled, using independent Node processes. Execution order alternated between R/C and C/R. One initial run for each series was excluded from the statistics; this was a filesystem/process-environment warm-up, not JIT warm-up within the same process.

| Iteration | R time (s) | C time (s) | R peak RSS (MiB) | C peak RSS (MiB) |
| --- | ---: | ---: | ---: | ---: |
| Warm-up | 2.446 | 2.480 | 440.1 | 462.1 |
| 1 | 2.134 | 2.111 | 433.0 | 470.4 |
| 2 | 2.140 | 2.076 | 405.2 | 431.9 |
| 3 | 2.307 | 2.135 | 394.6 | 439.0 |
| 4 | 2.200 | 2.161 | 476.2 | 448.6 |
| 5 | 2.188 | 2.076 | 432.8 | 473.5 |
| 6 | 2.035 | 2.141 | 514.8 | 450.8 |

| Metric (warm-up excluded) | R | C |
| --- | ---: | ---: |
| Minimum duration (s) | 2.035 | 2.076 |
| Median duration (s) | 2.164 | 2.123 |
| Maximum duration (s) | 2.307 | 2.161 |
| Minimum peak RSS (MiB) | 394.578 | 431.918 |
| Median peak RSS (MiB) | 432.914 | 449.691 |
| Maximum peak RSS (MiB) | 514.836 | 473.480 |

Median variation reported by the analysis script: **−1.89% duration, +3.88% peak RSS**. The median memory difference is approximately 16.8 MiB.

All 14 executions (including the two warm-ups) passed file-set and diagnostic assertions: 61 files, zero errors, warnings or fatal diagnostics. The initially observed 47.3% memory increase was not reproduced in the repeated median comparison. The sample is limited to six measured runs for each version on one host; it does not support a claim of statistically significant improvement or a general memory bound. No concerning performance regression was observed, and the result was accepted.

## 8. Candidate acceptance

The complementary decisions were explicitly approved after PH6-07-C:

| ID | Approved decision |
| --- | --- |
| D-M12 | Accept the observed ESLint 10 performance. |
| D-M13 | Accept ESLint 10.17.0 and @eslint/js 10.0.1 as the candidate. |
| D-M14 | Preserve the entire application source and existing ESLint configuration. |
| D-M15 | Do not repeat the entire PH3-09 functional campaign, given identical source and production dependency trees. |
| D-M16 | Integrate the two manifests in a dedicated commit. |
| D-M17 | Preserve evidence and produce a dedicated PH6 validation report. |

The earlier approved constraints included isolated reference/candidate experiments, strict peer resolution, no force/legacy peer flags, no unrelated dependency changes, consistent Node.js 24 validation, and acceptance of the native Node.js 20 tooling limitation.

## 9. Final integration (PH6-08-A to PH6-08-D)

### 9.1 Candidate freeze

All 68 tracked interface files were compared with the reference and actual repository. The only differences were the two intended manifests. The frozen manifest digests are:

| File | Reference SHA-256 | Candidate SHA-256 |
| --- | --- | --- |
| package.json | `ea57157904485ed0214cb791dee0278c75b6b16855136e76569ba50949555305` | `b8340eaf0b10ab6985ae1e0a303c6a00db4f56299929352536184dd6649eb197` |
| package-lock.json | `115b16b798e7d922452e2a8fbea7ab198061dc93393e7e61ac6cbc002ff51d1c` | `8a8d9d9b4dcc156e1c085bf0ca9af054c33bf14aac95d0baa9cb0b814008f672` |

### 9.2 Final integrated validation

The two frozen candidate files were copied into the original working tree, without a new dependency resolution. The resulting patch was saved and checked against the approved scope.

A fresh validation workspace was populated from the actual integrated tracked files, with all 68 file hashes verified. This avoided replacing the host's existing node_modules or mixing Alpine and native glibc dependencies.

| Final acceptance check | Status |
| --- | --- |
| Installed dependency tree identical to C | PASS |
| Strict npm ci on Node.js 24 | PASS |
| npm audit — zero reported findings | PASS |
| Next.js route type generation | PASS |
| npm run lint | PASS |
| npm run format:check | PASS |
| npm run build | PASS |
| Independent TypeScript check | PASS |
| ESLint JSON analysis: 61 files, zero diagnostics | PASS |
| Validation copy and actual repository file integrity | PASS |
| Integrated patch unchanged | PASS |

### 9.3 Migration commit

The following local commit was created and verified:

```
ec9f8ce build(deps-dev): migrate to ESLint 10
```

It modifies only:

- `nextjs-interface/package.json`
- `nextjs-interface/package-lock.json`

Commit statistics: 2 files changed, 196 insertions, 438 deletions. The committed binary patch matches the approved integration patch, both committed manifests match the frozen candidate files, and the working tree was clean after the commit.

No push, pull request, merge or issue publication was performed in this phase.

## 10. Traceability of evidence

The report synthesizes the supplied terminal outputs and acceptance decisions. The raw logs, scripts, JSON results and hashes remain in the project's separate validation workspace on the test host. The complete evidence set has not been independently re-read for this report. The following paths identify records relative to that workspace's reports directory, not files distributed with this repository.

| Step | Evidence / record |
| --- | --- |
| PH6-03 | git-commit.txt; baseline.sha256; initial integrity logs |
| PH6-04-A | Dependency resolution log and manifest comparison |
| PH6-04-B | lock-delta.tsv; lockfile analysis and engine warnings |
| PH6-04-E | R/C installation logs; dependencies.sha256 |
| PH6-05-A | Type generation and source-integrity logs |
| PH6-05-B | lint.cjs; R/C lint results and summaries |
| PH6-05-C | files.json — normalized 61-file lint scope |
| PH6-05-D | R/C effective configuration JSON; capture script |
| PH6-05-E | Rule/configuration comparison |
| PH6-05-F | analysis.log — parser and plugin rule comparison |
| PH6-05-G | probes.cjs; R/C scenario results and logs |
| PH6-07-A | R/C technical logs and source-integrity reports |
| PH6-07-B | R/C full and production dependency trees; audit JSON and analysis.log |
| PH6-07-C | Per-run logs, results and summaries; measurement script and analysis.log |
| PH6-08-A | reference/ and candidate/ manifests; manifests.sha256; manifest patches |
| PH6-08-B | integration.patch; integration.patch.sha256; expected and modified file lists |
| PH6-08-C | integrated.sha256; installation, build, lint and audit logs; final integrity checks |
| PH6-08-D | git-commit.txt; commit-details.txt; committed.patch; committed.patch.sha256 |

PH6-08-E produces this report. PH6-08-F will preserve the selected evidence under an archive integrity manifest. The archive is not asserted to have been created or independently verified until that step is completed. Private logs and raw evidence should be retained separately from any public repository edition; review their contents before disclosure.

## 11. Remaining work and conclusion

| Item | State at report preparation |
| --- | --- |
| PH6-01 — Inventory | Complete |
| PH6-02 — Compatibility | Complete |
| PH6-03 — Isolated reference/candidate copies | Complete |
| PH6-04 — Dependency migration | Complete |
| PH6-05 — Configuration and diagnostics | Complete |
| PH6-06 — Remediation | Complete; no source change required |
| PH6-07 — Technical and comparative acceptance | Complete |
| PH6-08-A to PH6-08-D — Integration and local commit | Complete |
| PH6-08-E — Report | Prepared for review |
| PH6-08-F — Evidence archive and formal closure | Pending |
| Remote CI / publication | Not performed |
| Production runtime deployment | Not tested |

The initial technical objective has been reached: the local branch contains a validated ESLint 10 migration without weakening the observed rule severities, changing application sources, or altering the production dependency graph.

A remaining operational consideration is the use of Node.js 24 for this resolved development dependency graph. The native Node.js 20 environment is not validated for the migrated toolchain and should not be treated as compatible merely because the ESLint package's own engine range includes Node.js 20. Future TypeScript 7 assessment (PH7), CI/dependency harmonization (PH8), and historical issue work remain separate decisions.

The migration is accepted within its defined scope. Publication and remote verification remain deferred.
