
import { main } from '../index';
import { SonarCloudClient } from '../utils/sonarClient';
import {
  loadCheckpoint,
  saveCheckpoint,
} from '../utils/checkpoint';

jest.mock('../utils/sonarClient', () => ({
  SonarCloudClient: jest.fn().mockImplementation(() => ({
    fetchIssues: jest.fn().mockResolvedValue([
      {
        id: 'test-1',
        severity: 'CRITICAL',
        type: 'BUG',
        message: 'Test issue',
        component: 'src/test.ts',
      },
    ]),
  })),
}));

jest.mock('../utils/checkpoint', () => ({
  loadCheckpoint: jest.fn(),
  saveCheckpoint: jest.fn(),
}));

describe('Main workflow', () => {
  const originalLog = console.log;
  const originalError = console.error;
  const originalExitCode = process.exitCode;

  beforeEach(() => {
    jest.clearAllMocks();
    console.log = jest.fn();
    console.error = jest.fn();
    process.exitCode = 0;
    delete process.env.PULL_THE_PLUG_TEST;
  });

  afterAll(() => {
    console.log = originalLog;
    console.error = originalError;
    process.exitCode = originalExitCode;
    delete process.env.PULL_THE_PLUG_TEST;
  });

  it('runs scan, prioritization and report generation', async () => {
    (loadCheckpoint as jest.Mock).mockReturnValue(null);

    await main();

    expect(SonarCloudClient).toHaveBeenCalledWith(true);
    expect(saveCheckpoint).toHaveBeenCalled();
    expect(console.log).toHaveBeenCalledWith(
      'Workflow completed successfully.'
    );
    expect(process.exitCode).toBe(0);
  });

  it('resumes when scan is already completed', async () => {
    (loadCheckpoint as jest.Mock).mockReturnValue({
      runId: 'existing-run',
      status: 'running',
      completedTasks: ['scan'],
      pendingTasks: ['prioritize', 'generate-report'],
      updatedAt: new Date().toISOString(),
      issues: [
        {
          id: 'test-1',
          severity: 'CRITICAL',
          type: 'BUG',
          message: 'Test issue',
          component: 'src/test.ts',
        },
      ],
    });

    await main();

    expect(SonarCloudClient).not.toHaveBeenCalled();
    expect(console.log).toHaveBeenCalledWith(
      'Resuming: previous scan already completed.'
    );
  });
});
