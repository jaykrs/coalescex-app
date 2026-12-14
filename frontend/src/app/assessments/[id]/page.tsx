"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api-client";
import { QuestionRenderer } from "@/components/QuestionRenderer";
import type { Assessment } from "@/types";

interface SubmitResult {
  submission: { score: number; maxScore: number; passed: boolean };
  percent: number;
}

export default function AssessmentPage() {
  // Route param is the lessonId (see course view page)
  const { id: lessonId } = useParams<{ id: string }>();
  const router = useRouter();
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  const [result, setResult] = useState<SubmitResult | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { data: assessmentId } = useQuery({
    queryKey: ["assessment-id", lessonId],
    queryFn: async () =>
      (await api.get<{ assessmentId: string }>(`/assessments/by-lesson/${lessonId}`)).data.assessmentId,
  });

  const { data: assessment, isLoading } = useQuery({
    queryKey: ["assessment", assessmentId],
    queryFn: async () => (await api.get<{ assessment: Assessment }>(`/assessments/${assessmentId}`)).data.assessment,
    enabled: !!assessmentId,
  });

  async function handleSubmit() {
    if (!assessmentId) return;
    setError(null);
    setSubmitting(true);
    try {
      const { data } = await api.post<SubmitResult>(`/assessments/${assessmentId}/submit`, { answers });
      setResult(data);
    } catch (e: any) {
      setError(e?.response?.data?.error?.message ?? "Could not submit assessment.");
    } finally {
      setSubmitting(false);
    }
  }

  if (isLoading || !assessment) return <p className="text-[#475569] py-12 text-center">Loading assessment…</p>;

  if (result) {
    return (
      <div className="mx-auto max-w-lg px-4 py-12 text-center">
        <div className="rounded-[16px] border border-[#E2E8F0] bg-white p-8">
          <h1 className="text-3xl font-extrabold text-[#14213D]">
            {result.submission.passed ? "You passed 🎉" : "Not quite there yet"}
          </h1>
          <p className="mt-3 text-[#475569]">
            Score: {result.submission.score} / {result.submission.maxScore} ({result.percent}%) — pass mark{" "}
            {assessment.passPercent}%
          </p>
          <button
            onClick={() => router.back()}
            className="mt-6 rounded-[10px] bg-[#5546D7] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#4638C2] transition-colors cursor-pointer"
          >
            Back to course
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <div className="rounded-[16px] border border-[#E2E8F0] bg-white p-6 sm:p-8">
        <h1 className="mb-2 text-2xl font-extrabold text-[#14213D]">{assessment.title}</h1>
        <p className="mb-6 text-sm text-[#475569]">Pass mark: {assessment.passPercent}%</p>

        <div className="space-y-8">
          {assessment.questions.map((q, i) => (
            <div key={q.id}>
              <p className="mb-3 font-semibold text-[#14213D]">
                {i + 1}. {q.prompt}
              </p>
              <QuestionRenderer
                question={q}
                value={answers[q.id]}
                onChange={(value) => setAnswers((prev) => ({ ...prev, [q.id]: value }))}
              />
            </div>
          ))}
        </div>

        {error && <p className="mt-4 text-sm font-medium text-[#A5251B]">{error}</p>}

        <button
          onClick={handleSubmit}
          disabled={submitting}
          className="mt-8 w-full rounded-[10px] bg-[#5546D7] py-3 text-sm font-semibold text-white hover:bg-[#4638C2] disabled:opacity-50 transition-colors cursor-pointer"
        >
          {submitting ? "Submitting…" : "Submit assessment"}
        </button>
      </div>
    </div>
  );
}
