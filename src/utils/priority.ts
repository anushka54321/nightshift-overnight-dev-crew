import { SonarIssue } from './sonarClient';

const severityRank: Record<string, number> = {
  BLOCKER: 5,
  CRITICAL: 4,
  MAJOR: 3,
  MINOR: 2,
  INFO: 1,
};

const typeRank: Record<string, number> = {
  VULNERABILITY: 3,
  BUG: 2,
  CODE_SMELL: 1,
};

export function prioritizeIssues(issues: SonarIssue[]): SonarIssue[] {
  return [...issues].sort((a, b) => {
    const severityDifference =
      (severityRank[b.severity.toUpperCase()] ?? 0) -
      (severityRank[a.severity.toUpperCase()] ?? 0);

    if (severityDifference !== 0) {
      return severityDifference;
    }

    return (typeRank[b.type.toUpperCase()] ?? 0) -
      (typeRank[a.type.toUpperCase()] ?? 0);
  });
}
