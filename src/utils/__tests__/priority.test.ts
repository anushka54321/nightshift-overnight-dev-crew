import { prioritizeIssues } from '../priority';
import { SonarIssue } from '../sonarClient';

describe('prioritizeIssues', () => {
  const issues: SonarIssue[] = [
    {
      id: '1',
      severity: 'MINOR',
      type: 'CODE_SMELL',
      message: 'Minor issue',
      component: 'src/a.ts',
    },
    {
      id: '2',
      severity: 'CRITICAL',
      type: 'BUG',
      message: 'Critical bug',
      component: 'src/b.ts',
    },
    {
      id: '3',
      severity: 'CRITICAL',
      type: 'VULNERABILITY',
      message: 'Critical vulnerability',
      component: 'src/c.ts',
    },
  ];

  it('should sort issues by severity and then type', () => {
    const result = prioritizeIssues(issues);

    expect(result.map((issue) => issue.id)).toEqual(['3', '2', '1']);
  });

  it('should not modify the original issues array', () => {
    const original = [...issues];

    prioritizeIssues(issues);

    expect(issues).toEqual(original);
  });
});
