# Frontend development

The Climat Guardian frontend uses Next.js and requires Node.js 24.x.

Docker Compose provides the recommended development environment,
independently of the Node.js version installed on the host.

## Prerequisites

- Docker Engine with Docker Compose.
- A configured Climat Guardian working copy.
- The environment and ESPHome configuration files described in
  [Installation](Installation.md).

Complete the required configuration steps before starting the development
environment. Do not overwrite existing configuration files or reuse
production credentials.

Run the commands below from the repository root.

## Docker development environment

The development Docker image is named `interface-memoires-info-dev`.
The production image remains `interface-memoires-info`.

The frontend source directory is bind-mounted into the development container.

A separate Docker volume, `interface-node-modules`, provides the container's
`node_modules` directory. This prevents host dependencies from being used
inside the Alpine Linux container.

Automatic population of this volume is disabled.

The examples use the Compose project name `climat-guardian-dev`. Use the same
project name for dependency initialization, startup and shutdown.

A separate Compose project name isolates project-scoped resources, but does
not automatically isolate host bind mounts or published ports. Use a dedicated
checkout and appropriate configuration when working alongside an existing
deployment.

## Initial dependency installation

Before starting the frontend for the first time, initialize its dependency
volume:

    docker compose -p climat-guardian-dev -f docker-compose.yml \
        run --rm --no-deps --build \
        --entrypoint npm interface ci --include=dev

This installs the dependencies specified by `package-lock.json` inside the
Docker environment.

The project-level `.npmrc` enables strict Node.js engine and peer dependency
validation. Do not bypass these checks with `--force` or
`--legacy-peer-deps`.

Host installations are not required for Docker-based frontend development.

## Starting the development environment

    docker compose -p climat-guardian-dev -f docker-compose.yml \
        up -d --build

Inspect the frontend logs:

    docker compose -p climat-guardian-dev -f docker-compose.yml \
        logs -f interface

The frontend runs `npm run dev`. Source changes made on the host are visible
inside the container.

Use the HTTP or HTTPS endpoint defined by the development Compose and
web-server configuration.

## Updating dependencies

After changing or updating `package.json` or `package-lock.json`, stop the
frontend before reinstalling its dependencies:

    docker compose -p climat-guardian-dev -f docker-compose.yml \
        stop interface

    docker compose -p climat-guardian-dev -f docker-compose.yml \
        run --rm --no-deps --build \
        --entrypoint npm interface ci --include=dev

    docker compose -p climat-guardian-dev -f docker-compose.yml \
        up -d --no-deps interface

Do not run `npm ci` against a dependency volume while the development server
using that volume is running.

The dependency volume is reused between container restarts, so reinstalling
dependencies on every startup is unnecessary.

## Stopping the development environment

    docker compose -p climat-guardian-dev -f docker-compose.yml \
        stop

This stops the development services while preserving the containers and
volumes.

Removing a Compose project with the `-v` option can delete its volumes,
including persistent application data. Do not use this option for routine
shutdown or dependency updates.

## Production builds

The production Dockerfile installs the complete dependency tree for the
Next.js build and installs production dependencies separately for the final
runtime image.

Dockerfile-specific ignore files exclude host dependencies, local build
artifacts and unrelated repository files from the Node.js build contexts.

The production deployment procedure is documented in
[Installation](Installation.md).
