'use client';

import { useState } from 'react';
import { aiAlerts, aiRecommendations } from '../../../lib/admin-data';

export default function AICopilotPage() {
  const [question, setQuestion] = useState('');
  const [response, setResponse] = useState('Ask something to get AI insights...');

  function handleAsk() {
    const q = question.trim().toLowerCase();

    if (!q) {
      setResponse('Please type a question first.');
      return;
    }

    if (q.includes('cancel')) {
      setResponse(
        'Ride cancellations are increasing in downtown. Suggested improvement: show ETA before confirmation and simplify the pickup flow.'
      );
    } else if (q.includes('payment')) {
      setResponse(
        'Payment disputes are rising. Suggested improvement: use rider-paid plus driver-confirmed two-step payment verification.'
      );
    } else if (q.includes('driver')) {
      setResponse(
        'Some drivers show low rating trends. Suggested improvement: review driver performance, add stronger verification, and flag risky drivers.'
      );
    } else if (q.includes('complaint')) {
      setResponse(
        'Complaints need faster handling. Suggested improvement: auto-prioritize safety complaints and route repeated issues directly to admin review.'
      );
    } else if (q.includes('ride')) {
      setResponse(
        'Ride monitoring suggests some demand and cancellation issues. Suggested improvement: improve ride matching and show more accurate wait times.'
      );
    } else {
      setResponse(
        'I can help with drivers, rides, payments, complaints, cancellations, and risk insights. Try asking a more specific question.'
      );
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">AI Copilot</h1>
        <p className="text-slate-500">
          Smart admin assistant for insights, alerts, and recommendations.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border bg-white p-5 shadow-sm lg:col-span-2">
          <h2 className="text-lg font-semibold">Ask AI Copilot</h2>
          <p className="mt-2 text-sm text-slate-500">
            Ask anything about riders, drivers, rides, payments, complaints, and risks.
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setQuestion('Show payment disputes');
                setResponse(
                  'Payment disputes increased this week. Suggested improvement: add two-step rider and driver confirmation.'
                );
              }}
              className="rounded-full border px-3 py-2 text-sm"
            >
              Show payment disputes
            </button>

            <button
              type="button"
              onClick={() => {
                setQuestion('Pending driver approvals');
                setResponse(
                  'There are pending driver approvals. Suggested improvement: speed up verification and document review.'
                );
              }}
              className="rounded-full border px-3 py-2 text-sm"
            >
              Pending driver approvals
            </button>

            <button
              type="button"
              onClick={() => {
                setQuestion('Risky drivers');
                setResponse(
                  'Some drivers may need review based on ratings and complaint patterns. Suggested improvement: add driver risk scoring.'
                );
              }}
              className="rounded-full border px-3 py-2 text-sm"
            >
              Risky drivers
            </button>

            <button
              type="button"
              onClick={() => {
                setQuestion('Why are rides cancelled?');
                setResponse(
                  'Ride cancellations are increasing in some areas. Suggested improvement: show ETA before confirmation and improve pickup accuracy.'
                );
              }}
              className="rounded-full border px-3 py-2 text-sm"
            >
              Why are rides cancelled?
            </button>
          </div>

          <div className="mt-4 rounded-xl bg-slate-50 p-4">
            <p className="font-medium">AI Response</p>
            <p className="mt-2 text-sm text-slate-600">{response}</p>
          </div>

          <form
            className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-[1fr_auto]"
            onSubmit={(e) => {
              e.preventDefault();
              handleAsk();
            }}
          >
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Type your question..."
              className="w-full rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-slate-200"
            />

            <button
              type="submit"
              className="w-full rounded-xl bg-black px-6 py-3 font-semibold text-white sm:w-auto"
            >
              Send
            </button>
          </form>
        </div>

        <div className="rounded-2xl border bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold">Quick AI Alerts</h2>
          <div className="mt-4 space-y-3">
            {aiAlerts.map((alert) => (
              <div
                key={alert}
                className="rounded-xl bg-slate-50 p-3 text-sm text-slate-700"
              >
                {alert}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold">Recommendations</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {aiRecommendations.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-semibold">{item.title}</h3>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs">
                  {item.confidence}
                </span>
              </div>

              <p className="mt-3 text-sm text-slate-600">
                <span className="font-medium text-slate-800">Issue:</span>{' '}
                {item.issue}
              </p>

              <p className="mt-2 text-sm text-slate-600">
                <span className="font-medium text-slate-800">Evidence:</span>{' '}
                {item.evidence}
              </p>

              <p className="mt-2 text-sm text-slate-600">
                <span className="font-medium text-slate-800">Suggestion:</span>{' '}
                {item.suggestion}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  className="rounded-lg border px-3 py-2 text-sm"
                >
                  Review
                </button>
                <button
                  type="button"
                  className="rounded-lg border px-3 py-2 text-sm"
                >
                  Approve
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}