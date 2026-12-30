# PH3-09 — ESLint recommended rules activation and validation report

**Project:** Climat Guardian  
**Repository:** `museebolo/climat_guardian`  
**Component:** `nextjs-interface`  
**Branch:** `refactor/eslint-recommended-rules`  
**Reference commit:** `c9a813ff1fc15acac4821a27a96c76ccb5196c4d`  
**Validation period:** 28–29 December 2026  
**Report date:** 29 December 2026  
**Revision:** 1.0-public — public repository edition, derived from the G06-C report  
**Status:** Technical validation completed within the tested scope; final acceptance, evidence packaging and CI pending  
**Distribution:** Public repository edition — candidate for review. The complete internal report and supporting evidence are retained separately. Sensitive source-review hypotheses and unnecessary security-related detail are intentionally omitted; validation results and acceptance status are unchanged.

## 1. Executive Summary

PH3-09 strengthens the Next.js interface's static analysis using the dependencies and explicit ESLint flat configuration established during PH3-08. It introduces the Next.js Core Web Vitals rules, the non-type-checked TypeScript strict preset and the React Hooks `void-use-memo` rule, while preserving project-specific unused-variable conventions.

The selected configuration (G09) initially reported **22 errors and 5 warnings across 18 of 61 linted files**. The remediation removed all 27 diagnostics without disabling the affected rules or modifying the package manifests, dependency lockfile or TypeScript configuration. An additional 15 obsolete React default imports identified during type-aware experiments were removed. The resulting patch comprises 29 tracked files: one configuration file and 28 source files, with 201 insertions and 63 deletions.

| Indicator | Initial / reference | Final observed result |
|---|---:|---:|
| G09 ESLint errors | 22 | 0 |
| G09 ESLint warnings | 5 | 0 |
| Lint scope | 61 files | 61 files |
| Fatals | 0 | 0 |
| Effective G09 configurations preserved after remediation | 61 | 61/61 |
| Clean installation, lint, formatting, build and TypeScript | Reference established | Pass on host and isolated Node.js 24 container |
| npm audit findings | — | 0 in both final checks |
| Type-aware recommended diagnostics (G03) | 105 | 33 |
| Type-aware strict diagnostics (G05) | 202 | 123 |
| Type-aware stylistic diagnostics (G07) | 38 | 17 |
| Manual functional cases | 24 planned | 18 pass, 2 pass with qualification, 4 fail |
| Targeted comparative automated checks | — | 52/52 pass |
| Acceptance criteria | 14 | 10 validated; 4 pending |

The four functional failures were reproduced on the historical source or by a controlled comparative rendering test. Six additional historical usability or behavior observations were reproduced in the historical browser session. No new regression was demonstrated by the executed comparative tests. This is not a statement that the application is defect-free, and the observed failures remain defects.

The evidence supports proceeding to final review of PH3-09, not an unconditional merge or release. The change is still an uncommitted working-tree patch. GitHub CI for this change, final review of scope and rule compliance, and explicit final approval remain outstanding. Production deployment was not tested.

## 2. Scope and Objectives

### 2.1 Objectives

- Activate a stronger, coherent lint policy using the already-installed ESLint plugins.
- Establish a reproducible reference before changes; test candidate configurations independently.
- Resolve the selected diagnostics with targeted, reviewed source changes.
- Preserve the existing application behavior unless an explicitly approved correction requires a behavioral adjustment.
- Preserve the dependency graph, TypeScript configuration, generated files and non-targeted repository content.
- Evaluate the cost and remaining workload of future type-aware linting without activating it.
- Reinstall and validate the application locally and in an isolated Docker environment, then compare observed defects with the historical implementation.
- Record reproducible evidence and defer unrelated defects to separate, reviewed GitHub issues.

### 2.2 Non-goals

PH3-09 is not a general application redesign, a full security audit, a new database migration, a dependency-upgrade campaign, a production deployment or an ESLint 10 migration. It does not introduce type-aware linting or a stylistic preset into the permanent configuration. It does not declare the historical defects fixed, and does not authorize a commit, push, merge or issue publication.

The approved configuration and implementation decisions were recorded under PH3-09-H (H1–H5, including H-D01–H-D26, I01–I07 and AC-01–AC-14). Subsequent targeted decisions cover source correction and functional validation. Their approval is distinct from final approval of the completed change.

### 2.3 Evidence conventions

Experiment IDs G00–G09 refer to the initial lint configuration campaign. IDs J01–J07 refer to implementation and final validation. The G02–G06 identifiers used within J07-03 refer to later functional or evidence work and must not be confused with identically numbered initial lint configurations.

This public edition synthesizes supplied terminal outputs, reviewer-reported browser results and source/experiment archives. It preserves the technical validation, results, known functional limitations and acceptance criteria of the corresponding internal report. References to evidence files identify records retained in the private evidence set, not files distributed with this repository. The G06-A inventory and selected earlier archives were inspected when preparing this report; the complete 446-file evidence set resides on the test host and has not yet been independently inspected or packaged here. Paths in backticks identify records in the **planned** evidence bundle (section 14) unless stated otherwise.

## 3. Reference Baseline

### 3.1 Repository and prior phase

The reference commit is `c9a813ff1fc15acac4821a27a96c76ccb5196c4d` on the working branch `refactor/eslint-recommended-rules`. PH3-08 had already rationalized the ESLint dependency and configuration structure; PH3-09 builds on that reference rather than repeating dependency cleanup.

The preceding rationalization consolidated the TypeScript ESLint dependency versions and removed the legacy ESLint configuration and unused configuration/plugin packages. The previously recorded package count decreased from 520 to 326 and the lockfile package-entry count from 600 to 387; these are PH3-08 results, not reductions attributable to PH3-09.

The PH3-09 baseline reported zero lint errors and warnings under its original rule selection. This established a clean reference but did not imply that the source conformed to the stronger candidate presets.

### 3.2 Toolchain and scope

| Item | Recorded value |
|---|---|
| Host Node.js / npm | 20.19.2 / 9.2.0 |
| ESLint | 9.39.5 |
| Next.js | 16.5.3 |
| React / React DOM | 19.3.1 |
| TypeScript | 6.0.3 |
| TypeScript ESLint | 8.77.0 |
| React Hooks ESLint plugin | 7.1.1 |
| Recharts | 3.11.3 |
| Container Node.js / npm | 24.24.0 / 11.21.3 |

The tracked lint configuration comparison covered 60 JS/TypeScript files: 57 application TypeScript/TSX files and three MJS configuration files (`eslint.config.mjs`, `next.config.mjs`, `postcss.config.mjs`). The runtime lint scope included the generated `next-env.d.ts` for a total of 61. It was not edited manually.

Baseline snapshots included Git commit, tool versions, dependency tree, package manifests, lockfile, `tsconfig.json`, lint scope and per-file effective configuration. Configuration and source integrity were checked with byte comparisons, Git diff checks and SHA-256 manifests at successive gates.

## 4. ESLint Architecture

### 4.1 Initial experiments

All ten configurations analyzed the same 61 files. There were no fatal errors, and the source tree remained unchanged throughout the initial experiment campaign. The table records one observed run per candidate, with peak resident set size (RSS) in MiB.

| ID | Candidate | Affected files | Errors | Warnings | Fixable | Time (s) | Peak RSS (MiB) |
|---|---|---:|---:|---:|---:|---:|---:|
| G00 | Reference configuration | 0 | 0 | 0 | 0 | 1.838 | 283.64 |
| G01 | Next.js Core Web Vitals | 5 | 0 | 5 | 0 | 2.112 | 286.02 |
| G02 | TypeScript recommended | 13 | 22 | 0 | 6 | 2.013 | 288.17 |
| G03 | TypeScript recommendedTypeChecked | 30 | 105 | 0 | 6 | 4.705 | 643.50 |
| G04 | TypeScript strict | 13 | 22 | 0 | 6 | 1.881 | 287.14 |
| G05 | TypeScript strictTypeChecked | 38 | 202 | 0 | 24 | 5.372 | 675.66 |
| G06 | TypeScript stylistic | 8 | 13 | 0 | 10 | 1.801 | 285.38 |
| G07 | TypeScript stylisticTypeChecked | 20 | 38 | 0 | 12 | 3.500 | 562.05 |
| G08 | React Hooks void-use-memo | 0 | 0 | 0 | 0 | 1.780 | 286.25 |
| G09 | Combined G01 + G04 + G08 | 18 | 22 | 5 | 6 | 2.012 | 284.07 |

G02 and G04 yielded the same 22 diagnostics in this codebase. G04 provides the stricter non-type-checked policy without increasing the observed remediation burden. G08 adds preventive coverage without reporting an existing violation. G09 produced exactly the multiset union of the individual G01, G04 and G08 diagnostics: 27 expected, 27 actual, zero missing and zero unexpected.

G09 changed 58 effective configurations relative to G00. The three MJS configurations remained unchanged. Its measured resource use was close to G00: roughly 1.09 times elapsed time and 1.002 times peak RSS in these particular runs. Type-aware candidates consumed materially more memory and time; section 7 presents the follow-up evaluation.

### 4.2 Activated architecture

The flat `eslint.config.mjs` now retains the core JavaScript recommended configuration and explicit plugin registration, with the following additions:

1. Apply `nextPlugin.configs["core-web-vitals"].rules` in the existing JS/TS rule block. Next.js rule severities remain those supplied by the preset.
2. Retain the existing React Hooks recommended rules and explicitly enable `react-hooks/void-use-memo` as an error.
3. Apply `tseslint.configs.strict` to TypeScript files, respecting the preset's own file patterns and assigning the intended TS scope to entries without one.
4. Restore the project-specific `@typescript-eslint/no-unused-vars` options for TypeScript files: arguments and variables beginning with an underscore are ignored.

The strict preset uses the syntax-aware TypeScript parser without adding a TypeScript project or `projectService` for typed linting. Existing ignore patterns, environment globals and React settings remain in place. MJS files retain the reference effective configuration. The lint acceptance command uses a zero-warning threshold.

The Next.js Core Web Vitals preset contained 22 rules (8 errors, 14 warnings in the installed version). No blanket change of warnings to errors was made. The new rule that reported warnings was `@next/next/no-location-assign-relative-destination`.

### 4.3 Activation verification

Activation was carried out in stages I01–I07, saving effective configurations and diagnostics. The real configuration matched G09 across the full 61-file scope and reproduced its 22 errors and five warnings. There were 57 expected tracked TypeScript configuration changes and one generated declaration-file change; the three MJS configurations were unchanged.

An accidental execution of JavaScript text in the shell created three untracked PostScript files through the shell's `import` command. They were identified, moved outside the repository into a restricted quarantine and excluded from the evidence bundle. Subsequent checks confirmed only the intended configuration file was modified at that stage. Another validation interruption was due to resolving checksum paths from the wrong directory; re-running from the validated snapshot directory succeeded. These were procedure incidents, not source failures.

The validated activation snapshot contains 13 checksummed reference files; the final effective configuration is identical to this snapshot for all 61 files.

**Evidence:** `activation/reference/G09/summary.json`, `activation/reference/G09/lint-results.json`, `activation/reference/G09/config-differences.json`, `activation/reference.sha256`, `activation/validated/effective-config.json`, `activation/validated.sha256`.

## 5. Source Code Corrections

The initial G09 findings were distributed across five rules. Each correction family was validated separately against the preceding diagnostic multiset, formatting, build, TypeScript and Git integrity. The 15 obsolete imports were an additional, approved cleanup identified by the type-aware configuration.

| Stage | Change | Diagnostics removed | Remaining errors / warnings |
|---|---|---:|---:|
| Activation | G09 enabled | — | 22 / 5 |
| J01 | Use const where reassignment is absent | 6 | 16 / 5 |
| J02 | Replace two empty interfaces with equivalent attribute type aliases | 2 | 14 / 5 |
| J03 | Remove 15 unused default React imports identified in type-aware tests | 15 outside G09 | 14 / 5 |
| J04 | Express the dark-mode side effect as an if/else statement | 1 | 13 / 5 |
| J05-A | Specify cookie name/value types | 2 | 11 / 5 |
| J05-B | Type caught errors and user update payload | 4 | 7 / 5 |
| J05-C | Type route parameters and selection values | 3 | 4 / 5 |
| J05-D | Type sensor and circular chart data; explicitly render missing/non-finite values | 3 | 1 / 5 |
| J05-E / R1 | Type chart aggregation maps and combined chart return type | 1 | 0 / 5 |
| J06-04 | Use Next.js router navigation from the not-found view | 1 | 0 / 4 |
| J06-05 | Preserve full-page reload for deletion and renaming using absolute same-origin URLs | 2 | 0 / 2 |
| J06-06 | Preserve authentication reloads using absolute same-origin URLs | 2 | 0 / 0 |

### 5.1 Correction details and review considerations

- **J01 — `prefer-const`:** six declarations in ChartElement, DataGraph and the two PieChart components were converted from `let` to `const`. No computation changed.
- **J02 — `no-empty-object-type`:** InputProps and TextareaProps became aliases for the corresponding React HTML attribute types. This retains their structural shape, but an alias cannot be declaration-merged like an interface. Review found no need for interface augmentation within the source under test. Prettier normalized the TextareaProps declaration in R2.
- **J03 — unused React imports:** six unused default-only React imports were removed and nine imports were simplified to retain the named imports. The G09 diagnostic set was unchanged; the later typed campaigns confirmed the 15 previous unused-import findings were gone. Prettier normalized the three SVG components in R2.
- **J04 — `no-unused-expressions`:** the dark-mode class toggling expression became explicit if/else logic; the two class operations are unchanged.
- **J05 — `no-explicit-any`:** 13 occurrences were removed. Cookie types reflect the values used. Caught errors are `unknown` and narrowed before reading the message, with a string fallback. User updates use `Partial<user>`. The client-side ESP page now uses `useParams<{ espId: string }>()` and selection handlers are typed as strings. DataCircle receives the existing ESP type. Temperature and humidity charts accept `number | null | undefined`; missing or non-finite data receives an explicit neutral SVG with the label “Aucune donnée”, instead of being passed to the numeric color/plot logic. Finite values retain their existing chart computation. DataGraph distinguishes all-sensor and comparison chart data using typed maps. A union-element array annotation on the `useMemo` return corrected a TypeScript inference mismatch reported by the first J05-E production build; the subsequent build and TypeScript check passed.
- **J06 — Next.js navigation warnings:** the not-found return action now uses `router.push("/dashboard")`. For deletion, renaming, logout and HTTP 401 handling, full-page reload semantics were considered intentional and retained by using `window.location.assign(new URL(..., window.location.origin).href)`. Logout clears local storage before initiating navigation. These changes preserve the destination and the intended type of navigation in tested cases, not necessarily all browser-history/caching edge cases. The navigation rule remained enabled.

J06-03 experimentally evaluated nine small navigation expressions against the installed rule: eight matched the expected diagnostic count; a relative `location.replace` expression did not produce the anticipated warning. That behavior was documented and not used as a means of suppressing diagnostics.

Source behavior changes were limited to approved corrections, including the explicit no-data chart state and the navigation distinction. Historical gauge rendering, chart aggregation assumptions, API error handling and UX defects were deliberately not expanded into unrelated repairs (section 12).

### 5.2 Final change control

The final patch reported 29 changed files, 201 insertions and 63 deletions. The configuration accounts for 21 insertions; 28 source files account for the remainder. There were no staged or untracked files. The original reference HEAD, dependency manifests and TypeScript configuration remained unchanged. The final patch was preserved and compared at later validation gates.

**Evidence:** `activation/J01/` through `activation/J06-07-R1/` (including the revised stage reports); `activation/J06-07-R1/final.patch`; `activation/J06-07-R1/change-stat.txt`; `activation/J07-01/after.patch`.

## 6. Static Validation

A complete clean-install validation was executed in J07-01 on the host and repeated for the isolated Node.js 24 environment in D04-B and D04-C.

| Check | Host, Node 20.19.2 / npm 9.2.0 | Isolated container, Node 24.24.0 / npm 11.21.3 |
|---|---|---|
| npm ci | Pass | Pass |
| Dependency integrity | Identical reference tree and manifests | Manifest and lockfile checksums unchanged; installation tree valid |
| npm run lint | Pass; 61 files, 0 errors/warnings | Pass |
| npm run format:check | Pass | Pass |
| npm run build | Pass | Pass |
| tsc --noEmit --incremental false | Pass | Pass |
| npm audit | 0 reported vulnerabilities | 0 reported vulnerabilities |

The Node.js 24 Alpine container reported 324 installed packages and 331 audited packages. Counts need not equal those of the host because the runtime/platform and npm versions differ. The manifest and lockfile remained the same.

The build produced the expected Next.js App Router pages, including the dynamic `/dashboard/esp/[espId]` route and proxy middleware. No fatal lint diagnostics were recorded.

The reference checksums were valid, effective configurations matched 61/61, and the original three MJS configurations matched 3/3. The final lint scope and source patch remained unchanged. These checks demonstrate the recorded environment and dependency snapshot, not ongoing vulnerability-free status or successful CI on a remote runner.

**Evidence:** `activation/J07-01/{npm-ci.log,npm-tree.json,lint.log,lint-results.json,format.log,build.log,typescript.log,audit.json,effective-config.json,before.patch,after.patch}`; `test/D04-B/{versions.txt,dependencies.sha256,npm-ci.log,npm-tree.json}`; `test/D04-C/{lint.log,format.log,build.log,typescript.log,audit.log}`.

## 7. Experimental Rule Evaluation

### 7.1 Post-remediation experiments

J07-02 repeated G00, G03, G05 and G07 on the **remediated sources** using two base configurations:

- **Series R:** historical ESLint configuration, with candidate overlays.
- **Series C:** the current validated configuration, with the same candidate overlays.

The initial experiments had run on historical sources. Thus comparisons of initial versus R primarily show the change in diagnoses after source remediation under the historical base; R versus C controls for the choice of base configuration on the same remediated sources. For G03, G05 and G07 the R/C diagnostic multisets (file, rule ID, severity, message) were identical, not merely the counts. Position differences were not the comparison criterion.

| Candidate | Initial errors | R errors | C errors | Reduction | Reduction (%) |
|---|---:|---:|---:|---:|---:|
| G03 recommendedTypeChecked | 105 | 33 | 33 | 72 | 68.6% |
| G05 strictTypeChecked | 202 | 123 | 123 | 79 | 39.1% |
| G07 stylisticTypeChecked | 38 | 17 | 17 | 21 | 55.3% |

All runs had 61 files, zero warnings and no fatal errors. Both G00 controls had zero diagnostics.

| Candidate | R time (s) | R peak RSS (MiB) | C time (s) | C peak RSS (MiB) |
|---|---:|---:|---:|---:|
| G00 | 2.01 | 285.6 | 1.86 | 287.6 |
| G03 | 4.73 | 645.2 | 4.71 | 641.5 |
| G05 | 5.47 | 678.1 | 5.47 | 676.7 |
| G07 | 3.51 | 565.3 | 3.79 | 568.2 |

On remediated sources, Series C typed recommended used approximately 2.53 times the G00 elapsed time and 2.23 times the peak RSS. These are indicative single-run comparisons, not benchmarks with statistical confidence.

All 15 unused React import findings and all 13 explicit-any findings disappeared. The five no-unsafe-* rules collectively decreased from 55 diagnostics to 20. Their residual findings show where implicit unsafe types and library/API boundaries merit subsequent work.

### 7.2 Remaining typed recommended findings (G03)

| Rule (TypeScript ESLint) | Errors |
|---|---:|
| no-unsafe-member-access | 10 |
| no-misused-promises | 8 |
| no-base-to-string | 4 |
| no-unsafe-argument | 4 |
| no-unsafe-assignment | 3 |
| no-unsafe-call | 2 |
| no-unsafe-return | 1 |
| require-await | 1 |
| **Total** | **33** |

### 7.3 Additional typed strict findings (G05 beyond G03)

| Rule (TypeScript ESLint) | Errors |
|---|---:|
| no-deprecated | 27 |
| restrict-template-expressions | 21 |
| no-confusing-void-expression | 17 |
| use-unknown-in-catch-callback-variable | 12 |
| no-unnecessary-condition | 11 |
| no-unnecessary-type-arguments | 1 |
| restrict-plus-operands | 1 |
| **Additional subtotal** | **90** |
| **Total including G03** | **123** |

### 7.4 Remaining typed stylistic findings (G07)

| Rule (TypeScript ESLint) | Errors |
|---|---:|
| prefer-nullish-coalescing | 8 |
| no-empty-function | 2 |
| no-inferrable-types | 2 |
| prefer-string-starts-ends-with | 2 |
| array-type | 1 |
| consistent-type-definitions | 1 |
| prefer-for-of | 1 |
| **Total** | **17** |

### 7.5 Recommendation for subsequent phases

Retain G09 as the current target. Treat recommended type-checked rules, stricter type-checked rules and stylistic changes as separate reviewed work packages, with typed recommended as the next logical robustness step. Do not automatically fix all remaining rules or treat every diagnostic as a proven runtime fault. Keep the initial experiments and post-remediation artifacts as baselines. ESLint 10 migration is separate.

**Evidence:** `activation/J07-02/comparison.json`; `activation/J07-02/experiment-J07.mjs`; `activation/J07-02/R/G{00,03,05,07}/`; `activation/J07-02/C/G{00,03,05,07}/`. Initial G03/G05/G07 summaries and diagnostic records were also supplied separately in the review archive `PH3-09-J07-02-review.tar.gz`.

## 8. Functional Validation

### 8.1 Method

The application was exercised in an isolated Docker Compose project with a seeded PostgreSQL database, synthetic ESP data, independent credentials and local TLS. The test suite combined browser observation, API probes, database queries, comparative component rendering and historical source activation. No production instance or real ESP hardware was used.

The original individual results are retained below. Qualifications clarify where an initially failed or ambiguous test was resolved through evidence or where the user-visible behavior worked with an observation. A historical failure remains a failure of application functionality even when it is not attributable to PH3-09.

### 8.2 Functional matrix (VF01–VF24)

| ID | Scenario | Final result | Evidence / observation |
|---|---|---|---|
| VF01 | Login with valid credentials | PASS | Browser login; PHP login returned HTTP 200 |
| VF02 | Login with invalid credentials | PASS | Browser rejection reported |
| VF03 | Logout | PASS | Browser; full reload retained |
| VF04 | Unauthorized access / HTTP 401 handling | PASS | API probes: anonymous, invalid and malformed token 401; valid token 200. Login redirect/re-authentication observed, but no browser-network 401 was captured. G02-B adds controlled comparison. |
| VF05 | Switch light/dark theme | PASS | Theme switches; header stays white (OBS-F02-01) |
| VF06 | Persist theme preference | PASS | Preference persists; hydration mismatch later observed (OBS-F03-01) |
| VF07 | Dashboard sensor listing | PASS | Six test sensor records accessible |
| VF08 | Display an existing sensor's detail view | PASS | Direct detail URL; existing sensor displayed |
| VF09 | Navigate using sensor links | FAIL | No usable links; reproduced historically (OBS-F03-02) |
| VF10 | Access a nonexistent sensor | FAIL | Empty-data presentation instead of not-found outcome; reproduced historically (OBS-F03-03) |
| VF11 | Rename sensor | PASS | TEST-01 became TOTO-01; database confirmed |
| VF12 | Delete sensor and its measurements | PASS | TEST-DELETE and its 24 measurements removed; database confirmed |
| VF13 | Select a date range | PASS WITH OBSERVATION | Initially FAIL for difficult start-date selection; clarified as usability problem; reproduced historically (OBS-F04-01) |
| VF14 | Display all-sensor temporal charts | PASS | Browser display; no exhaustive alignment/value assertion |
| VF15 | Compare sensors in temporal charts | PASS | Browser display |
| VF16 | Display normal circular temperature/humidity charts | PASS | Finite positive values render |
| VF17 | Display absent measurements | PASS | Empty sensor and NULL measurement fixture; explicit no-data state |
| VF18 | Display zero / negative measurements in circular chart | FAIL | TEST-03 temperature gauge empty; temporal chart and humidity normal; comparative rendering confirms historical behavior (OBS-F04-02) |
| VF19 | Create user | PASS | Temporary test user created |
| VF20 | Edit user/password | FAIL | PATCH incorrect relative API route returned 404; historical reproduction (OBS-F05-01) |
| VF21 | Delete user | PASS | Temporary user removed; database confirmed |
| VF22 | Reject duplicate user | PASS | Error handling reported |
| VF23 | Visualize sensor positions on plan | PASS | Initially FAIL with fixture coordinates outside the expected range; all six sensors visible after correcting fixture |
| VF24 | Consult/hide ESP token | PASS WITH OBSERVATION | Display accessible after identifying action; automatic clipboard write showed NotAllowedError (OBS-F06-02 / 05) |

**Result:** 18 PASS, 2 PASS WITH OBSERVATION, 4 FAIL; all 24 scenarios received a disposition. VF04 is counted as PASS on combined evidence, not a direct browser-observed HTTP 401. VF05 and VF06 are counted as the tested operations succeeding; the separate visual/hydration observations remain in the defect register.

### 8.3 Database evidence

The initial controlled fixture contained six sensors and 2,188 measurements:

| Sensor | Measurements | Profile |
|---|---:|---|
| TEST-01 | 720 | Temperature 18–24; humidity 40–60 |
| TEST-02 | 720 | Temperature 22–30; humidity 50–80 |
| TEST-03 | 720 | Temperature −10–10; humidity 30–70 |
| TEST-04 | 0 | No measurements |
| TEST-05 | 4 | Includes latest NULL/NULL values |
| TEST-DELETE | 24 | Dedicated deletion case |

The UTC anchor was 2026-12-29 01:00:00. SQL persistence and API checks confirmed 6 sensors, 2,188 measurements and transmission of JSON NULL values. Sensor addresses were reserved documentation addresses, not live devices.

The later database check confirmed five remaining sensors, 2,164 measurements, one remaining user and no temporary users. Deleted sensor ID 6 and its associated measurements both returned count zero. Sensor positions were within the intended plan coordinate range after correcting the fixture, and the renamed sensor persisted.

**Evidence:** `test/E03/seed.sql`, `test/E03/insertion.log`, `test/E04/sql-check.txt`, `test/E04/esp.json`, `test/E04/null-values.json`, `test/G04/final-database-check.txt`. Browser results and authentication-probe status codes are recorded in the validation dialogue; the corresponding raw request/response files were not selected for the portable bundle.

## 9. Automated Regression Tests

Targeted experiments complemented the manual functional validation. The scripts are standalone validation tools stored outside the application repository; they did not introduce a permanent test framework or dependencies. No full application coverage percentage was measured.

### 9.1 Authentication navigation equivalence (J07-03-G02-B)

The historical and current versions of the actual `fetchWithAuth` source in `src/lib/data.ts` were transpiled and run in a controlled JavaScript VM context. A synthetic token, mocked fetch and location objects, and recorded navigation and error behavior were used.

| Scenario | Historical | PH3-09 | Compared outcome |
|---|---|---|---|
| B01 — HTTP 200 | PASS | PASS | JSON response, authorization header, no redirect |
| B02 — HTTP 401 | PASS | PASS | Authentication rejection, full-page navigation to the same /login destination, error propagation |
| B03 — HTTP 403 | PASS | PASS | Error propagation, no 401 redirect |
| B04 — HTTP 500 | PASS | PASS | Error propagation, no 401 redirect |
| B05 — network error | PASS | PASS | Error propagation, no 401 redirect |
| **Total** | **5/5** | **5/5** | **10/10; equivalence passed** |

The test establishes the compared behavior under the simulated responses. It complements the real API authentication probes (anonymous/invalid/malformed 401, valid 200) and observed browser return to login. It does not establish that a live browser HTTP 401 was captured, nor that all token expiry/interceptor/cache behavior was exercised.

**Evidence:** `activation/G02-B/{historical.ts,current.ts,test.cjs,results.json,test.log}`.

### 9.2 Circular chart component behavior (J07-03-G03-A)

The historical and current components were transpiled and executed against controlled JSX/context/color-function substitutes. Eight input cases were tested for each of the two chart components in both light and dark themes:

- Finite values: 23.45, 0 and −10.
- Missing values: null and undefined.
- Invalid numeric values: NaN, positive Infinity and negative Infinity.

All **32/32** comparative scenarios passed: 12 finite-value comparisons and 20 explicit missing/non-finite fallback cases. The latter confirm the intentional new neutral presentation, including avoidance of color calculation with invalid inputs. Zero and negative finite values remain numeric data, not missing data. This comparison is not a test of the actual Recharts rendering, and does not exercise the complete DataCircle/data-fetching pipeline.

**Evidence:** `activation/G03/{test.cjs,test.log}`, `activation/G03/current/`, `activation/G03/historical/`.

### 9.3 Circular chart rendering with real React and Recharts (J07-03-G03-B)

React DOM, Recharts and the already-installed jsdom package were used to render the actual historical and current chart components under the same controlled environment. The setup required a jsdom navigator global on Node.js 20; a corrected environment smoke test validated SVG and sector rendering before the comparison. Animations were disabled for determinism and color helpers were controlled. Both themes were exercised.

| Component / value | Historical sectors | PH3-09 sectors | Result |
|---|---:|---:|---|
| Temperature 23.45 °C | 1 | 1 | Both labels 23.45°C (light/dark) |
| Temperature 0 °C | 0 | 0 | Both lack sector and label (light/dark) |
| Temperature −10 °C | 0 | 0 | Both lack sector and label (light/dark) |
| Humidity 55% | 1 | 1 | Both labels 55.00% (light/dark) |
| Humidity 0% | 0 | 0 | Both lack sector and label (light/dark) |

**Result: 10/10 comparative rendering scenarios passed.** The passes refer to equivalence, not correctness of the gauges: the zero/negative rendering failure is confirmed as historical defect behavior. VF18 remains FAIL. The tests do not simulate a full browser layout, device rendering or animation lifecycle.

**Evidence:** `activation/G03/{render-test.cjs,render-test.log,render-results.json}`.

### 9.4 Combined interpretation

The three experiments contribute 10, 32 and 10 scenario results respectively, totaling 52/52 reported targeted comparative checks. The counts use the scripts' own scenario definitions; they are not 52 independent end-to-end application tests and cannot be added to the VF pass count. They demonstrate preservation of selected behavior and the deliberately improved missing/non-finite state. They also make a historical defect measurable for later repair.

## 10. Historical Defect Reproduction

### 10.1 Controlled historical activation (J07-03-G04)

The purpose was to distinguish existing defects from defects introduced by PH3-09. The historical source was taken directly from the recorded Git reference, while the PH3-09 source was backed up and later restored in the **isolated test copy**.

1. Verify the original repository patch, the dependency manifests and the test workspace source.
2. Save the 58 PH3-09 source files and extract the 58 historical source files using `git archive HEAD`.
3. Generate and verify a SHA-256 manifest for each tree. Confirm 28 source files differ, in agreement with the final source patch.
4. Stop only the test interface service, preserve its active sources and move existing build caches outside the active application directory.
5. Activate the historical source under the same isolated service, dependencies and database; verify the login page and active source checksums.
6. Repeat selected browser scenarios and observations.
7. Stop the historical interface, preserve its source/caches and restore the exact PH3-09 source; verify manifests, source equality, login page, original repository patch and database state.

This comparison reused the same runtime and test data, including the prior intentional sensor rename and deletion. It changed the source version, not the entire historical infrastructure or dependency environment. The final checks confirmed the original repository was never switched and the PH3-09 test interface was restored.

### 10.2 Reproduction results

| Item | Historical result | Attribution |
|---|---|---|
| VF09 — missing sensor links | Reproduced in browser | Historical defect confirmed |
| VF10 — nonexistent ESP not identified | Reproduced in browser | Historical defect confirmed |
| VF18 — zero/negative temperature gauge | Equivalent failure in real-library jsdom test | Historical defect confirmed in comparative rendering |
| VF20 — user edit fails | Reproduced in browser | Historical defect confirmed; current PATCH 404 separately recorded |
| OBS-F02-01 — white header in dark theme | Reproduced in browser | Historical observation confirmed |
| OBS-F03-01 — hydration error | Not tested in historical browser | Current observation; provider source unchanged; historical runtime attribution unconfirmed |
| OBS-F04-01 — difficult start-date selection | Reproduced in browser | Historical usability issue confirmed |
| OBS-F05-02 — ambiguous user edit action | Reproduced in browser | Historical usability issue confirmed |
| OBS-F05-03 — missing password confirmation | Reproduced in browser | Historical usability issue confirmed |
| OBS-F06-02 — token action discoverability | Reproduced in browser | Historical usability issue confirmed |
| OBS-F06-05 — clipboard write failure | Reproduced in browser | Historical observation confirmed |

Ten historical defects/observations were thus confirmed: the four failed VF cases and six additional observations. The hydration mismatch was not historically reproduced and is not included in that number.

The historical temporary user was successfully deleted. The final read-only database check returned 5 sensors, 2,164 measurements, 1 user and no temporary users. The restored PH3-09 interface and original source patch were verified.

**Evidence:** `test/G04/{historical.sha256,current.sha256,git-commit.txt,source-differences.txt,activated-historical.log,post-start-verification.log,restored-ph3-verification.log,restored-ph3-post-start.log,final-database-check.txt}`, the two archived source snapshots under `test/G04/{historical,current}/src/`, and the reported historical browser results.

## 11. Test Environment Integrity

### 11.1 Isolation and reproducibility

The test was conducted on the user's host using an isolated project named `climat-guardian-ph3-test`, not the original development or production Compose project. The test copy was prepared from tracked files of the working tree, preserving the PH3-09 patch without copying certificate/private-key files or other excluded credentials. The reported copy had 144 tracked files and two exclusions.

| Component | Recorded test environment |
|---|---|
| Docker Engine | 29.10.2 |
| Docker Compose | 5.8.1 |
| Interface | Node.js 24 container, npm run dev for live testing |
| Database | PostgreSQL 16.3 Alpine |
| Database migration | Sqitch 1.4.1.1 |
| REST API | PostgREST 12.0.3 |
| PHP | Dedicated test build from project development Dockerfile |
| Reverse proxy | Nginx 1.26 Alpine OTel |
| ESPHome | 2024.4 |
| Adminer | latest (as resolved for the test) |
| Published ports | 127.0.0.1:18080 (HTTP), 127.0.0.1:18443 (HTTPS) |
| Database volume | climat-guardian-ph3-test_db-data |

The test used independently generated JWT/database secrets and a separate local TLS certificate, with secret files kept at permission mode 600. Compose configuration checks verified project name, expected eight services, isolated mounts/network/database volume, loopback port mappings, absence of privileged/device mappings and resource collisions. The test Compose files and runtime override were created outside the original repository. Image builds were completed in D04-A; the isolated Node environment was then installed and validated with the original package manifest and lockfile (D04-B/C).

A first Sqitch migration attempt failed because the copied migration directories were restricted by the test workspace's umask, not because a migration file was absent from the source. The unintended permissions were diagnosed with the actual Sqitch user and fixed only in the test copy. Read access succeeded, the retry exited 0 and the API schema was present. The Next.js runtime UID/GID was matched to the host user in a controlled override; only approved test runtime settings changed.

### 11.2 Backend and end-to-end startup

On successful startup, PostgreSQL and ESPHome were healthy, the one-shot migration had exited successfully, and PostgREST, PHP, Adminer, interface and web were running. HTTP redirected to the intended alternate HTTPS port; TLS verification and HTTP 200 for the login page passed. PHP authentication returned a token and authenticated PostgREST access succeeded. The synthetic fixture and browser test were then performed.

The original repository remained on the recorded reference HEAD with the identical working-tree patch. No application configuration, dependency files, database migrations, Compose files or certificates in the original repository were modified by test setup. No real hardware was connected.

### 11.3 Boundaries

The isolated Compose configuration is a test derivative of the development architecture with deliberate security and port adjustments. It is not an exact execution of the repository's production Compose definition. Local Docker image builds and `next build` passed; the deployed production container stack, HTTPS deployment domain, real devices and operational data were not exercised.

At the final recorded checkpoint the PH3-09 service was running in the test project. Test resources and raw local logs had not yet been cleaned up; decommissioning is a separate approved step.

**Evidence:** `test/D04-B/`, `test/D04-C/`, `test/E03/`, `test/E04/`, `test/G04/`. Startup/isolation checks and the original environment details are retained in the operator's local reports and reported terminal outputs; raw Compose effective configurations and authentication responses are deliberately outside the portable evidence selection.

## 12. Known Issues and Observations

The following register separates observed failures, historical reproduction, test-fixture corrections and source-review hypotheses. These items are candidates for a later issue triage, not an authorization to fix or publish them. Severity and issue grouping require review. In particular, security-sensitive hypotheses should be investigated and routed through an appropriate private reporting process before any public GitHub issue is opened.

### 12.1 Functional defects and usability observations

| Reference | Observation | Evidence / confidence | Suggested follow-up |
|---|---|---|---|
| OBS-F02-01 | Header remains white in dark mode | Browser reproduction on both versions | Review theme-dependent header background and CSS variable application |
| OBS-F03-01 | React hydration mismatch (Moon/Sun icon) when theme state differs between server and client | Observed on PH3-09; provider initializes from cookie; provider source unchanged; not tested on historical browser | Make initial server/client theme representation consistent and add a hydration regression test |
| OBS-F03-02 / VF09 | Existing ESP detail links not available | Historical reproduction; ESP link component copies the initially empty asynchronously populated list into local state | Unify list state and ensure stable navigable links after fetch and mutations |
| OBS-F03-03 / VF10 | Nonexistent ESP ID shown as a sensor with no data | Historical reproduction; lookup status conflates absent IP with other states | Represent loading, found, not found and error explicitly |
| OBS-F03-04 | Potential stale values when the ESP changes or no latest measurement is returned | Source-review observation; not independently reproduced | Reset/associate measurement state with sensor identity and distinguish missing/error |
| OBS-F04-01 / VF13 | Start of the date range difficult to select | Historical usability reproduction | Improve date-range editing workflow and validation |
| OBS-F04-02 / VF18 | Circular gauges fail to display zero and negative temperature, and zero humidity | Browser failure for negative temperature; historical/current real-library rendering equivalence for tested zero/negative cases | Separate gauge geometry from signed measurement and center label; add finite and missing value regression cases |
| J05-E review | Potential misassociation of all-sensor chart series if sensor records are missing or arrive in a different order | Source-review hypothesis; all-sensor visual check passed; not reproduced | Associate values with stable sensor IDs rather than array position |
| OBS-F05-01 / VF20 | User edit request uses incorrect relative route and fails with HTTP 404 | Current PATCH to /users returned 404; historical source has same route; historic browser failure reproduced | Review API endpoint and update semantics; test editing on a disposable user |
| OBS-F05-02 | Username and password change actions are unclear | Historical usability reproduction | Clarify independent operations, field labels and error feedback |
| OBS-F05-03 | Missing password confirmation | Historical usability reproduction; assess both creation and update forms during repair | Require confirmation where appropriate and validate consistently |
| OBS-F06-01 / VF23 | Only one plan marker initially visible | Closed as a fixture issue: coordinates corrected and six markers visible | Keep fixture coordinates within the plan's expected range |
| OBS-F06-02 | ESP token action difficult to discover | Historical usability reproduction | Provide accessible, clearly labelled token management action |
| OBS-F06-03 | Potential conflation of absent plan data and numeric zero | Source-review observation; not reproduced | Preserve and display missing-data state |
| OBS-F06-04 | Potential missing limits on dragged sensor positions | Source-review observation; not reproduced | Verify bounds and persistence behavior; constrain as needed |
| OBS-F06-05 / VF24 | Clipboard NotAllowedError during token display; UI can claim copy success without confirmation | Historical reproduction; token display worked; exact clipboard failure cause not established | Make copying a deliberate user action; handle clipboard success/failure accurately |

### 12.2 Navigation and error-handling review

The following J06 observations were noted and deferred because the approved objective was the navigation-rule correction rather than reworking mutation/authentication lifecycles. Normal tested operations passed. These are review findings, not new proven failures.

| Reference | Observation |
|---|---|
| OBS-J06-01 | Review the sequence of response validation and redirect after ESP deletion. |
| OBS-J06-02 | Review the sequence of response validation and redirect after renaming. |
| OBS-J06-03 | Logout clears all local storage; review whether application-specific keys should instead be cleared. |
| OBS-J06-04 | Review authentication state lifecycle separately from the validated navigation behavior. |
| OBS-J06-05 | Data freshness after mutations depends on reload rather than explicit invalidation; review as a broader lifecycle concern. |

### 12.3 Deployment and infrastructure review

These observations concern the historical repository configuration and are not validated production failures. Resolve their impact in a separate infrastructure review; the isolated test deliberately avoided modifying production configuration.

| Reference | Observation |
|---|---|
| OBS-DOCKER-01 | Production PostgREST environment variable names appear inconsistent with the development configuration; verify accepted keys and runtime behavior. |
| OBS-DOCKER-02 | Development and production image tagging may collide; review tag and build separation. |
| OBS-DOCKER-03 | Development Node service startup may depend on dependencies installed outside the container build; review reproducibility. |
| OBS-DOCKER-04 | PHP bind mounts may hide dependencies installed in the image; verify the effective filesystem. |
| OBS-DOCKER-06 | HTTP redirect logic does not intrinsically preserve an alternate HTTPS port; the isolated test used an explicit test-only port adjustment. |

Additional deployment-hardening observations are reserved for separate private maintainer review. They are not conclusions about production exposure.

### 12.4 Separate private technical review

Additional source and infrastructure review topics are retained in the internal report for confidential maintainer assessment. They are outside the scope of this public lint-validation record. Their omission is intentional: no security vulnerability, exploitability or production exposure has been established by the PH3-09 tests.

No sensitive findings, credentials, private reports or detailed reproduction information for potential security issues are published with this edition. Any appropriate security follow-up will be handled through a separate private review.

### 12.5 Deferred action policy

The user approved keeping historical issues and broader design changes separate from this lint-hardening patch. The later J07-04 review should consolidate the register, remove duplicates, validate attribution and impact, prioritize, and draft English issue descriptions with precise reproduction steps and expected versus actual behavior. Publish only after approval; security topics require separate consideration.

## 13. Acceptance Criteria

The following table records the working interpretation of the approved AC-01–AC-14 gates and their status at G06-C. PASS denotes a completed technical gate, not final approval of PH3-09 as a whole.

| ID | Acceptance criterion | Status | Main supporting evidence |
|---|---|---|---|
| AC-01 | Clean dependency installation succeeds | PASS | J07-01, D04-B |
| AC-02 | ESLint exits successfully with zero errors and warnings | PASS | J06-07-R1, J07-01, D04-C |
| AC-03 | Prettier formatting check succeeds | PASS | J07-01, D04-C |
| AC-04 | Next.js production build succeeds | PASS | J07-01, D04-C |
| AC-05 | TypeScript no-emit validation succeeds | PASS | J07-01, D04-C |
| AC-06 | npm audit reports no vulnerabilities | PASS | J07-01, D04-C |
| AC-07 | Dependency files and reference dependency integrity preserved | PASS | J07-01; D04-B/C checksums |
| AC-08 | Approved effective configuration and original MJS file configurations preserved | PASS | J06-07-R1, J07-01 (61/61, 3/3) |
| AC-09 | No unjustified functional/source changes | PENDING FINAL REVIEW | Final patch and approved correction rationale available |
| AC-10 | No unjustified rule bypass or suppression | PENDING FINAL REVIEW | G09 effective configuration and J06 navigation rationale available |
| AC-11 | Functional non-regression within the tested scope | PASS WITH APPROVED LIMITATIONS | F01–F06, G02-B, G03, G04, G05 decision; historical failures explicitly retained |
| AC-12 | Repeat deferred type-aware experiments | PASS | J07-02 |
| AC-13 | GitHub CI passes on intended Node.js 24 workflow | PENDING | Local isolated Node.js 24 validation passed; PH3-09 CI not yet run |
| AC-14 | Final review and explicit acceptance | PENDING | This G06-C report is for review; subsequent gates remain |

**Gate count:** 10 of 14 criteria validated, including AC-11 with approved limitations; 4 pending. AC-09/10 need final patch review rather than additional broad application refactoring. AC-13 requires remote CI evidence for the actual PH3-09 change. AC-14 cannot be inferred from prior intermediate approvals.

A stricter interpretation requiring every VF operation to pass unconditionally would not be satisfied: 4 historical failures and qualified observations remain. The accepted AC-11 interpretation is targeted non-regression with documented pre-existing defects, not full application conformity.

## 14. Evidence and Confidentiality

### 14.1 Evidence selection (J07-03-G06-A/B)

The G06-A inventory captured file names and byte sizes for the activation area and test reports, excluding quarantined files, dependency directories and historical build caches.

| Evidence group | Inventory files | Selected | Excluded after inventory |
|---|---:|---:|---:|
| Activation | 302 | 302 | 0 |
| Test reports | 244 | 144 | 100 |
| **Total** | **546** | **446** | **100** |

The selected file contents total 33,143,423 bytes (approximately 31.61 MiB before compression), excluding the report, inventories, checksum manifests and other packaging metadata. The separately supplied G06-A inventory archive has SHA-256:

```text
fc81053dbc8c9f797a7a420d313932da191ff5583c8066dbcf53a8640d8f8433
```

The count and selected volume were checked against the supplied inventory. Selection lists and their checksums were retained locally. The excluded material includes raw effective Compose configurations, authentication response records, unselected Docker/startup logs, database inspection outputs retained locally, rendered login pages and duplicate active historical source copies. Secret-bearing environment files, private keys, test certificate material, dependencies, caches and quarantined PostScript files are not part of the planned evidence set.

The test report selection deliberately includes D04-B/C, E03/E04 and the historical/current G04 source snapshots, manifests and verification reports rather than every raw operational log.

### 14.2 Confidentiality review

The 446 selected files were subjected to name-based screening, a content scan and exact-value checks against generated test credentials. All files were readable; 36 heuristic findings were reviewed and classified as benign, and the exact-value checks found no matches. These controls do not establish that the full evidence set is safe for public distribution. The raw findings and scan records are retained privately.

The portable evidence collection, original internal report and operational logs must remain outside the public repository. A separate review and redaction is required before publishing individual evidence attachments.

### 14.3 Planned evidence bundle layout and index

The 446 selected files are the planned portable evidence collection, not a statement that a final archive already exists. The final bundle should preserve the selected file bytes and the following logical roots:

| Planned path | Purpose |
|---|---|
| `PH3-09-validation-report.md` | Complete internal validation report, approved at G06-C (retained privately) |
| `activation-inventory.tsv`, `test-inventory.tsv` | G06-A file inventory, including sizes |
| `activation-selected.txt`, `test-selected.txt`, `test-excluded.txt` | Explicit selection and exclusions |
| `selection.sha256` | Selection-list integrity |
| Confidentiality scan records | Retained privately |
| `activation/reference/` and `activation/reference.sha256` | Immutable G09/reference snapshot |
| `activation/validated/` and `activation/validated.sha256` | Activated configuration and original diagnostic set |
| `activation/J01/`–`activation/J06-07-R1/` | Incremental source correction evidence and final patch |
| `activation/J07-01/` | Clean-install and final static validations |
| `activation/J07-02/` | Deferred-rule repeat experiments and comparisons |
| `activation/G02-B/` | Authentication VM comparative tests |
| `activation/G03/` | Chart source and rendering tests |
| `test/D04-B/`, `test/D04-C/` | Node.js 24 runtime checks |
| `test/E03/`, `test/E04/` | Seed and SQL/API fixture verification |
| `test/G04/` | Historical source comparison, restoration and final DB check |

The initial G00–G08 experiment outputs are retained in the separate original experiment directory. The portable selection contains the G09 reference and J07-02 comparison, not the complete initial series' raw output. Three initial typed results were additionally supplied as a separate review archive. Retain that archive and the original experimental directory for full traceability. Manual browser observations and certain startup/authentication checks are recorded in the dialogue and summarized here; not every raw artifact is included in the selection.

### 14.4 Remaining packaging checks

G06-D/E should construct the evidence archive from the approved selection, preserve relative paths, record a per-file SHA-256 manifest, and check path safety, file counts, absence of unexpected files and the manifest against a fresh extraction. The report and metadata are additional entries, so archive total entry count will exceed 446. Record the final archive checksum and keep the private originals until the bundle is verified and accepted. These packaging controls have **not** yet been executed at the time of this report.

## 15. Limitations

- The original repository and isolated Docker host were operated by the user. The report relies on the recorded shell results, source review archives and reported browser observations; it does not claim independent execution of all commands or inspection of every local evidence file.
- Initial experiment timing and RSS are single-run measurements under the recorded environment. They are indicative, not statistically robust performance benchmarks.
- Current lint success is scoped to the approved non-type-aware presets. Residual typed findings are explicitly documented; lint and TypeScript checks do not replace runtime tests.
- The four historical VF failures are retained, not waived as successful functionality. The hydration issue is observed in PH3-09 but not reproduced historically. Static provider equivalence alone does not prove historical runtime behavior.
- Browser coverage is selective, not automated for all actions or browsers. Direct API 401 checks and mocked HTTP 401 navigation do not replace a live browser network capture. The historical comparison is constrained to selected cases with the same environment, not a full test of every version.
- The jsdom comparison uses fixed inputs, simulated context/color helpers and disabled animations; it is not a browser pixel/animation test or an exhaustive numerical test of all chart ranges.
- The synthetic data checks demonstrate fixture persistence, selected values and counts; they do not verify every measurement against an independent oracle or all possible ordering, timezone, range and sensor-arrival conditions.
- No real ESP hardware, production Compose deployment, production data, load tests, complete access-control/security assessment or external penetration testing was performed.
- Audit output reflects the installed dependency snapshot and audit database at the time of the check; it is not a future security guarantee.
- The planned evidence bundle has not yet been assembled or extraction-verified. Confidentiality scanning was heuristic and checked the two reference secret values; it does not establish public-share suitability.
- The remote CI status for the actual PH3-09 patch remains unverified, the change is uncommitted, and final approvals are outstanding.

## 16. Conclusion and Remaining Actions

PH3-09 achieved its technical lint-hardening objective within the validated scope: G09 is active, its 27 initial diagnostics have been removed, the extra 15 unused React imports are gone, and the approved effective configuration is preserved across 61 linted files. Clean installation, formatting, lint, production build, TypeScript and npm audit succeeded on the host and isolated Node.js 24 container. No dependency or TypeScript configuration changes were required.

The typed experiments recorded substantial reductions in future remediation workload without imposing type-aware linting on the current project. The controlled functional campaign confirms selected authentication, navigation, data and mutation behavior, and identifies pre-existing application defects. No new regression was demonstrated by the executed comparisons. This conclusion is deliberately limited to the evidence and tests described above.

The recommended sequence is:

1. **G06-C:** The internal report was approved. Review the public edition separately before committing it to the public repository.
2. **G06-D/E:** Assemble and verify the private evidence archive; record selected-file and archive checksums and confirm successful extraction.
3. **G07:** Obtain approval for test-resource cleanup. Preserve verified evidence and remove only the explicitly named isolated project resources as authorized.
4. **J07-04:** Review and consolidate the historical defect register; prepare English GitHub issue drafts and route security-sensitive findings privately. Publish only approved issues.
5. **Final source review:** Close AC-09 and AC-10 by examining the complete patch, ensuring each change is justified and no rule has been improperly suppressed.
6. **Commit/CI:** At the authorized PH3-10 step, stage and verify only the intended tracked changes, prepare the commit, push the feature branch when approved, and require passing remote CI for AC-13. Recheck the exact staged/committed source and CI result.
7. **Final acceptance:** Record the explicit decision for AC-14 before merge/closure. Keep future typed-lint activation, dependency upgrades and broader defect remediation separate.

**Disposition:** PH3-09 is ready for evidence/report review and the remaining acceptance gates, but is not yet closed, merged or released.

---

*End of report — G06-C public repository edition (review candidate).*
