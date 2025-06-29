import { NextResponse } from 'next/server';
import { getAssessmentByVillageId } from '../../../../lib/assessmentDb.js';

export async function GET(request, { params }) {
  const { villageId } = params;
  const assessment = await getAssessmentByVillageId(villageId);
  if (assessment) {
    return NextResponse.json({ success: true, assessment });
  } else {
    return NextResponse.json({ success: false, message: 'Assessment not found' }, { status: 404 });
  }
} 