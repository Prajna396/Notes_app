export const SUBJECT_KEYWORDS: Record<string, string[]> = {
  dbms: ['database', 'sql', 'normalization', 'er diagram', 'transaction'],
  os: ['process', 'thread', 'deadlock', 'cpu', 'scheduling', 'memory'],
  cn: ['tcp', 'ip', 'routing', 'network', 'protocol'],
  dsa: ['array', 'stack', 'queue', 'tree', 'graph', 'algorithm'],
  adsa: ['avl', 'red black', 'b tree', 'hashing'],
  se: ['srs', 'uml', 'testing', 'agile', 'waterfall'],
  maths: ['equation', 'matrix', 'probability', 'calculus'],
  physics: ['force', 'velocity', 'acceleration', 'energy'],
  english: ['grammar', 'essay', 'comprehension']
};

export function predictSubject(
  extractedText: string,
  subjectCode: string
): boolean {
  const keywords = SUBJECT_KEYWORDS[subjectCode];

  if (!keywords) return false;

  const text = extractedText.toLowerCase();
  let matchCount = 0;

  keywords.forEach(keyword => {
    if (text.includes(keyword)) {
      matchCount++;
    }
  });

  // ✅ rule: minimum 3 keywords must match
  return matchCount >= 4;
}
