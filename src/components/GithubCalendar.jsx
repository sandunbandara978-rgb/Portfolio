import React, { useState } from 'react';
import { motion } from 'framer-motion';

// Mock generation of 53 weeks * 7 days of activity data
const generateActivityData = () => {
  const data = [];
  const today = new Date();
  const oneYearAgo = new Date();
  oneYearAgo.setDate(today.getDate() - 371); // ~53 weeks

  let currentDate = new Date(oneYearAgo);
  // Align start to the nearest past Sunday
  while (currentDate.getDay() !== 0) {
    currentDate.setDate(currentDate.getDate() - 1);
  }

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthLabels = [];
  let lastMonth = -1;

  for (let week = 0; week < 53; week++) {
    const weekDays = [];
    for (let day = 0; day < 7; day++) {
      // Simulate developer commit activity patterns
      const dayOfWeek = currentDate.getDay();
      let contributions = 0;

      // Higher commits on weekdays (Tue-Thu), lower on weekends
      const rand = Math.random();
      if (dayOfWeek >= 1 && dayOfWeek <= 5) {
        if (rand > 0.15) contributions = Math.floor(Math.random() * 8) + 1; // 1-8 commits
        if (rand > 0.85) contributions = Math.floor(Math.random() * 6) + 7; // 7-12 commits (high activity days)
      } else {
        if (rand > 0.7) contributions = Math.floor(Math.random() * 4); // 0-3 commits on weekends
      }

      // Check if date belongs to this week's start to print month labels
      if (day === 0) {
        const currentMonth = currentDate.getMonth();
        if (currentMonth !== lastMonth) {
          monthLabels.push({ index: week, name: months[currentMonth] });
          lastMonth = currentMonth;
        }
      }

      weekDays.push({
        date: new Date(currentDate),
        count: contributions,
      });

      currentDate.setDate(currentDate.getDate() + 1);
    }
    data.push(weekDays);
  }
  return { data, monthLabels };
};

const getLevelClass = (count) => {
  if (count === 0) return 'bg-slate-200 dark:bg-slate-800';
  if (count <= 3) return 'bg-emerald-250 dark:bg-emerald-950/70 text-emerald-100'; // light green
  if (count <= 6) return 'bg-emerald-400 dark:bg-emerald-800'; // medium light green
  if (count <= 9) return 'bg-emerald-600 dark:bg-emerald-600'; // medium dark green
  return 'bg-emerald-800 dark:bg-emerald-400'; // dark green
};

export default function GithubCalendar() {
  const { data, monthLabels } = generateActivityData();
  const [hoveredCell, setHoveredCell] = useState(null);

  // Total commits count calculation
  const totalCommits = data.reduce(
    (sum, week) => sum + week.reduce((wSum, day) => wSum + day.count, 0),
    0
  );

  return (
    <div className="glass-card p-6 md:p-8 rounded-2xl w-full border border-slate-200/50 dark:border-slate-800/50">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h4 className="text-lg font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
            <span>Open-Source Contributions</span>
          </h4>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Simulated daily commits & repository contributions in the past year
          </p>
        </div>
        <div className="flex gap-4 text-sm">
          <div className="text-center bg-slate-100 dark:bg-slate-800/50 px-3 py-1.5 rounded-lg">
            <span className="block text-xs text-slate-400 font-semibold uppercase">Total Commits</span>
            <span className="font-bold text-blue-600 dark:text-teal-400">{totalCommits}</span>
          </div>
          <div className="text-center bg-slate-100 dark:bg-slate-800/50 px-3 py-1.5 rounded-lg">
            <span className="block text-xs text-slate-400 font-semibold uppercase">Max Streak</span>
            <span className="font-bold text-blue-600 dark:text-teal-400">42 Days</span>
          </div>
        </div>
      </div>

      {/* Grid Container */}
      <div className="relative w-full overflow-x-auto pb-2 scrollbar-thin">
        <div className="min-w-[700px] flex flex-col">
          {/* Month Labels */}
          <div className="flex text-xs text-slate-400 h-5 relative pl-7 mb-1">
            {monthLabels.map((lbl, idx) => (
              <span
                key={idx}
                className="absolute"
                style={{ left: `${lbl.index * 13 + 28}px` }}
              >
                {lbl.name}
              </span>
            ))}
          </div>

          <div className="flex">
            {/* Days of Week Column Labels */}
            <div className="flex flex-col justify-between text-[10px] text-slate-400 w-7 pr-2 h-[90px] pt-1">
              <span>Mon</span>
              <span>Wed</span>
              <span>Fri</span>
            </div>

            {/* Contribution Cells */}
            <div className="flex gap-[3px]">
              {data.map((week, weekIdx) => (
                <div key={weekIdx} className="flex flex-col gap-[3px]">
                  {week.map((day, dayIdx) => {
                    const cellKey = `${weekIdx}-${dayIdx}`;
                    return (
                      <div
                        key={cellKey}
                        onMouseEnter={(e) => {
                          const rect = e.currentTarget.getBoundingClientRect();
                          setHoveredCell({
                            key: cellKey,
                            count: day.count,
                            date: day.date,
                            x: rect.left + window.scrollX + rect.width / 2,
                            y: rect.top + window.scrollY - 38,
                          });
                        }}
                        onMouseLeave={() => setHoveredCell(null)}
                        className={`w-[10px] h-[10px] rounded-[1.5px] transition-colors duration-150 cursor-pointer ${getLevelClass(
                          day.count
                        )}`}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Grid Legend Footer */}
      <div className="flex justify-between items-center mt-4 text-xs text-slate-400">
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-blue-600 dark:hover:text-teal-400 font-semibold flex items-center gap-1 transition-colors"
        >
          View GitHub Profile &rarr;
        </a>
        <div className="flex items-center gap-1.5">
          <span>Less</span>
          <div className="w-[10px] h-[10px] rounded-[1.5px] bg-slate-200 dark:bg-slate-800" />
          <div className="w-[10px] h-[10px] rounded-[1.5px] bg-emerald-200 dark:bg-emerald-950/60" />
          <div className="w-[10px] h-[10px] rounded-[1.5px] bg-emerald-400 dark:bg-emerald-800" />
          <div className="w-[10px] h-[10px] rounded-[1.5px] bg-emerald-600 dark:bg-emerald-600" />
          <div className="w-[10px] h-[10px] rounded-[1.5px] bg-emerald-800 dark:bg-emerald-400" />
          <span>More</span>
        </div>
      </div>

      {/* Floating Tooltip */}
      {hoveredCell && (
        <div
          className="absolute z-30 pointer-events-none bg-slate-900 text-white text-[11px] px-2.5 py-1.5 rounded-lg shadow-md -translate-x-1/2 flex flex-col items-center border border-slate-700/50"
          style={{
            left: `${hoveredCell.x}px`,
            top: `${hoveredCell.y}px`,
          }}
        >
          <span className="font-bold">
            {hoveredCell.count === 0 ? 'No' : hoveredCell.count} contribution
            {hoveredCell.count !== 1 ? 's' : ''}
          </span>
          <span className="text-slate-400 text-[9px] mt-0.5">
            {hoveredCell.date.toLocaleDateString(undefined, {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })}
          </span>
          {/* Arrow */}
          <div className="w-2 h-2 bg-slate-900 border-r border-b border-slate-700/50 rotate-45 absolute -bottom-1 left-1/2 -translate-x-1/2" />
        </div>
      )}
    </div>
  );
}
