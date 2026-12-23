
import * as fs from 'fs';
import * as path from 'path';

import { SonarCloudClient, SonarIssue } from './utils/sonarClient';
import { prioritizeIssues } from './utils/priority';
import { saveCheckpoint, loadCheckpoint, Checkpoint } from './utils/checkpoint';
import { generateMorningReport } from './reports/morningReport';

export async function main(): Promise<void> {
  const previousCheckpoint = loadCheckpoint();

  const checkpoint: Checkpoint =
    previousCheckpoint && previousCheckpoint.status !== 'completed'
      ? previousCheckpoint
      : {
          runId: `run-${Date.now()}`,
          status: 'running',
          completedTasks: [],
          pendingTasks: ['scan', 'prioritize', 'generate-report'],
          updatedAt: new Date().toISOString(),
        };

  checkpoint.status = 'running';

  const updateCheckpoint = (): void => {
    checkpoint.pendingTasks = [
      'scan',
      'prioritize',
      'generate-report',
    ].filter((task) => !checkpoint.completedTasks.includes(task));

    checkpoint.updatedAt = new Date().toISOString();
    saveCheckpoint(checkpoint);
  };

  try {
    console.log(`Starting run: ${checkpoint.runId}`);

    let issues: SonarIssue[] = checkpoint.issues ?? [];

    if (!checkpoint.completedTasks.includes('scan') || !checkpoint.issues) {
      console.log('Scanning for issues...');

      const client = new SonarCloudClient(true);
      issues = await client.fetchIssues();

      checkpoint.issues = issues;
      if (!checkpoint.completedTasks.includes('scan')) {
        checkpoint.completedTasks.push('scan');
      }
      updateCheckpoint();
      if (process.env.PULL_THE_PLUG_TEST === '1') {
         console.log('Pull-the-plug test: checkpoint saved. Stop the process now!');
         await new Promise((resolve) => setTimeout(resolve, 30000));
      }
    } else {
      console.log('Resuming: previous scan already completed.');
    }

    console.log('Prioritizing issues...');
    const prioritizedIssues = prioritizeIssues(issues);

    if (!checkpoint.completedTasks.includes('prioritize')) {
      checkpoint.completedTasks.push('prioritize');
      updateCheckpoint();
    }

    if (!checkpoint.completedTasks.includes('generate-report')) {
      console.log('Generating morning report...');

      const reportCheckpoint: Checkpoint = {
        ...checkpoint,
        status: 'completed',
        completedTasks: [...checkpoint.completedTasks, 'generate-report'],
        pendingTasks: [],
        updatedAt: new Date().toISOString(),
      };

      const report = generateMorningReport(
        prioritizedIssues,
        reportCheckpoint
      );

      const reportDirectory = path.resolve('reports');
      fs.mkdirSync(reportDirectory, { recursive: true });

      fs.writeFileSync(
        path.join(reportDirectory, 'morning-report.md'),
        report,
        'utf-8'
      );

      checkpoint.completedTasks.push('generate-report');
    }

    checkpoint.status = 'completed';
    updateCheckpoint();

    console.log('Workflow completed successfully.');
    console.log(`Issues found: ${issues.length}`);
    console.log('Report saved to reports/morning-report.md');
  } catch (error: unknown) {
    checkpoint.status = 'failed';
    updateCheckpoint();

    console.error(
      'Workflow failed:',
      error instanceof Error ? error.message : String(error)
    );

    process.exitCode = 1;
  }
}
if (require.main == module){
void main().catch((error: unknown) => {
  console.error(
    'Fatal workflow error:',
    error instanceof Error ? error.message : String(error)
  );

  process.exitCode = 1;
 });
}