import * as fs from 'fs';
import * as path from 'path';

export function readCSV(filePath: string): Record<string, string>[] {
  const fullPath = path.resolve(filePath);
  const content = fs.readFileSync(fullPath, 'utf-8');
  const lines = content
    .trim()
    .split('\n')
    .map((l: string) => l.trim())
    .filter(Boolean);
  const headers = lines[0].split(',').map((h: string) => h.trim());
  return lines.slice(1).map((line: string) => {
    const cols: string[] = line.split(',').map((c: string) => c.trim());
    const row: Record<string, string> = {};
    headers.forEach((header: string, i: number) => {
      row[header] = cols[i] ?? '';
    });
    return row;
  });
}
