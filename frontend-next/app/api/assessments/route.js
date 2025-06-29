import { NextResponse } from 'next/server';
import { addAssessment, getAllAssessments } from '../../../lib/assessmentDb.js';

export async function GET() {
  const assessments = await getAllAssessments();
  return NextResponse.json({ success: true, assessments });
}

export async function POST(request) {
  try {
    const { villageId, answers } = await request.json();
    if (!villageId || !answers) {
      return NextResponse.json({ success: false, message: 'villageId and answers required' }, { status: 400 });
    }
    const result = await addAssessment(villageId, answers);
    if (result.success) {
      return NextResponse.json({ success: true });
    } else {
      return NextResponse.json({ success: false, message: result.message }, { status: 500 });
    }
  } catch (error) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
} 