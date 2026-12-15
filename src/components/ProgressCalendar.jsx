import React, { useState, useEffect } from 'react';
import { CheckCircle2, Circle, Flame, Calendar as CalendarIcon } from 'lucide-react';

const STORAGE_KEY = 'cleaneat_progress_calendar_v1';

function getTodayISO() {
  return new Date().toISOString().slice(0, 10);
}

function getLast14Days() {
  const days = [];
  const today = new Date();
  for (let i = 13; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    days.push({
      iso: d.toISOString().slice(0, 10),
      label: d.toLocaleDateString('en-US', { weekday: 'short' }),
      dayNum: d.getDate(),
    });
  }
  return days;
}

export default function ProgressCalendar() {
  const [completedDates, setCompletedDates] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedDates));
    } catch {
      // ignore storage quota errors
    }
  }, [completedDates]);

  const toggleDate = (iso) => {
    setCompletedDates((prev) => ({
      ...prev,
      [iso]: !prev[iso],
    }));
  };

  const days = getLast14Days();
  const completedCount = days.filter((d) => completedDates[d.iso]).length;

  // Calculate current streak ending today or yesterday
  let streak = 0;
  for (let i = days.length - 1; i >= 0; i--) {
    if (completedDates[days[i].iso]) {
      streak++;
    } else if (i < days.length - 1) {
      break;
    }
  }

  const todayIso = getTodayISO();

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
            <CalendarIcon className="w-5 h-5 text-emerald-600" />
            Goal Progress Calendar
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Tap any day to tick off when you hit your calorie &amp; meal goal.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 bg-amber-50 text-amber-700 px-3 py-1.5 rounded-xl text-xs font-bold border border-amber-200/60">
            <Flame className="w-4 h-4 text-amber-500" />
            {streak} Day Streak
          </div>
          <div className="bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-xl text-xs font-bold border border-emerald-200/60">
            {completedCount}/14 Days Done
          </div>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2">
        {days.map((d) => {
          const done = !!completedDates[d.iso];
          const isToday = d.iso === todayIso;
          return (
            <button
              key={d.iso}
              type="button"
              onClick={() => toggleDate(d.iso)}
              className={`flex flex-col items-center justify-center p-2.5 rounded-xl border transition-all ${
                done
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                  : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
              } ${isToday ? 'ring-2 ring-emerald-500/40' : ''}`}
            >
              <span className="text-[10px] font-bold uppercase">{d.label}</span>
              <span className="text-sm font-extrabold my-0.5">{d.dayNum}</span>
              {done ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              ) : (
                <Circle className="w-4 h-4 text-slate-300" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
