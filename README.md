# Tech Debt Night Crew 🌙

**A TypeScript-based technical debt monitoring and prioritization prototype built for the WeMakeDevs Night Shift Hackathon.**

## Overview

Tech Debt Night Crew demonstrates a workflow for collecting code-quality issues, prioritizing them, tracking execution progress, and generating a Markdown morning report.

The current version focuses on reliable workflow execution, checkpoint recovery, automated testing, and code-quality reporting.

## Features

- Demo SonarCloud issue provider with sample bugs, vulnerabilities, and code smells.
- Issue prioritization based on severity and issue type.
- Persistent JSON checkpoints to track workflow progress.
- Resume workflow from a previously saved checkpoint.
- Automated Markdown morning report generation.
- Controlled interruption and recovery demonstration.
- Automated Jest tests.
- GitHub Actions CI workflow.
- ESLint and TypeScript validation.

## Tech Stack

- Node.js
- TypeScript
- Jest
- ESLint
- SonarCloud (CI quality analysis)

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

### Lint

```bash
npm run lint
```

### Type Check

```bash
npm run check
```

### Run the Workflow

```bash
node dist/index.js
```

The generated report is available at:

`reports/morning-report.md`

## Checkpoint Recovery Demonstration

The application saves workflow execution state in `.runtime/checkpoint.json`.

To trigger the controlled interruption test in PowerShell:

```powershell
$env:PULL_THE_PLUG_TEST="1"; node dist/index.js
```

Stop the process after the checkpoint message using `Ctrl+C`.

To resume:

```powershell
Remove-Item Env:PULL_THE_PLUG_TEST -ErrorAction SilentlyContinue
node dist/index.js
```

The workflow resumes using the previously saved checkpoint.

## Validation

The current local validation results include:

- 5 Jest test suites passed.
- 11 automated tests passed.
- TypeScript build passed.
- TypeScript type check passed.
- ESLint passed.
- Local statement coverage: 89.89%.
- Local line coverage: 90.81%.

SonarCloud CI quality analysis has also passed its Quality Gate in the previously verified run.

## Current Scope and Limitations

- The current SonarCloud client uses sample demo issues. Live SonarCloud issue retrieval is not implemented.
- Automatic code remediation is not implemented.
- Full Omega orchestration and Tirion coding-agent integration are not implemented.
- Six-hour unattended execution is outside the validated scope of this prototype.

## Safety

The current prototype does not automatically modify source code or merge changes. Any future automated remediation should be reviewed before merging.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE).