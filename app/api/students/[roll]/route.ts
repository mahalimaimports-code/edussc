import { getStudentByRoll } from '@/lib/students';
import { NextResponse } from 'next/server';

export async function GET(
  _: Request,
  {
    params
  }: {
    params: {
      roll: string;
    };
  }
) {
  const student = getStudentByRoll(params.roll);

  return NextResponse.json({
    found: Boolean(student)
  });
}
