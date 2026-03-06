import studentsRaw from '@/data/students.json';

export type Student = {
  name: string;
  rollNumber: string;
  email: string;
};

const students = studentsRaw as Student[];

export function getStudentByRoll(roll: string): Student | null {
  return students.find((student) => student.rollNumber === roll) ?? null;
}

export function isValidPart(part: string): part is 'parta' | 'partb' | 'partc' | 'partd' {
  return ['parta', 'partb', 'partc', 'partd'].includes(part);
}
