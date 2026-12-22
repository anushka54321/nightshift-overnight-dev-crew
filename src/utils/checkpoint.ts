import * as fs from 'fs';
import * as path from 'path';
import { SonarIssue } from './sonarClient';

export interface Checkpoint {
  runId: string;
  status: 'running' | 'completed' | 'failed';
  completedTasks: string[];
  pendingTasks: string[];
  updatedAt: string;
  issues?: SonarIssue[];
}

const checkpointDirectory = path.resolve('.runtime');
const checkpointPath = path.join(checkpointDirectory, 'checkpoint.json');

export function saveCheckpoint(checkpoint: Checkpoint): void {
  fs.mkdirSync(checkpointDirectory, { recursive: true });

  const temporaryPath = `${checkpointPath}.tmp`;

  fs.writeFileSync(
    temporaryPath,
    JSON.stringify(checkpoint, null, 2),
    'utf-8'
  );

  fs.renameSync(temporaryPath, checkpointPath);
}

export function loadCheckpoint(): Checkpoint | null {
  if (!fs.existsSync(checkpointPath)) {
    return null;
  }

  const content = fs.readFileSync(checkpointPath, 'utf-8');
  const cleanContent = content.replace(/^\uFEFF/, '');

  return JSON.parse(cleanContent) as Checkpoint;
}
