# PH7 — Assessment of TypeScript 7: validation report

**Project:** Climat Guardian  
**Repository:** `museebolo/climat_guardian`  
**Component:** `nextjs-interface`  
**Branch:** `refactor/eslint-recommended-rules`  
**Reference commit:** `cdf1519` (abbreviated)  
**Report date:** 29 December 2026  
**Revision:** 1.0 — repository-ready edition  
**Status:** Technical assessment accepted; TypeScript 7 integration deferred by decision; evidence archiving and documentation commit pending.

## 1. Executive summary

PH7 assesses the feasibility, compatibility and practical benefits of adopting TypeScript 7 in the Climat Guardian Next.js interface. It follows the successful migration to ESLint 10 documented in [PH6](PH6-validation-report.md) and the earlier configuration modernization documented in [PH3-09](PH3-09-validation-report.md).

The direct replacement of TypeScript 6.0.3 with TypeScript 7.1.2 is blocked by the peer constraints of the retained TypeScript ESLint toolchain. An alternative coexistence design resolves and installs successfully using npm's strict peer dependency and engine checks, without a dependency override or a modification of the application or framework.

The coexistence design retains the TypeScript 6.0.3 JavaScript API and compiler for TypeScript ESLint and Next.js, respectively. It makes TypeScript 7.1.2 available as the default standalone `tsc` command.

| Indicator | Reference (R6) | Coexistence, legacy CLI (C6) | Coexistence, native CLI (C7) |
| --- | ---: | ---: | ---: |
| Standalone compiler | 6.0.3 | 6.0.3 | 7.1.2 |
| Project files checked | 62 | 62 | 62 |
| Dependency files checked | 1,138 | 1,138 | 1,138 |
| Compiler standard library files | 89 | 89 | 96 |
| TypeScript diagnostics | 0 | 0 | 0 |
| Median type-check duration | 2.4381 s | 2.3914 s | 0.2700 s |
| Median cgroup memory peak | 460.7 MiB | 469.2 MiB | 178.9 MiB |

The native compiler completes the measured independent type check **9.03 times faster** than the reference and reduces the measured median container cgroup memory peak by **61.17%**. The gain is approximately 2.17 seconds and 282 MiB for this project and test environment. It does not automatically transfer to the Next.js build or ESLint.

All defined compatibility checks for coexistence passed. The candidate preserves the 61-file ESLint scope, all 61 serialized effective lint configurations, Next.js generated route types, production dependency trees and the two compared build route manifests. All four npm audits returned zero reported vulnerabilities at the time of the exercise.

The accepted decision is to **retain TypeScript 6.0.3 in the repository and defer the integration of TypeScript 7**, while preserving the independently validated native toolchain and the reproducible coexistence candidate. The initial modernization objective, ESLint 10, has already been achieved. The only intended repository addition in PH7 is this validation document.

## 2. Scope and objectives

The modernization roadmap comprises PH0 (baseline), PH1 (Radix UI), PH2 (forms and calendar), PH3 (Next.js and tooling), PH4 (ESLint configuration), PH5 (TypeScript ESLint), PH6 (ESLint 10), PH7 (TypeScript 7 assessment) and PH8 (CI and dependency harmonization).

PH7 is an assessment, not an unconditional major-version migration.

### 2.1 Objectives

- Determine whether the current ecosystem accepts a direct TypeScript 7 upgrade.
- Validate the native compiler independently before attempting coexistence.
- Evaluate a strictly installable coexistence design retaining the TypeScript 6 API where necessary.
- Establish which compiler is actually invoked by the standalone commands, TypeScript ESLint and Next.js.
- Compare compiler options, file scope, diagnostics, generated types, lint policy, formatting, builds and production dependencies.
- Quantify the benefit using controlled, repeated measurements.
- Make an explicit integration decision and preserve the evidence.

### 2.2 Non-goals and limitations

PH7 does not upgrade other direct dependencies, alter the lint policy, bypass peer or engine constraints, patch framework internals, disable type checking, modify the production dependency graph or change CI workflows.

No complete browser/functional campaign, live Docker Compose deployment, remote CI run, editor integration test or non-Linux platform validation was performed. The existing functional observations and defects from PH3-09 are neither corrected nor reopened. No GitHub publication, push, pull request or merge was performed.

The controlled tests establish compatibility and observed behavior for the specified versions and environment, not exhaustive equivalence of TypeScript 6 and 7, security guarantees, or compatibility with future releases.

## 3. Reference and controlled environment (PH7-01 to PH7-03)

### 3.1 Repository baseline

The reference commit is `cdf1519`, the local documentation commit closing the ESLint 10 migration report work. Relevant preceding commits are:

| Commit | Description |
| --- | --- |
| `455af79` | Enable recommended robustness rules and resolve violations |
| `250c257` | Reorganize documentation directory |
| `44ef0e6` | Add PH3-09 validation report |
| `ec9f8ce` | Migrate to ESLint 10 |
| `cdf1519` | Add PH6 ESLint 10 migration validation report |

The working tree was clean. The reference manifests matched the accepted frozen PH6 candidate. All 68 tracked files of the interface were extracted into each experimental series and checked against a SHA-256 baseline.

### 3.2 Toolchain

| Component | Reference / retained version |
| --- | --- |
| Next.js | 16.5.3 |
| React / React DOM | 19.3.1 |
| TypeScript | 6.0.3 |
| TypeScript ESLint | 8.77.0 |
| ESLint | 10.17.0 |
| @eslint/js | 10.0.1 |
| Next.js ESLint plugin | 16.5.3 |
| React Hooks ESLint plugin | 7.1.1 |
| @types/node | 26.6.12 |
| @types/react | 19.3.4 |
| @types/react-dom | 19.3.0 |
| Node.js (comparative tests) | 24.24.0 |
| npm (comparative tests) | 11.21.3 |
| Platform | Alpine Linux / x64 |

The same existing Docker image used in PH6 was used throughout PH7:

```
sha256:e5e5b585ad6229f99ce53561121c776d74814b6c461703ea8608af9f5ebde92c
```

The Node.js Dockerfiles and relevant CI setup already use Node.js 24. The native host toolchain was not replaced. Installation and registry/audit operations required network access; the comparative compiler, lint, type generation, build and benchmark checks used network-disabled containers.

### 3.3 Experimental series

| Series | Purpose | Application dependency state |
| --- | --- | --- |
| R | Reference | PH6 manifests and locked TypeScript 6.0.3 |
| N | Independent native compiler evaluation | Same as R; separate toolchain directory with TypeScript 7.1.2 |
| C | Coexistence candidate | Compatibility package plus native compiler aliases |
| D | Direct TypeScript 7 migration attempt | Original tree retained after failed resolution |

Fresh strict installations of R and N matched the accepted PH6 installed dependency tree. The independent native toolchain was resolved and installed separately with exact TypeScript 7.1.2 and a dedicated lockfile. Its Linux/x64 native package and CLI were verified. No application manifest was changed in N.

The maintained constraints include strict peer and Node engine checks, no force or legacy-peer-deps bypass, preservation of the reference sources and isolation between the four series.

## 4. Compatibility assessment and independent compiler validation

### 4.1 Dependency constraints (PH7-01 and PH7-02)

The registry and reference lockfile inventory identified TypeScript 7.1.2 as the selected native compiler version. Eight installed entries in the TypeScript ESLint dependency family declared a TypeScript peer range of `>=4.8.4 <6.1.0`. The installed `ts-api-utils` entry declared a lower bound without the same upper bound.

The registry metadata inspected for TypeScript ESLint 8.79.0 also retained the upper bound below 6.1.0. Updating to that release alone would therefore not remove the observed incompatibility; it was not installed or evaluated further in this phase.

The TypeScript 7 package exposes a native CLI and a different API organization from TypeScript 6. The compatibility package `@typescript/typescript6@6.0.2` exposes `tsc6` and delegates to an aliased TypeScript 6 package, `@typescript/old`. The coexistence experiment tests this package arrangement rather than assuming compatibility from registry metadata.

Inspection of the installed Next.js 16.5.3 implementation showed that its compiler resolution considers the package named `typescript` and its declared compiler executable. Its CLI mode therefore needed to be validated independently from the resolution of `node_modules/.bin/tsc`. No Next.js source was patched.

### 4.2 Independent generation and type checks (PH7-04-A/B)

The R and N applications generated identical Next.js types: five files including `next-env.d.ts` and files under `out/types`.

The independently installed native compiler was then run against N's unchanged application configuration and dependencies. The commands used the same project `tsconfig.json`, disabled emit and incremental caching, and used plain diagnostic output.

| Execution | Effective compiler | Exit status | stdout lines | stderr lines |
| --- | --- | ---: | ---: | ---: |
| R6 | 6.0.3 | 0 | 0 | 0 |
| N6 | 6.0.3 | 0 | 0 | 0 |
| N7 (external toolchain) | 7.1.2 | 0 | 0 | 0 |

### 4.3 Effective options and checked file scope (PH7-04-C/R1)

The effective `compilerOptions` were identical. Both compilers checked the same 62 project files and 1,138 dependency files. The remaining entries were verified to be standard library declaration files from the respective compiler installations.

| File category | T6 | T7 |
| --- | ---: | ---: |
| Project | 62 | 62 |
| Dependencies | 1,138 | 1,138 |
| Standard library declarations | 89 | 96 |
| Other external files | 0 | 0 |
| Total | 1,289 | 1,296 |

Four standard library filenames present in the TypeScript 6 scope were absent in the TypeScript 7 scope:

- `lib.esnext.array.d.ts`
- `lib.esnext.collection.d.ts`
- `lib.esnext.error.d.ts`
- `lib.esnext.typedarrays.d.ts`

Eleven standard library filenames appeared in the TypeScript 7 scope:

- `lib.es2026.array.d.ts`, `lib.es2026.collection.d.ts`, `lib.es2026.d.ts`
- `lib.es2026.error.d.ts`, `lib.es2026.iterator.d.ts`, `lib.es2026.json.d.ts`
- `lib.es2026.math.d.ts`, `lib.es2026.typedarrays.d.ts`
- `lib.esnext.iterator.d.ts`, `lib.esnext.modulesource.d.ts`, `lib.esnext.promise.d.ts`

These filename changes account for the net increase of seven declarations. The experiment compared checked file identities, not the semantic equivalence of all library declarations.

### 4.4 Targeted diagnostic experiments (PH7-04-D)

Eight pairs of synthetic TypeScript examples were evaluated under the reference and independent native compilers. Each pair contained one valid example and one intentionally invalid example.

| Case | Expected diagnostic in invalid example | T6 | T7 |
| --- | --- | --- | --- |
| P01 | TS2322 | PASS | PASS |
| P02 | TS2345 | PASS | PASS |
| P03 | TS2741 | PASS | PASS |
| P04 | TS18048 | PASS | PASS |
| P05 | TS2339 | PASS | PASS |
| P06 | TS2345 | PASS | PASS |
| P07 | TS2339 | PASS | PASS |
| P08 | TS2322 | PASS | PASS |

The valid examples had no diagnostics in either compiler. The invalid examples produced the expected diagnostic codes; both invalid batches exited with status 2, while both valid batches exited with status 0.

**Result: 32/32 scenario assertions passed**, consisting of eight valid and eight invalid checks per compiler. This establishes targeted diagnostic equivalence for the examples, not exhaustive language or type-system equivalence.

## 5. Direct migration versus coexistence (PH7-05)

### 5.1 Direct migration attempt (PH7-05-A/R1)

The initial shell attempt stopped with an unterminated quoted string. The retry used a separate shell script and completed the intended strict resolution test.

In series D, npm was asked to resolve TypeScript 7.1.2 without installing dependencies or running lifecycle scripts. The resolution returned exit status 1 and `ERESOLVE`. The reported conflict was with TypeScript ESLint 8.77.0 and its plugin's peer constraint of `>=4.8.4 <6.1.0`.

Both application manifests remained unchanged, and no dependencies were installed. The negative experiment is considered successful because the expected incompatibility was established and retained as evidence. This is not a failed project migration or a failed technical assessment.

### 5.2 Coexistence resolution (PH7-05-B)

In series C, strict npm resolution succeeded with the following exact development dependency declarations:

```json
{
  "typescript": "npm:@typescript/typescript6@6.0.2",
  "@typescript/native": "npm:typescript@7.1.2"
}
```

The snippet shows only the two relevant declarations, not the complete package manifest. The underlying TypeScript 6 package was locked to 6.0.3 via `@typescript/old`.

| Lockfile delta | Count |
| --- | ---: |
| Added entries | 23 |
| Removed entries | 0 |
| Updated entries | 1 |
| Metadata-only changes | 0 |
| Potential production entries changed | 0 |

The 23 added entries consist of the native compiler alias, the legacy compiler alias and 21 platform-specific native packages. The existing `node_modules/typescript` entry is replaced by the compatibility package. The platform-specific entries in the lockfile do not imply that every platform binary is installed on Linux/x64.

All other direct dependency declarations were retained. Sources and configurations remained unchanged.

### 5.3 Reproducible installation (PH7-05-C)

Series C passed `npm ci` with development dependencies, strict peer dependencies and engine-strict mode, with force and legacy-peer-deps disabled. Complete and production-only dependency enumeration succeeded. The production dependency tree was identical to the accepted PH6 tree, and the candidate manifest hashes were unchanged.

### 5.4 Actual compiler resolution (PH7-05-D)

| Resolution mechanism | R | C |
| --- | --- | --- |
| Package named `typescript` | typescript 6.0.3 | @typescript/typescript6 6.0.2 |
| JavaScript API version | 6.0.3 | 6.0.3 |
| `node_modules/.bin/tsc` | 6.0.3 | 7.1.2 |
| `node_modules/.bin/tsc6` | Absent | 6.0.3 |
| Explicit native compiler | Absent | 7.1.2 |
| Explicit legacy compiler | Absent | 6.0.3 |
| Next.js-resolved compiler executable | `typescript/bin/tsc` | `typescript/bin/tsc6` |
| Next.js-resolved executable version | 6.0.3 | 6.0.3 |

All present CLI executables returned exit status 0 for the version check. The TypeScript 6 API exposed `createProgram` and `createSourceFile` in both series. The version 6.0.2 in the candidate's compatibility package metadata is not the underlying compiler version: the executable and API both reported 6.0.3.

The default standalone CLI in C is native TypeScript 7. The Next.js resolver does not select that CLI in this arrangement.

## 6. Integrated technical validation (PH7-06)

### 6.1 Type generation, lint and formatting (PH7-06-A)

| Control | R | C |
| --- | ---: | ---: |
| TypeScript ESTree API version | 6.0.3 | 6.0.3 |
| Next.js type generation | PASS | PASS |
| npm run lint | PASS | PASS |
| npm run format:check | PASS | PASS |
| Analyzed files | 61 | 61 |
| Errors | 0 | 0 |
| Warnings | 0 | 0 |
| Fatals | 0 | 0 |

Resolution from the TypeScript ESTree package was explicitly checked and returned the retained TypeScript 6.0.3 JavaScript API. The generated type manifests matched each other and the earlier PH7-04-A reference.

A single ESLint API run observed elapsed times of 2.2695 s (R) and 2.1455 s (C), and peak RSS of 486.2 MiB (R) and 446.7 MiB (C). This is not a repeated ESLint performance benchmark, and the differences are not attributed to TypeScript 7.

### 6.2 Effective ESLint configuration (PH7-06-B)

The existing PH6 capture mechanism was reused. For both PH7 series, the API and CLI configuration outputs agreed for the two representative files checked.

| Comparison | Identical configurations | Different configurations | Different rules |
| --- | ---: | ---: | ---: |
| PH6 candidate / R | 61/61 | 0 | 0 |
| R / C | 61/61 | 0 | 0 |
| PH6 candidate / C | 61/61 | 0 | 0 |

The 183 pairwise file configuration comparisons were identical. This is a count of comparisons, not 183 distinct files. The validated ESLint 10 policy and 61-file scope remain unchanged. Serialized configuration equality and successful project linting do not prove exhaustive equivalence of every rule's behavior.

### 6.3 Integrated standalone type checks (PH7-06-C)

Both compiler commands in the installed coexistence candidate were tested against the reference using the original application configuration and the same command options.

| Control | R6 | C6 | C7 |
| --- | ---: | ---: | ---: |
| Compiler version | 6.0.3 | 6.0.3 | 7.1.2 |
| Exit status | 0 | 0 | 0 |
| Diagnostics | 0 | 0 | 0 |
| Project files | 62 | 62 | 62 |
| Dependency files | 1,138 | 1,138 | 1,138 |
| Standard library files | 89 | 89 | 96 |
| Unexpected external files | 0 | 0 | 0 |

The effective compiler options were identical. Normalized file-set identities matched the independent compiler comparison (PH7-04-C): R6 and C6 matched T6, and C7 matched T7. No configuration or source change was required.

### 6.4 Next.js comparative production builds (PH7-06-D)

Fresh tracked-file copies of R and C were built without pre-existing build caches. Already validated dependencies were mounted read-only and network access was disabled. A temporary Node.js preload script observed compiler processes during the build without patching the framework or compiler. The script was not included in application sources or used for performance measurements.

| Control | R | C |
| --- | --- | --- |
| Next.js build | PASS | PASS |
| TypeScript compiler process observed | `typescript/bin/tsc` | `typescript/bin/tsc6` |
| Version established by PH7-05-D | 6.0.3 | 6.0.3 |
| Next.js displayed TypeScript duration | 2.8 s | 2.8 s |
| app-path-routes-manifest.json | 8 entries | Identical |
| app-paths-manifest.json | 8 entries | Identical |
| Tracked file integrity after build | PASS | PASS |

Each series showed two compiler invocations: one to obtain the effective configuration and one for the actual no-emit type check. The latter included the build-specific incremental information path under `out/cache`.

The two route manifests were compared as complete JSON objects, not merely by entry count. The comparison does not imply byte-identical build bundles or exhaustive runtime equivalence; arbitrary build IDs and other nondeterministic artifacts were deliberately excluded.

This experiment establishes that Next.js continues to check types with TypeScript 6, even though the candidate's default standalone CLI is TypeScript 7. The equal single-build displayed durations are not a repeated build benchmark.

### 6.5 Dependency tree and audit (PH7-06-E)

Both full dependency trees matched those captured after their respective installations. Both complete production dependency trees matched the accepted PH6 tree.

| Audit | R | C |
| --- | ---: | ---: |
| All dependencies: total findings | 0 | 0 |
| Production only: total findings | 0 | 0 |
| Audit exit status (both modes) | 0 | 0 |

All severity categories (info, low, moderate, high and critical) were zero in all four audits. No automatic audit fix was run. These results describe registry-reported findings at the time of the checks, not an exhaustive security assessment.

## 7. Repeated performance evaluation (PH7-07-A)

### 7.1 Method

The benchmark compares the standalone, non-incremental, no-emit type-check commands R6, C6 and C7 in the same Node.js 24 image. It checks the resolved executable path against the paths established in PH7-05-D. The application and dependencies are mounted read-only, and the network is disabled. No framework instrumentation is used.

Each invocation uses a fresh container, and elapsed time is measured by a monotonic clock surrounding the synchronous child compiler invocation, including its launcher overhead. Docker startup time is excluded. One initial round (three executions) is treated as warm-up and excluded from the statistics. This is not JIT warm-up within a persistent compiler process.

Six measured rounds use each of the six possible permutations of the three configurations once, balancing execution position. All 21 invocations returned exit status zero with empty compiler stdout and stderr and no execution error.

The memory metric is the peak of the container's private cgroup, obtained from `memory.peak` on cgroup v2 (systemd driver). This includes the launcher, the compiler and other attributed memory, including file cache; it is not the compiler process's maximum RSS or a direct measurement interchangeable with the PH6 RSS results.

### 7.2 Raw measurements

| Run | R6 time (s) | C6 time (s) | C7 time (s) | R6 peak (MiB) | C6 peak (MiB) | C7 peak (MiB) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Warm-up | 2.4312 | 2.4821 | 0.2838 | 466.2 | 559.1 | 189.0 |
| 1 | 2.4036 | 2.2181 | 0.2706 | 458.1 | 471.4 | 178.4 |
| 2 | 2.3550 | 2.4026 | 0.2942 | 467.8 | 470.9 | 179.2 |
| 3 | 2.5164 | 2.3828 | 0.2675 | 456.6 | 459.6 | 178.6 |
| 4 | 2.7799 | 2.4920 | 0.2458 | 463.3 | 466.0 | 185.7 |
| 5 | 2.4726 | 2.4000 | 0.2798 | 455.8 | 467.5 | 176.9 |
| 6 | 2.3269 | 2.3592 | 0.2695 | 473.2 | 478.5 | 180.3 |

### 7.3 Statistics (warm-up excluded)

| Metric | R6 | C6 | C7 |
| --- | ---: | ---: | ---: |
| Measured executions | 6 | 6 | 6 |
| Minimum duration (s) | 2.3269 | 2.2181 | 0.2458 |
| Median duration (s) | 2.4381 | 2.3914 | 0.2700 |
| Maximum duration (s) | 2.7799 | 2.4920 | 0.2942 |
| Sample standard deviation (s) | 0.1650 | 0.0894 | 0.0159 |
| Minimum cgroup peak (MiB) | 455.8 | 459.6 | 176.9 |
| Median cgroup peak (MiB) | 460.7 | 469.2 | 178.9 |
| Maximum cgroup peak (MiB) | 473.2 | 478.5 | 185.7 |

| Median comparison | Duration variation | Speedup | Cgroup peak variation |
| --- | ---: | ---: | ---: |
| R6 → C6 | −1.92% | 1.02× | +1.86% |
| R6 → C7 | −88.92% | 9.03× | −61.17% |
| C6 → C7 | −88.71% | 8.86× | −61.87% |

Variations and speedups are the reported results of the analysis script, calculated from unrounded measurements. All 18 measured executions and three warm-up executions passed.

### 7.4 Interpretation and limitations

The native compiler's performance advantage is substantial on this workload: even the slowest measured C7 execution is faster than the fastest R6 and C6 executions. The approximate absolute median saving against R6 is 2.17 seconds and 282 MiB of cgroup peak memory.

The smaller R6/C6 differences do not demonstrate a systematic speed or memory advantage or penalty from the compatibility wrapper. No formal significance test was performed. The sample is small, limited to a single host, platform and project configuration. Container memory attribution and host filesystem cache conditions can influence the memory metric.

The benchmark does not measure incremental checks, editors, CI jobs, linting or the complete Next.js build. In particular, the observed native compiler speedup must not be presented as a ninefold improvement of Next.js compilation or application runtime performance.

## 8. Decision and acceptance

### 8.1 Initial approved constraints

The following summarize the eight initial decisions approved after the compatibility review (not verbatim transcriptions):

| ID | Approved constraint |
| --- | --- |
| D-T01 | Retain TypeScript 6.0.3 as the controlled reference. |
| D-T02 | Evaluate TypeScript 7.1.2 as the selected native target. |
| D-T03 | Retain the already validated Next.js, ESLint and TypeScript ESLint versions. |
| D-T04 | Use isolated experimental series without modifying the original repository. |
| D-T05 | Use the common Node.js 24 Docker environment. |
| D-T06 | Enforce peer and engine constraints; do not force resolution or use legacy-peer-deps. |
| D-T07 | Do not patch Next.js internals or disable type checking. |
| D-T08 | Integrate only if compatibility, benefit and maintainability justify the change. |

### 8.2 Final approved decisions

After the performance campaign, the following decisions were explicitly approved and recorded in PH7-08-A.

| ID | Approved decision |
| --- | --- |
| D-T09 | Validate the technical feasibility of TypeScript 6.0.3 / 7.1.2 coexistence. |
| D-T10 | Defer direct TypeScript 7 migration with the currently studied dependencies. |
| D-T11 | Accept the measured native compiler performance gains within the tested scope. |
| D-T12 | Retain TypeScript 6.0.3 in the repository; defer TypeScript 7 integration. |
| D-T13 | Freeze and preserve the candidate manifests and supporting evidence. |
| D-T14 | Produce and include this PH7 validation report in repository documentation. |

### 8.3 Rationale

Direct migration is currently blocked by the retained dependency graph. Coexistence is feasible and produces a much faster independent type-check CLI without compromising the observed lint and build behavior. However, the native compiler does not replace the compiler used by Next.js or the TypeScript 6 API used by TypeScript ESLint.

The current package scripts do not include a dedicated standalone type-check command that would directly benefit from the native compiler. The observed gain is about two seconds per independent check. Introducing coexistence would add a second compiler, an alias-based resolution strategy and 23 additional lockfile entries, requiring ongoing maintenance.

The decision therefore prioritizes simplicity and the already achieved ESLint 10 objective, while preserving an evidence-backed path to future adoption. This is a **successful assessment with deferred integration**, not a rejection of the technical feasibility of TypeScript 7.

Future reconsideration should be based on the actual dependency peer constraints, framework compiler selection and CLI/API compatibility at that time. An explicitly useful standalone native type-check workflow may justify coexistence sooner. A direct integration should be revalidated when the retained toolchain supports it, rather than relying on force flags or bypassing build-time checks. The present assessment is not blanket approval of future versions or platforms.

## 9. Frozen manifests and repository integrity (PH7-08-A)

All 68 tracked interface files were compared with the original repository for each series.

| Series | Files compared | Modified tracked files |
| --- | ---: | ---: |
| R | 68 | 0 |
| N | 68 | 0 |
| C | 68 | 2 |
| D | 68 | 0 |

The only C differences are `nextjs-interface/package.json` and `nextjs-interface/package-lock.json`. They remain in the isolated candidate workspace and were not copied into the original repository. Application source and configuration files are unchanged in all four series.

The three manifest pairs were copied, compared byte for byte and verified against their frozen SHA-256 manifest. The reference pair matches the accepted PH6 candidate.

| Frozen file (relative to PH7-08-A) | SHA-256 |
| --- | --- |
| reference/package.json | `b8340eaf0b10ab6985ae1e0a303c6a00db4f56299929352536184dd6649eb197` |
| reference/package-lock.json | `8a8d9d9b4dcc156e1c085bf0ca9af054c33bf14aac95d0baa9cb0b814008f672` |
| candidate/package.json | `b078a298c9940914db3cdb5e208f3e2f125cc306689b9127701125a1413920ff` |
| candidate/package-lock.json | `8d859e02136d849887cca4fc520e10714f9d234522422a1eda395be8293babe2` |
| native-toolchain/package.json | `1f01a571b80d532325deade0bd9f2626f33de7bd993bbf746f1a41ad34754700` |
| native-toolchain/package-lock.json | `473a83cd21b9b6c3c8f73bbc7b527f088697b0b8e56054731bf495d79c8edba6` |

The original repository remained at `cdf1519`, with a clean working tree, at candidate freeze. No migration commit was created. The forthcoming documentation commit is intended to contain this report only.

## 10. Traceability of evidence

This report synthesizes the supplied terminal outputs and approved decisions. The detailed scripts, logs, JSON results and checksums remain in a separate validation workspace. The report does not imply that every raw evidence file was independently re-read during writing.

The following locations are relative to that workspace's `reports/` directory and identify evidence records, not files distributed with the repository.

| Step | Evidence / record |
| --- | --- |
| PH7-01 / PH7-02 | Toolchain inventory, registry/peer constraint review and Next.js implementation inspection |
| PH7-03-A | Reference Git metadata, environment, baseline.sha256, initial decisions and source-integrity records |
| PH7-03-B | R/N strict installation logs, summaries and dependency trees |
| PH7-03-C | Native toolchain resolution, installation and manifest checksums |
| PH7-04-A | R/N typegen logs and generated.sha256 manifests |
| PH7-04-B | R6/N6/N7 versions, exit statuses and diagnostic logs |
| PH7-04-C / R1 | T6/T7 effective configurations, file lists and library-analysis.log |
| PH7-04-D | Synthetic good/bad scenarios and diagnostic assertions |
| PH7-05-A / R1 | Initial failed shell attempt and retry; resolve.sh, resolve.log, exit-status.txt and manifest integrity |
| PH7-05-B | Coexistence resolution log, lock-delta.tsv and source-integrity results |
| PH7-05-C | Strict installation, complete and production tree JSON, manifests.sha256 |
| PH7-05-D | inspect.cjs and R.json/C.json compiler resolution evidence |
| PH7-06-A | Typegen, lint and format logs, generated manifests, lint results and summaries |
| PH7-06-B | R/C effective configurations, capture and comparison logs |
| PH7-06-C | Three standalone compiler checks, configurations, file lists and scope comparison |
| PH7-06-D | Clean build copy hashes, build logs, compiler-processes.jsonl traces, route manifests |
| PH7-06-E | Dependency tree JSON, four audit results and comparison.log |
| PH7-07-A | benchmark.cjs, per-execution result.json files, environment records and statistics.log |
| PH7-08-A | Three frozen manifest pairs, manifests.sha256, decisions.txt, Git reference and decision date |

Some initial inventory and compatibility observations were supplied as terminal output rather than as independently inspected report files. The evidence inventory may therefore record fewer files than the complete conversational review.

The next steps are to inventory and review the selected evidence, create a private integrity-checked archive, and integrate the public-ready report into the repository locally. Archive creation, independent extraction and the documentation commit are pending at report preparation. Raw logs and internal evidence should not be published merely because this summary is appropriate for repository documentation.

## 11. Conclusion and remaining work

| Step | State at report preparation |
| --- | --- |
| PH7-01 — Inventory | Complete |
| PH7-02 — Compatibility assessment | Complete |
| PH7-03 — Isolated environments | Complete |
| PH7-04 — Independent native compiler validation | Complete |
| PH7-05-A — Direct migration experiment | Complete; strict resolution conflict confirmed |
| PH7-05-B to PH7-05-D — Coexistence resolution, installation and compiler identification | Complete |
| PH7-06 — Integrated compatibility validation | Complete; 5/5 stages passed |
| PH7-07 — Performance evaluation | Complete; 21/21 executions passed |
| PH7-08-A — Decision and candidate freeze | Complete; integration deferred |
| PH7-08-B — Report | Prepared for review |
| PH7-08-C to PH7-08-F — Confidentiality, archive, documentation commit and final closure | Pending |
| Remote CI / publication | Not performed |
| Production runtime deployment | Not tested |

PH7 establishes a viable migration path to TypeScript 7 without relaxing the modernized ESLint 10 configuration. The native compiler shows a pronounced independent type-check performance gain, while the current Next.js and TypeScript ESLint toolchains continue using TypeScript 6.

The accepted disposition is to preserve the validated candidate for future consideration and leave the current application dependency graph intact. PH8 may subsequently assess CI and dependency harmonization as a separate task. Historical application defect work and remote publication remain outside this phase.
