import * as fs from 'fs';
import * as path from 'path';
import { saveCheckpoint, loadCheckpoint, Checkpoint } from '../checkpoint';

describe('Checkpoint System', () => {
  const checkpointPath = path.resolve('.runtime/checkpoint.json');

  const sampleCheckpoint: Checkpoint = {
    runId: 'test-run-001',
    status: 'running',
    completedTasks: ['scan'],
    pendingTasks: ['prioritize', 'report'],
    updatedAt: '2026-12-22T12:00:00.000Z',
  };

  beforeEach(() => {
    fs.rmSync(path.resolve('.runtime'), { recursive: true, force: true });
  });

  afterAll(() => {
    fs.rmSync(path.resolve('.runtime'), { recursive: true, force: true });
  });

  it('should return null when no checkpoint exists', () => {
    expect(loadCheckpoint()).toBeNull();
  });

  it('should save and load checkpoint data', () => {
    saveCheckpoint(sampleCheckpoint);

    expect(fs.existsSync(checkpointPath)).toBe(true);
    expect(loadCheckpoint()).toEqual(sampleCheckpoint);
  });
});
