# PH8 — CI, Node.js and Docker harmonization: validation report

**Project:** Climat Guardian  
**Repository:** `museebolo/climat_guardian`  
**Component:** `nextjs-interface` and its build, development and CI infrastructure  
**Branch:** `refactor/eslint-recommended-rules`  
**Reference commit:** `576b43b` (abbreviated)  
**Final technical commit:** `936a192` (abbreviated)  
**Report date:** 30 December 2026  
**Revision:** 1.0 — repository-ready edition  
**Status:** Technical acceptance and local integration complete; report approval, evidence archiving and documentation commit pending.

## 1. Executive summary

PH8 harmonizes the Node.js runtime requirement, npm installation policy, Docker frontend environments, existing CI installation commands and Node.js type declarations. It follows the ESLint 10 migration documented in [PH6](PH6-validation-report.md) and the TypeScript 7 assessment documented in [PH7](PH7-validation-report.md). The earlier functional observations and ESLint configuration remediation are documented in [PH3-09](PH3-09-validation-report.md).

The integrated changes enforce Node.js 24.x, retain strict npm dependency resolution, limit the frontend Docker build contexts, improve dependency-layer cache reuse, install production dependencies separately for the runtime image, isolate development dependencies in a named Docker volume, explicitly install development dependencies in the existing formatting and lint jobs, and align the Node.js 24 type declarations with the runtime reference.

| Indicator | Reference | Final candidate G |
| --- | ---: | ---: |
| Node.js reference runtime | 24.24.0 | 24.24.0 |
| npm reference version | 11.21.3 | 11.21.3 |
| Next.js | 16.5.3 | 16.5.3 |
| TypeScript | 6.0.3 | 6.0.3 |
| ESLint | 10.17.0 | 10.17.0 |
| @types/node | 26.6.12 | 24.19.5 |
| undici-types | 8.9.0 | 7.24.6 |
| Installed production package entries retained | 127 | 127 |
| Installed development-only package entries in the production image | 180 | 0 |
| Production image size (MiB) | 1,270.38 | 1,122.33 |
| Lint scope after Next.js type generation | 61 | 61 |
| ESLint errors, warnings and fatal diagnostics | 0 | 0 |
| Tracked repository files | 149 | 153 |

The reference production-image measurement uses series P, which has the original Dockerfile and the validated Node.js/npm policy. The optimized final series G reduces the measured image size by 148.05 MiB (approximately 11.65%). It retains all 127 installed production package entries and removes the 180 installed entries classified as development-only. The production dependency tree is unchanged.

The final candidate passed the strict installation, lint, formatting, type generation, TypeScript compilation, Next.js build, production image startup, isolated development environment and isolated multi-service production-stack tests described below. All npm audits performed in the accepted comparative and final validation stages reported zero known vulnerabilities at their respective execution times.

Five local technical commits were created. Their cumulative changes affect ten distinct paths: six modified files, four added files and no removed files. The final Git tree was exhaustively checked against the frozen candidate G: all 153 tracked file contents and executable modes match, with no other tracked entries changed. The cumulative patch contains 216 insertions and 19 deletions.

A fresh frontend extraction from the final technical commit reproduced the dependency trees and passed the final offline validation. No application source file, ESLint configuration, TypeScript configuration, Next.js configuration or production Compose definition was changed. The PH7 decision to defer TypeScript 7 integration remains in force.

These checks establish technical acceptance within the approved scope; they do not establish exhaustive functional equivalence, production deployment readiness, complete security assurance or successful remote CI execution.

## 2. Scope and objectives

The modernization roadmap assigns PH0 to baseline verification, PH1 to Radix UI, PH2 to forms and calendar, PH3 to Next.js and tooling, PH4 to ESLint configuration modernization, PH5 to TypeScript ESLint, PH6 to ESLint 10, PH7 to TypeScript 7 assessment and PH8 to CI and dependency harmonization.

### 2.1 Objectives

- Establish a consistent Node.js 24.x requirement for the frontend and verify its enforcement.
- Make strict npm engine and peer dependency checks persistent at project level, without changing the accepted production dependency graph.
- Improve frontend Docker build-context selection and dependency-layer cache reuse.
- Verify that the production runtime can exclude development-only packages.
- Isolate Docker development dependencies from host-installed packages and document initialization and refresh.
- Harmonize the existing CI commands with the dependency installation policy, without changing their scope or triggers.
- Evaluate Node.js type declarations separately and integrate only the accepted Node.js 24 type alignment.
- Preserve the accepted application sources, framework configuration and lint policy.
- Validate the final candidate without using production data, credentials, TLS keys, host devices or production services.
- Integrate only approved, frozen files and preserve the evidence of the integration and final validation.

### 2.2 Non-goals

PH8 is not a general dependency-update campaign, an application refactoring, a migration to TypeScript 7, a redesign of the GitHub workflows, a PHP or PostgreSQL upgrade, a security-hardening campaign for all services, or a change to the existing functional requirements.

Historical defects and usability observations from PH3-09 remain separate. They are not marked resolved on the basis of PH8. No push, pull request, merge, issue publication, remote workflow run or deployment to the real installation was performed during the technical phase.

## 3. Reference and controlled environment (PH8-01 to PH8-04-B)

### 3.1 Repository baseline

The clean starting reference was local commit `576b43b`, which contains the PH7 assessment report. The dependency manifests matched the accepted PH7 reference pair, itself identical to the accepted PH6 manifests.

| Commit | Relevant preceding change |
| --- | --- |
| `455af79` | Enable recommended robustness rules and resolve violations |
| `250c257` | Reorganize documentation directory |
| `44ef0e6` | Add PH3-09 validation report |
| `ec9f8ce` | Migrate to ESLint 10 |
| `cdf1519` | Add PH6 ESLint 10 migration validation report |
| `576b43b` | Add PH7 TypeScript 7 assessment report |

The baseline contains 149 tracked repository files, including 68 tracked frontend files. Only tracked files were used to create the clean reference and candidate copies. The original repository was kept unchanged until the approved integration phase.

### 3.2 Toolchain

| Component | Reference | Final accepted value |
| --- | --- | --- |
| Node.js runtime in the controlled containers | 24.24.0 | 24.24.0 |
| npm in the controlled containers | 11.21.3 | 11.21.3 |
| Alpine Linux | 3.25.1 | 3.25.1 |
| Next.js | 16.5.3 | Unchanged |
| React / React DOM | 19.3.1 | Unchanged |
| TypeScript | 6.0.3 | Unchanged |
| ESLint | 10.17.0 | Unchanged |
| @eslint/js | 10.0.1 | Unchanged |
| TypeScript ESLint | 8.77.0 | Unchanged |
| @types/node | 26.6.12 | 24.19.5 (locked) |
| undici-types | 8.9.0 | 7.24.6 (locked) |

The frontend experiments use the official `node:24-alpine` image, initially absent from the local image inventory. Its observed image identity and repository digest are:

```
sha256:deb5d6677935319519001805859a80efb24b45a7e9e291f574809f3b938eba6f
```

The image is Linux/amd64 (Node.js reports linux/x64). The experiment identities, digest, platform and runtime versions were preserved in the evidence. The major tag `node:24-alpine` remains in the actual Dockerfiles: the experimental digest verification does not imply permanent digest pinning in the repository.

The observed host environment uses Node.js 20.19.2 and npm 9.2.0. Docker Engine 29.10.2, Docker Compose v5.8.1 and Buildx v0.39.1 were reported. The controlled Docker runtime, rather than the host Node.js installation, was used for the substantive frontend validation.

### 3.3 Initial inventory and rationale

Both frontend Dockerfiles and the existing formatting and lint workflow already selected Node.js 24. The frontend package manifest did not declare an engine requirement or project-level strict npm policy. The host and container Node.js versions therefore differed without a project-level mechanism to reject an unsupported host version.

The production Node.js Dockerfile copied the entire selected frontend directory before installing dependencies and copied the build-stage dependency directory into its runtime image. No Docker ignore files were present in the examined locations. The existing host frontend working directory contained approximately 765 MiB of installed dependencies and 189 MiB of build output, both ignored by Git but not automatically excluded by Docker.

The development Compose frontend service used a source bind mount and the same image name as production. The development package installation could therefore depend on the host directory layout and installed dependencies.

The existing CI workflow contains two independent jobs for Prettier and ESLint. Both already use Node.js 24. The build-check workflow and Dependabot configuration were inventoried separately and preserved.

Finally, the reference package graph contained `@types/node` 26.6.12 while the runtime target is Node.js 24. Alignment of this development dependency was evaluated as an independent candidate change.

### 3.4 Isolated series

| Series | Purpose |
| --- | --- |
| R | Original reference; no approved source changes |
| P | Node.js engine and project npm policy |
| D | P plus frontend Dockerfile and context improvements |
| E | D plus development Compose separation and documentation |
| F | E plus the two explicit CI installation commands |
| G | F plus Node.js 24 type declaration alignment; final candidate |

Series P and D were used for the initial production-image comparison on otherwise identical frontend inputs. Further build, cache, development, CI and compiler experiments were performed in dedicated clean copies. The final G source inventory was frozen before the final integrated validation and Git integration.

## 4. Node.js and npm policy (PH8-04-C)

### 4.1 Persistent policy

The candidate adds the following engine declaration to the frontend package manifest and matching root metadata to its lockfile:

```json
{
  "engines": {
    "node": "24.x"
  }
}
```

The new frontend project-level `.npmrc` contains:

```ini
engine-strict=true
strict-peer-deps=true
legacy-peer-deps=false
force=false
```

The four effective npm settings were verified in the controlled environment. The lockfile update at this stage changed only root engine metadata. No direct dependency declaration, locked dependency version or production dependency entry changed.

The R installation used explicit strict npm command-line options. The P installation used the new project-level policy. Both used `npm ci --include=dev`, passed complete and production dependency-tree inspection and produced identical dependency trees.

### 4.2 Engine enforcement

Three synthetic projects were used to isolate the effect of the engine declaration from other project dependencies.

| Scenario | Node.js | Engine declaration | Result |
| --- | --- | --- | --- |
| N24 | 24.24.0 | 24.x | Accepted |
| T20 | 20.19.2 | None | Accepted |
| N20 | 20.19.2 | 24.x | Rejected with EBADENGINE |

The synthetic control was accepted under Node.js 20, whereas the project with the engine declaration was rejected as expected. Synthetic manifest and lockfile integrity was confirmed. The real candidate was not installed using Node.js 20 during this experiment.

## 5. Frontend Docker improvements (PH8-04-D)

### 5.1 Dockerfile-specific context policies

The two new files are `Dockerfile/Node.Dockerfile.dockerignore` and `Dockerfile/Node.dev.Dockerfile.dockerignore`.

The production policy uses a default exclusion and an allowlist for the frontend package manifests, project npm policy, required Next.js/PostCSS/TypeScript configuration, source directory and public assets. Additional exclusions cover local dependencies, generated build outputs, version-control data, environment files, common key and certificate file patterns, TypeScript cache files and unrelated npm configuration.

The development context excludes all ordinary repository file inputs: the development Dockerfile requires only the base image and its existing runtime declarations; the source is supplied by the Compose bind mount.

These policies are intentionally Dockerfile-specific. They do not change the build contexts of PHP, Nginx or other Dockerfiles.

A synthetic BuildKit context-export experiment used the reference file paths and additional allowed and excluded sentinels. It tested actual exported files rather than only inspecting the ignore text.

| Context | Expected files | Exported files | Unexpected or missing | Result |
| --- | ---: | ---: | ---: | --- |
| Production | 67 | 67 | 0 | PASS |
| Development | 0 | 0 | 0 | PASS |

Three additional allowed and 26 excluded sentinels were included. Exported file contents matched the expectations. This is a targeted context-policy test, not a general secret-detection mechanism; arbitrary sensitive content placed inside an allowed source or asset file is not automatically identified.

### 5.2 Production Dockerfile

The revised `Dockerfile/Node.Dockerfile` retains the Node.js 24 base image and the application build and runtime locations. It introduces:

- A shared manifest stage, which copies only the package manifests and the project npm policy.
- A builder stage, which runs `npm ci --include=dev` before copying the application source and running the Next.js build.
- A separate production-dependency stage, which runs `npm ci --omit=dev` with `NODE_ENV=production`.
- A runtime stage that receives the built `out` directory, the public directory, package manifest, Next.js configuration and production dependencies only.

The public directory is ensured to exist during the build even if the source tree does not contain public assets. The runtime retains the existing Next.js start command and explicitly selects the production Node.js environment. The project npm configuration is not copied into the runtime image.

The development Node.js Dockerfile itself is unchanged. No Next.js standalone-output mode, framework build behavior change or new runtime server implementation was introduced.

### 5.3 Comparative image builds

Clean frontend contexts were constructed with the same validated frontend inputs. The base image layers matched in all three production-image measurements.

| Measurement | P: original Dockerfile | D: optimized Dockerfile | G: final candidate |
| --- | ---: | ---: | ---: |
| Build | PASS | PASS | PASS |
| Observed build duration (s) | 64 | 87 | 75 |
| Image size (MiB) | 1,270.38 | 1,122.38 | 1,122.33 |
| node_modules reported disk use (KiB) | 771,360 | 647,320 | 647,316 |
| out reported disk use (KiB) | 62,152 | 62,164 | 62,136 |

The optimized D image is 148.00 MiB smaller than P. The final G image is approximately 148.05 MiB smaller than P (11.65%), and is close in size to D. Image-size values are those reported by the local Docker image inspection and converted to MiB. Directory disk-use figures are separate observations, not a direct decomposition of Docker image size.

The elapsed build durations are single observations from the respective builds, not a performance benchmark. A general cold-build speed improvement is neither asserted nor required for the accepted change.

The final G validation image was identified by:

```
sha256:1d84eb4270274090cea3e6a747f94ac3b395bed28a34350d7a116bc1d733b3a
```

### 5.4 Runtime package and route preservation

The installed package inventory was compared with the validated lockfile and production dependency trees.

| Installed package entries | P | D | Final G |
| --- | ---: | ---: | ---: |
| Total | 307 | 127 | 127 |
| Production entries | 127 | 127 | 127 |
| Development-only entries | 180 | 0 | 0 |

All 127 installed production package entries and their versions were retained. Complete production dependency trees matched the validated reference. The final runtime retained Next.js 16.5.3, its build artifacts and the exact accepted application manifest; it did not contain the excluded development toolchain or project npm configuration.

The two compared Next.js application route manifests (`app-path-routes-manifest.json` and `app-paths-manifest.json`) were identical, with eight entries each. This is a route inventory equivalence check, not a claim that all build output bytes are identical.

### 5.5 Cache reuse

A dedicated copy of the optimized build context was used for a source-only change test. A synthetic comment was added to a single application source file, with no manifest change.

After the cache-priming build, both dependency-installation steps were reported as cached on the incremental build. The application source copy and Next.js build steps ran again.

| Build observation | Result |
| --- | --- |
| Warm control build | PASS; reported duration 0 s at the timing resolution |
| Synthetic source-only incremental build | PASS; reported duration 12 s |
| Builder npm ci layer | CACHED |
| Production-dependency npm ci layer | CACHED |
| Source copy and application build | Executed |

This establishes the intended dependency-cache reuse for that tested source-only change. It is not an exhaustive cache-invalidation or timing study. The synthetic source change was confined to the test copy.

## 6. Development environment and CI (PH8-04-E and PH8-04-F)

### 6.1 Docker Compose development isolation

The development Compose definition changes the frontend image name to `interface-memoires-info-dev`, leaving the production image name unchanged. It keeps the existing frontend source bind mount and adds the project-scoped named volume `interface-node-modules` at the frontend `node_modules` path, with volume copy-up disabled (`nocopy: true`).

This separates host-installed dependencies from the container dependency directory and avoids cross-platform or cross-version reuse of host packages. The production Compose definition and other service settings are unchanged.

The normalized Compose configuration passed the semantic comparison. Tests used a dedicated Compose project, image, network, volume and source copy, without publishing host ports. A synthetic host dependency sentinel was created only in the test copy.

| Test | Result |
| --- | --- |
| Fresh volume | Empty |
| Host sentinel visible in container | No |
| Explicit npm ci with development dependencies | PASS |
| Installed full and production trees | Identical to P |
| Dependencies retained across separate container executions | PASS |
| Host sentinel and application source integrity | PASS |
| Development server start with existing entrypoint | PASS |
| Development HTTP route results | Equivalent to tested production routes |
| Development static assets | 18/18 accessible |
| Temporary development container removal | PASS |

The dedicated initialized development dependency volume was preserved. This explicit initialization approach does not silently reinstall dependencies at every development-server startup; the development procedure documents when installation or refresh is required.

### 6.2 Documentation

The new `doc/Development.md` describes the Node.js 24.x requirement, Docker Compose prerequisites, development dependency initialization, startup, dependency refresh and care with named volumes and separate deployment environments. A link is added to `doc/README.md`.

The documentation does not require replacing existing runtime configuration files or using real production credentials for development validation.

### 6.3 Existing CI workflow harmonization

The existing `.github/workflows/formating.yml` is changed only at its two dependency installation commands:

```diff
-        run: npm ci
+        run: npm ci --include=dev
```

The Prettier and ESLint jobs, their independent execution, runner selection, Node.js 24 setup, caching, triggers, working directories, timeouts and quality commands are retained. The existing workflow filename is preserved. The Docker build-check workflow and Dependabot configuration are unchanged.

Both jobs were simulated in independent clean frontend copies, using the same verified Node.js 24 Alpine environment and the new project npm policy. Both installations and dependency-tree comparisons passed. Prettier and ESLint passed without pre-existing generated Next.js files.

The clean-checkout ESLint scope is 60 files with zero diagnostics. The historical PH6 scope is 61 files because it includes the generated `next-env.d.ts`. The only missing path in the clean checkout was that generated file. After running Next.js type generation in the validation copy, ESLint and Prettier passed again and the exact historical 61-file lint scope was restored.

No type-generation step was added to the actual CI jobs. This difference in the presence of generated files is documented rather than misclassified as lost application coverage.

The local simulation establishes the behavior of the relevant npm and quality commands in the controlled environment. It does not replace a real GitHub Actions execution on the workflow's Ubuntu runners.

## 7. Node.js type declarations (PH8-04-G)

### 7.1 Selection and strict resolution

The initial declaration was `@types/node` ^26.6.12, locked to 26.6.12, with `undici-types` 8.9.0. The registry inventory at the time of the experiment selected 24.19.5 as the highest stable Node.js 24 type release in the observed results.

The accepted declaration is `@types/node` ^24.19.5, locked to 24.19.5. Its resolved `undici-types` dependency is 7.24.6. The reference and target package metadata declare the same minimum TypeScript version (5.6) and equivalent inspected typesVersions structure. The target resolution passed the persistent strict npm policy.

| Lockfile package path | F | G |
| --- | --- | --- |
| node_modules/@types/node | 26.6.12 | 24.19.5 |
| node_modules/undici-types | 8.9.0 | 7.24.6 |

Only these two dependency package entries changed, in addition to the corresponding root dependency metadata. Both entries are classified as development dependencies in the lockfile. All other direct dependency declarations and package entries are unchanged; the production tree is preserved.

### 7.2 Comparative validation

Independent clean F and G copies were installed and compared. The complete dependency-tree differences were confined to the expected Node.js type subtree. All four complete and production npm audits returned zero reported vulnerabilities.

Both series passed Next.js type generation, ESLint, Prettier, Next.js production build and an independent TypeScript check. Generated Next.js types and the two eight-entry route manifests matched.

All 61 effective ESLint configurations were captured and compared with each other and with PH6. All three sets were identical; no rule or effective configuration change was reported.

TypeScript effective compiler options, project inclusion and exclusion were identical. The existing `skipLibCheck: true` setting was retained.

| TypeScript file scope | F | G |
| --- | ---: | ---: |
| Project files | 62 | 62 |
| Other dependency files | 1,011 | 1,011 |
| Compiler library files | 89 | 89 |
| @types/node files | 83 | 66 |
| undici-types files | 44 | 43 |
| External files | 0 | 0 |
| Total | 1,289 | 1,271 |

The project, other dependency and compiler-library file sets were identical. The change of 18 total files is attributable to the two targeted type packages: 18 Node.js type paths were removed and one added, and one undici-types path was removed.

This establishes compilation compatibility and preservation of the observed application file scope for the accepted versions and settings. It does not independently verify every declaration or guarantee that every Node.js API described by a patch release is available on every Node.js 24 runtime version.

## 8. Candidate freeze and final production validation (PH8-04-H and PH8-05-A/B)

### 8.1 Frozen candidate G

The final source inventory contains 153 files, compared with 149 in the reference. The expected six modified and four added paths were confirmed; no path was removed. The other tracked entries were identical.

The frozen evidence contains the six original versions of the modified paths and all ten final versions, together with the source inventories, executable-mode information, SHA-256 manifests, modification list, Git reference and approval record.

A first exhaustive comparison encountered the installed reference node_modules tree. The follow-up diagnostic classified all 35,494 reported issues under that tree. The corrected comparison excluded precisely the reference installation directory, used no candidate exclusions and verified the tracked reference and complete candidate inventories. No historical tracked symbolic links were found. The approved candidate contents were not relaxed or changed to obtain this result.

### 8.2 Final production image

A new clean production build context contained 69 frontend files and two Docker build-policy files. Their contents matched the frozen candidate. The final G image passed a clean build, base-layer verification, runtime-content inspection and exact runtime package-manifest comparison.

The final G and earlier D images retained the same 127 production package entries, contained no installed development-only lockfile entries and had identical production trees and the two route manifests. Both images started successfully with no external network access or published host ports.

### 8.3 HTTP and static asset probes

The following observations were consistent across the tested production images and the later isolated full-stack HTTPS validation. The development server also reproduced these tested route results.

| Request without an authenticated session | Expected / observed result |
| --- | --- |
| /login | HTTP 200 |
| / | HTTP 307, redirect to login |
| /dashboard | HTTP 307, redirect to login |
| /dashboard/plan | HTTP 307, redirect to login |
| /dashboard/esp/1 | HTTP 307, redirect to login |
| /dashboard/users | HTTP 200 |
| Nonexistent probe route | HTTP 404 |

The initial P/D production probe retrieved 10/10 selected assets per image; the final D/G probe retrieved 15/15 per image. The asset selection was not fixed across all earlier probe runs, so these counts are not a common denominator for comparing the total asset sets. Within each comparative test, availability passed for every selected asset.

The historical HTTP 200 result for the users page is retained as an observation. It is not a finding that an unauthenticated client can read the administrator record, nor does route-level equivalence establish a comprehensive authorization audit.

## 9. Isolated multi-service validation (PH8-05-C/D)

### 9.1 Test topology and isolation

The production Compose definition comprises seven services: PostgreSQL, the Sqitch migration job, PostgREST, PHP, the Next.js frontend, Nginx and ESPHome. A separate validation project was constructed from the frozen sources, using the existing production dependency conditions and dedicated test images.

The controlled substitutions and constraints were:

- A fresh project-scoped PostgreSQL volume instead of the existing installation's database path.
- New synthetic runtime secrets and a temporary test-only TLS certificate chain, never reusing the real environment or certificate files.
- A dedicated internal Docker network with no published host ports.
- An unprivileged ESPHome placeholder, with no access to host devices or real hardware.
- Dedicated frontend, PHP and Nginx validation images, with other required base images identified before execution.
- A separately prepared PHP build context, Nginx build context and migration/Compose source copy.
- Private storage of resolved Compose configurations, runtime environment values, TLS private keys and service logs.

The original dependency conditions for the real services were retained: database health precedes migration, successful migration precedes PostgREST, and the web-facing services depend on their required services. The isolated configuration was normalized and compared before startup.

The validation used the existing local PostgreSQL 16.3 Alpine, Sqitch v1.4.1.1, PostgREST v12.0.3 and Nginx 1.26 Alpine OTEL image references. The required PHP 8.4 CLI/FPM Alpine and Composer 2.8 base images were acquired and identified for the validation. The PHP and Nginx validation builds passed; the observed PHP runtime was 8.4.29 and Nginx was 1.26.3.

PHP source syntax checks and the PHP-FPM configuration check passed. The Nginx configuration check subsequently passed with the isolated stack running.

The certificate was generated for the isolated server names web and localhost, with a temporary test authority. Certificate-chain and key correspondence checks passed. The certificate has a limited test validity period and is not a production trust anchor.

### 9.2 Existing Adminer behavior and Nginx build transformation

The source Nginx configuration contains an Adminer proxy location, while the examined production Compose definition does not include an Adminer service. The production Nginx Dockerfile already removes that location from the runtime configuration during its build.

An initial runtime-configuration byte-comparison check failed because it had not accounted for this existing transformation. A diagnostic comparison established that precisely the expected Adminer location block was removed. The expected transformation was reproduced and matched the extracted runtime configuration exactly. No Adminer placeholder was needed, and neither the production Dockerfile nor the Nginx source configuration was changed.

The existing Nginx Dockerfile also copies an environment file into its image. The validation build provided an explicitly secret-free synthetic placeholder for this input and kept generated runtime secrets outside the build contexts. This is a test safeguard, not a remediation of the existing Dockerfile's environment-file handling. Any future hardening of that handling should be treated as a separate task.

### 9.3 Database initialization and startup

The first startup procedure stopped before creating stack resources because the copied migration source directories and files were private to the host owner, while the Sqitch container uses a different UID. The access diagnostic confirmed the cause.

Access permissions were corrected only on the isolated migration source copy: four directories and 33 files were adjusted to be traversable/readable by the migration container. No extra group or other write permissions were granted, private parent directories remained protected, and source contents were unchanged.

The retried startup passed:

| Runtime check | Result |
| --- | --- |
| PostgreSQL | Running and healthy |
| Sqitch migration job | Exited successfully |
| PostgREST | Running |
| PHP | Running |
| Next.js frontend | Running |
| Nginx | Running |
| ESPHome placeholder | Running |
| Running services | 6/6 |
| Successfully completed one-shot migration | 1/1 |
| Dedicated database volume ownership | PASS |
| Internal network | PASS |
| Published host ports | 0 |
| Privileged services / host devices | 0 / 0 |

No existing database volume, production network or real hardware service was used.

### 9.4 HTTPS and authenticated API probes

The isolated client validated the temporary CA and expected server certificate fingerprint, observed TLS 1.3, and verified the HTTP 301 redirect to HTTPS. The seven application route outcomes listed in section 8.3 matched the earlier standalone production test. All 15 selected static assets were accessible.

PHP administrator authentication returned HTTP 200 and a JWT in the controlled test. The token was not exported. Tests then exercised the existing PostgREST endpoints through Nginx.

| Authenticated read | Result |
| --- | --- |
| Administrator record query | HTTP 200; JSON array; expected synthetic record found |
| ESP inventory query | HTTP 200; empty JSON array |
| Data view query | HTTP 200; empty JSON array |
| Invalid JWT | HTTP 401; rejected |
| Anonymous administrator-record query | HTTP 401; denied |

The database was freshly initialized. ESP and measurement tables were empty; no real hardware or historical measurement data were used. No explicit database-modification request was made by the API probes. The tests validate the specified authenticated reads and negative cases, not all roles, endpoints, row policies, write operations or dashboard interactions.

The ESPHome placeholder returned its deliberate HTTP 503 response, confirming that the tested proxy path reached the placeholder without connecting to hardware. This is not a successful test of real ESPHome or sensor functionality.

### 9.5 Controlled shutdown

A final service-state assertion initially failed after the expected service states were displayed. A separate diagnostic confirmed that the database was healthy, Sqitch exited with code zero, six services were running, and no container had restarted or suffered an out-of-memory termination. The exact cause of the original assertion was not established from the reported output.

The revised shutdown procedure used directly verified Docker state fields and the approved private Compose configuration. All seven service logs were preserved privately. The dedicated project was shut down without requesting volume or image removal.

| Final resource state | Result |
| --- | --- |
| Remaining stack-test containers | 0 |
| Remaining stack-test networks | 0 |
| Synthetic database volume | Preserved |
| Validation images | Unchanged |
| Confidential service logs | Preserved privately |
| Validation sources, frozen candidate and repository | Unchanged |

This cleanup applies to the isolated full-stack validation project. Earlier separate development test resources, test images and build cache may remain by design. Complete removal of all temporary resources was not required and has not been asserted.

## 10. Approved scope and local Git integration (PH8-06)

### 10.1 Final path inventory

| Action | Path |
| --- | --- |
| Modified | .github/workflows/formating.yml |
| Modified | Dockerfile/Node.Dockerfile |
| Modified | doc/README.md |
| Modified | docker-compose.yml |
| Modified | nextjs-interface/package-lock.json |
| Modified | nextjs-interface/package.json |
| Added | Dockerfile/Node.Dockerfile.dockerignore |
| Added | Dockerfile/Node.dev.Dockerfile.dockerignore |
| Added | doc/Development.md |
| Added | nextjs-interface/.npmrc |

No other tracked path was changed.

### 10.2 Logical commits

The final candidate and the intermediate P manifests were verified and copied into five frozen integration lots (12 file instances, representing ten unique paths). This preserved the separation of the engine/npm policy and the later type-declaration update.

| Lot | Commit | Subject | Files |
| --- | --- | --- | ---: |
| 01 | `a1ae0cf` | build: enforce Node.js 24 and strict npm dependency installation | 3 |
| 02 | `528c62e` | build(docker): optimize frontend build and runtime image | 3 |
| 03 | `991ba96` | build(docker): isolate development dependencies | 3 |
| 04 | `5f8932f` | ci: explicitly install frontend development dependencies | 1 |
| 05 | `936a192` | build(deps-dev): align Node.js type declarations with runtime | 2 |

All commits were created locally on the existing branch. Each lot was checked before staging and after commit for the expected path scope, exact file contents, whitespace checks, parent relationship, subject and staged/committed patch identity. No dependency re-resolution was performed at integration time.

The final aggregate patch was also checked. There are 216 insertions and 19 deletions across the ten approved files.

### 10.3 Exhaustive Git tree equivalence

The integrated repository was verified against the frozen candidate by reading the committed Git objects, checking their contents against the frozen source tree, comparing executable modes and checking the working-tree files. All five technical commits and their patches matched the preserved integration evidence.

| Check | Result |
| --- | --- |
| Historical Git file count | 149 |
| Final Git file count | 153 |
| Committed file contents verified | 153/153 |
| Executable modes | Identical to candidate |
| Modified / added / removed | 6 / 4 / 0 |
| Other Git entries | Unchanged |
| Application sources and configurations | Unchanged |
| Production Compose definition | Unchanged |
| Working tree | Clean |

The complete committed file inventory, commit chain, final changes, cumulative integration patch and corresponding checksums are preserved in the integration evidence. This checks the committed bytes, not only the staged or working-tree state.

## 11. Post-integration validation (PH8-06-D)

A fresh extraction of the frontend from the actual final technical commit `936a192` yielded 69 tracked frontend files. No existing dependencies or generated build artifacts were present. The extracted sources matched the committed SHA-256 inventory.

A new strict `npm ci --include=dev` under the verified Node.js 24 image passed. The complete and production dependency-tree JSON matched the accepted candidate G. The production tree also matched the earlier reference. All seven checked package versions were as expected, and both fresh complete and production audits reported zero known vulnerabilities.

The following checks then ran without external network access:

| Check | Result |
| --- | --- |
| Next.js type generation | PASS |
| npm run lint | PASS |
| ESLint JSON capture | PASS |
| Historical lint scope | 61/61 identical |
| Lint errors / warnings / fatal diagnostics | 0 / 0 / 0 |
| npm run format:check | PASS |
| npm run build | PASS |
| Independent TypeScript no-emit check | PASS |
| Full and production dependency trees after build | Unchanged |
| Generated Next.js types | Identical to G |
| Application route manifests | Both identical, eight entries each |
| Tracked frontend and committed repository integrity | PASS |

The original repository remained clean. The existing local repository dependency directory was not touched by the clean extraction or test installation.

This fulfills the approved validation requirement for the committed sources, rather than relying on the isolated candidate alone. The previously built final production image and the earlier full-stack results were obtained from the frozen G candidate; they are traceable to the final committed content by the exhaustive equivalence check. They were not additional full-stack deployments from the final commit.

## 12. Decisions and limitations

### 12.1 Decision record

The following are concise summaries of the approved decisions, not new approvals or verbatim reproductions of every original decision statement. The corresponding stage records preserve the detailed approved scope.

| Decision | Approved scope |
| --- | --- |
| D-CI01 to D-CI08 | Preserve the accepted ESLint 10 and TypeScript 6 baseline, use Node.js 24, retain application behavior and quality checks, use reproducible npm installation, avoid unnecessary backend changes, require approval for integration and avoid remote publication or CI execution during this phase. |
| D-CI09 | Declare Node.js 24.x in the frontend package manifest. |
| D-CI10 | Use persistent strict project npm policy. |
| D-CI11 | Use Dockerfile-specific Docker context policies. |
| D-CI12 | Improve Docker dependency-layer cache reuse. |
| D-CI13 | Keep only production dependencies in the runtime image, subject to validation. |
| D-CI14 | Isolate development node_modules in a named volume. |
| D-CI15 | Use explicit dependency initialization and document it. |
| D-CI16 | Retain existing CI jobs and explicitly install their development dependencies. |
| D-CI17 | Preserve the existing Dependabot configuration. |
| D-CI18 | Evaluate Node.js 24 type declarations separately and require approval for integration. |
| D-CI19 | Use an identified official Node.js 24 image for experiments while preserving the major tag in the repository. |
| D-CI20 | Validate isolated lots and integrate only approved changes. |
| D-CI21 | Separate development and production image names. |
| D-CI22 | Align Node.js type declarations with Node.js 24, using the validated locked 24.19.5 version. |
| D-CI23 | Use an isolated ESPHome placeholder for the full-stack validation. |
| D-CI24 | Use a fresh PostgreSQL data volume. |
| D-CI25 | Publish no host ports in the test stack. |
| D-CI26 | Use synthetic TLS and runtime secrets. |
| D-CI27 | Use dedicated validation images. |
| D-CI28 | Preserve and investigate the absent Adminer service. The existing production build transformation made a placeholder unnecessary. |
| D-CI29 | Accept candidate G technically. |
| D-CI30 | Integrate the approved changes in five technical commits. |
| D-CI31 | Verify final repository equivalence with frozen G. |
| D-CI32 | Validate the actual committed application sources. |
| D-CI33 | Produce the report, preserve evidence without confidential data in the archive, and include the report in a separate documentation commit. |

D-CI29 through D-CI32 have been executed and verified. The report implements the documentation portion of D-CI33; its approval, evidence archiving, local documentation commit and final closure remain pending at report preparation.

### 12.2 Procedure incidents

The following initial failures were investigated or retried without relaxing the application acceptance criteria.

| Step | Observation and disposition |
| --- | --- |
| PH8-04-E02-A / R1 | An assertion did not account for normalization of the source mount target's trailing slash. Corrected validation passed, and the previous attempt had created no Docker resources. |
| PH8-04-E04 / R1 | The first shell paste was interrupted inside a documentation here-document. A revised procedure generated and verified the documentation. |
| PH8-04-H01 / DIAG / R1 | The initial inventory inadvertently traversed installed reference node_modules. Diagnostic classification and a precise reference-only exclusion resolved the inventory test. |
| PH8-05-C02 / R1 | A Python quoted-expression syntax error interrupted the dependency-condition inventory. The preserved first analysis and corrected inventory were used. |
| PH8-05-C03-C / DIAG / D | Runtime Nginx configuration differed from source because the existing production Dockerfile removes Adminer. The exact expected transformation was verified. |
| PH8-05-D01 / ACCESS / R1 | Sqitch could not initially read the isolated migration source copy. Targeted test-copy permission changes resolved access; a repeated initial step was blocked by the existing report directory. The revised startup succeeded. |
| PH8-05-D03 / DIAG / R1 | An initial final-state assertion failed; the original cause was not conclusively identified. Direct Docker-state diagnostics confirmed the expected running state, and the revised controlled shutdown succeeded. |

The original failures and follow-up records are retained as part of the history. Passing revised tests does not erase the failed attempts.

### 12.3 Scope limits and follow-up items

- Remote GitHub Actions jobs have not been run. The local simulation used Linux/amd64 Alpine rather than the workflow's Ubuntu runner.
- The actual production installation and real hardware were not exercised. The full-stack test used a fresh synthetic database and an ESPHome placeholder.
- No complete browser campaign, authenticated dashboard interaction test, real sensor-to-database-to-UI flow, or comprehensive API write/authorization campaign was performed for PH8.
- HTTP route and asset tests are targeted observations. The users-page HTTP 200 result and negative administrator-record query must not be generalized to all access-control paths.
- The npm audit results are time-dependent reports from the tested package graph; they are not a security guarantee for the application, PHP, database, base images or other services.
- The existing TypeScript skipLibCheck setting was retained. The type package change does not establish compatibility with every Node.js 24 patch release or future type package version.
- The Docker image build durations are observations, and the source-change cache test is targeted. There is no statistical cold-build or full cache benchmark.
- The Docker context allowlist and synthetic sentinel tests are not a general guarantee against sensitive data in allowed files. The existing Nginx environment-file embedding behavior remains a separate hardening consideration.
- The major base-image tag is retained by decision. Future builds can resolve a newer image; the recorded digest identifies the controlled experiments, not every future build.
- Historical application observations remain outside PH8. TypeScript 7 integration remains deferred under PH7.

## 13. Evidence traceability and confidentiality

This report synthesizes the supplied terminal outputs and approved decisions. The underlying scripts, logs, JSON outputs, inventories, digests and patches reside in the separate PH8 validation workspace. Their existence and verification are described as reported by the corresponding terminal checks; this report does not imply that every raw evidence file was independently read during its preparation.

The following evidence references are relative to that workspace's reports directory.

| Stage | Evidence / record |
| --- | --- |
| PH8-01-A/B and PH8-02-A | Git baseline, toolchain and configuration inventory, Compose and Docker context observations |
| PH8-04-A/B | Reference/candidate extraction, baseline.sha256, approval record, base image identity and runtime metadata |
| PH8-04-C01/C02/C03 | Policy candidate, candidate.sha256, full and production trees, synthetic engine enforcement logs |
| PH8-04-D01/D02/D03 | Docker context policies, synthetic export verification, production Dockerfile and candidate checksums |
| PH8-04-D04 and D05-A/B/C | Image builds, size and content comparisons, route/HTTP/asset probes, cache observations |
| PH8-04-E01 and E02-A/R1/B | Development Compose change, normalized test configuration, isolated volume and sentinel tests, dependency trees |
| PH8-04-E03 and E04/R1 | Development server and HTTP probes, development guide, documentation checksums |
| PH8-04-F01/F02/F03 | Workflow change, clean job simulation, 60/61-file lint scope comparison |
| PH8-04-G01/G02/G03-A/B/C | Node.js types metadata, lockfile delta, installation, audits, compilation, effective configurations and file-scope comparisons |
| PH8-04-H01/DIAG/R1 | Initial diagnostic, reference/candidate/frozen inventories, metadata.sha256, frozen.sha256, approved change list |
| PH8-05-A/B | Final image build, runtime content, dependency equivalence and standalone HTTP/asset probes |
| PH8-05-C01/C02/R1 | Sanitized production topology, dependency conditions and build/proxy inventory |
| PH8-05-C03-A/B/C/DIAG/D | Image inventory, synthetic-context and TLS preparation, PHP/Nginx build checks, exact Adminer transformation and isolated Compose verification |
| PH8-05-D01/ACCESS/R1 | Migration access diagnosis, isolated startup and runtime isolation checks |
| PH8-05-D02-A/B | HTTPS, authentication, static assets, placeholder and authenticated/negative API results |
| PH8-05-D03/DIAG/R1 | Direct final-state diagnosis, controlled shutdown, resource state and evidence.sha256 |
| PH8-06-A | Five lot inventory, decisions.txt, plan.tsv, files.tsv, frozen lot and metadata checksums |
| PH8-06-B01 to B05 | Per-commit parent, subject, file list, staged/committed patches and evidence checksums |
| PH8-06-C | Commit chain, committed-tree.sha256, final changes, integration.patch and integrity checks |
| PH8-06-D01 | Clean extraction, final strict installation, dependency-tree JSON, fresh audits, frontend checksum |
| PH8-06-D02 | Offline validation logs, ESLint scope, generated types, route manifests, dependency and source equivalence, evidence.sha256 |

Some initial observations and interruptions are documented in supplied terminal output rather than in a standalone evidence file. The final evidence inventory may therefore not contain a file for every conversational observation.

The evidence archive is intended to contain explicitly selected, integrity-verified records and this approved report, not a complete copy of the validation workspace. It should exclude private resolved Compose configurations, actual and synthetic environment values, JWTs, private TLS keys, raw confidential service logs, database data, Docker images, installed dependencies, build cache and unrelated test fixtures or caches. Any selected logs must undergo confidentiality review before inclusion. The existence of a hash manifest does not establish that its referenced data are safe to publish.

The resulting archive is intended for private preservation. This repository-ready narrative report does not authorize publication of the detailed archive, raw credentials or historical internal observations. Archive creation, independent extraction, report integration and closure checks remain to be performed.

## 14. Final status and remaining work

| Step | State at report preparation |
| --- | --- |
| PH8-01 — Inventory | Complete |
| PH8-02 — Analysis | Complete |
| PH8-03 — Decision approval | Complete |
| PH8-04 — Isolated implementation, tests and candidate freeze | Complete |
| PH8-05 — Final production and isolated full-stack validation | Complete; controlled stack shutdown verified |
| PH8-06 — Technical integration and post-integration validation | Complete; five commits verified |
| PH8-07 — Report preparation | Prepared for approval |
| PH8-07 — Evidence inventory, confidentiality, archive and documentation commit | Pending |
| Remote CI / publication / real production deployment | Not performed |

PH8 has achieved the approved Node.js, npm, Docker and CI harmonization objectives without changing the application sources or production dependency graph. The accepted local technical reference is `936a192` on the existing modernization branch. Its committed file contents and executable modes match the frozen candidate G, and the final clean-extraction validation passed.

The remaining local work is documentary: approve this report, review and preserve the selected evidence, integrate the report in a separate documentation-only commit, and record final closure. Any subsequent remote CI execution, production deployment or further modernization must be undertaken separately under the appropriate approval.
