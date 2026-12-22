import { SonarCloudClient, SonarIssue } from '../sonarClient';

describe('SonarCloudClient', () => {
  it('should fetch demo issues in demo mode', async () => {
    const client = new SonarCloudClient(true); // Enable demo mode
    const issues = await client.fetchIssues();

    expect(Array.isArray(issues)).toBe(true);
    expect(issues.length).toBe(3);

    const criticalIssue: SonarIssue | undefined = issues.find(
      (issue) => issue.severity === 'CRITICAL'
    );
    expect(criticalIssue).toBeDefined();
    expect(criticalIssue?.message).toBe('Null pointer dereference');
  });

  it('should throw an error when not in demo mode', async () => {
    const client = new SonarCloudClient(false); // Disable demo mode
    
    await expect(client.fetchIssues()).rejects.toThrow(
      'Real SonarCloud API integration is not implemented.'
    );
  });
});