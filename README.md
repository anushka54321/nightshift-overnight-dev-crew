# nightshift-overnight-dev-crew

# Tech Debt Night Crew 🌙

An overnight technical-debt monitoring and prioritization prototype built for the WeMakeDevs Night Shift Hackathon.

## Overview

Tech Debt Night Crew demonstrates a workflow for collecting code-quality issues, prioritizing them, saving execution checkpoints, and generating a morning report.

The project is designed around an overnight AI developer workflow using Omega for orchestration and Tirion as the intended coding-agent integration.

## Current Features

- Demo SonarCloud issue provider with sample bugs, vulnerabilities, and code smells.
- Issue prioritization by severity and issue type.
- Persistent JSON checkpoints to track completed and pending tasks.
- Resume workflow from a previously saved checkpoint.
- Markdown morning report generation.
- Automated tests for the issue provider, prioritization, and checkpoint functionality.
- Controlled pull-the-plug process interruption and recovery demonstration.

## Tech Stack

- Node.js
- TypeScript
- Jest
- SonarCloud (planned real integration)
- Omega (intended orchestration runtime)
- Tirion (intended coding-agent integration)

## Getting Started

### Prerequisites

- Node.js 22 or later
- npm

### Installation

```bash
npm install
```

### Build

```bash
npm run build
```

### Run Tests

```bash
npm test
```

### Run the Workflow

```bash
node dist/index.js
```

The workflow generates a report at:

`reports/morning-report.md`

## Recovery Demonstration

The application saves execution state in `.runtime/checkpoint.json`.

To trigger the controlled interruption test in PowerShell:

```powershell
$env:PULL_THE_PLUG_TEST="1"; node dist/index.js
```

Stop the process after the checkpoint message using Ctrl+C.

Then resume:

```powershell
Remove-Item Env:PULL_THE_PLUG_TEST -ErrorAction SilentlyContinue
node dist/index.js
```

The application should resume from the saved checkpoint instead of repeating the completed scan task.

## Current Limitations

- The current SonarCloud client uses sample demo issues. Real SonarCloud API integration is not implemented.
- Automatic code remediation through Tirion is not yet implemented.
- A six-hour unattended execution run has not yet been validated.
- Omega and Tirion integrations should not be considered complete until demonstrated.

## Safety

The current prototype does not automatically modify source code or merge changes. Review any future automated remediation before merging.

## License

MIT License. See [LICENSE](LICENSE).
