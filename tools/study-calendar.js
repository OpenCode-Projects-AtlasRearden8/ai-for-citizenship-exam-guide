#!/usr/bin/env node
"use strict";

const fs = require("node:fs");
const path = require("node:path");

const WEEK_FOCUS = [
  {
    title: "Set up and learn the principles",
    detail: "Read Start Here. Download the official USCIS question bank. Print this calendar and set up one paper folder."
  },
  {
    title: "Government: the three branches",
    detail: "Learn how Congress, the president, and the courts share power. Say each answer out loud."
  },
  {
    title: "Rights, responsibilities, and the N-400",
    detail: "Review voting, taxes, and the Oath of Allegiance. Check your N-400 document list."
  },
  {
    title: "Early American history",
    detail: "Study the Declaration of Independence, the Constitution, and the founding documents."
  },
  {
    title: "The 1800s and the Civil War",
    detail: "Practice the Louisiana Purchase, the Civil War, and the 14th and 15th Amendments."
  },
  {
    title: "The 1900s to today",
    detail: "Review the World Wars, the Cold War, the civil rights movement, and recent history."
  },
  {
    title: "Symbols, holidays, and speaking",
    detail: "Mix civics cards with a full mock interview. Practice slow, complete sentences."
  },
  {
    title: "Final review and interview logistics",
    detail: "Review your hardest cards, confirm your documents, and practice the first five minutes of the interview."
  }
];

const DAILY_TASKS = [
  "Read one manual section and underline three unclear words.",
  "Review 10 civics cards out loud, then hide the answers and try again.",
  "Answer five speaking prompts in complete sentences.",
  "Update the N-400 folder, travel log, or work history.",
  "Take a 10-question mixed check and write down every miss."
];

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function parseDate(value) {
  if (typeof value !== "string" || !DATE_PATTERN.test(value)) {
    throw new Error("start date must use YYYY-MM-DD, for example 2026-01-05");
  }
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    throw new Error("start date is not a real calendar date");
  }
  return date;
}

function formatDate(date) {
  return date.toISOString().slice(0, 10);
}

function addDays(date, days) {
  const copy = new Date(date.getTime());
  copy.setUTCDate(copy.getUTCDate() + days);
  return copy;
}

function assertInteger(value, name, min, max) {
  if (!Number.isInteger(value) || value < min || value > max) {
    throw new Error(`${name} must be a whole number from ${min} to ${max}`);
  }
}

function buildCalendar(options = {}) {
  const weeks = options.weeks === undefined ? 8 : options.weeks;
  const daysPerWeek = options.daysPerWeek === undefined ? 5 : options.daysPerWeek;
  const minutes = options.minutes === undefined ? 25 : options.minutes;
  const startDate = options.startDate === undefined ? formatDate(new Date()) : options.startDate;

  assertInteger(weeks, "weeks", 1, 52);
  assertInteger(daysPerWeek, "days per week", 1, 7);
  assertInteger(minutes, "minutes", 5, 240);

  const start = parseDate(startDate);
  const sessions = [];

  for (let weekIndex = 0; weekIndex < weeks; weekIndex += 1) {
    const focus = WEEK_FOCUS[weekIndex % WEEK_FOCUS.length];
    for (let dayIndex = 0; dayIndex < 7; dayIndex += 1) {
      const study = dayIndex < daysPerWeek;
      sessions.push({
        week: weekIndex + 1,
        day: dayIndex + 1,
        date: formatDate(addDays(start, weekIndex * 7 + dayIndex)),
        study,
        minutes: study ? minutes : 0,
        focus: focus.title,
        detail: focus.detail,
        task: study
          ? DAILY_TASKS[dayIndex % DAILY_TASKS.length]
          : "Rest or catch up. Rest is part of the plan."
      });
    }
  }

  const totalStudyMinutes = weeks * daysPerWeek * minutes;

  return {
    weeks,
    daysPerWeek,
    minutes,
    startDate: formatDate(start),
    sessions,
    totalStudyMinutes,
    totalStudyHours: Math.round((totalStudyMinutes / 60) * 10) / 10
  };
}

function formatCalendarMarkdown(calendar) {
  const weekWord = calendar.weeks === 1 ? "week" : "weeks";
  const dayWord = calendar.daysPerWeek === 1 ? "study day" : "study days";
  const minuteWord = calendar.minutes === 1 ? "minute" : "minutes";
  const hourWord = calendar.totalStudyHours === 1 ? "hour" : "hours";
  const lines = [
    "# Citizenship Study Calendar",
    "",
    `Start date: ${calendar.startDate}`,
    `Plan: ${calendar.weeks} ${weekWord}, ${calendar.daysPerWeek} ${dayWord} per week, ${calendar.minutes} ${minuteWord} per session.`,
    `Total planned study: ${calendar.totalStudyHours} ${hourWord}.`,
    "",
    "How to use this calendar:",
    "",
    "- Print it or keep it on your phone.",
    "- Check the box after each study session.",
    "- A missed day is not a failure. Use the rest day to catch up, or move the session to the next day.",
    "- On low-energy days, do only five minutes. Five minutes still counts.",
    "- Check every civics answer against the official USCIS materials linked in the manual.",
    "",
    "Official study materials: https://www.uscis.gov/citizenship",
    "",
    "This calendar is educational and is not legal advice.",
    ""
  ];

  for (let week = 1; week <= calendar.weeks; week += 1) {
    const weekSessions = calendar.sessions.filter((session) => session.week === week);
    const focus = weekSessions[0];
    lines.push(`## Week ${week} - ${focus.focus}`);
    lines.push("");
    lines.push(focus.detail);
    lines.push("");
    lines.push("| Day | Date | Done | Task | Minutes |");
    lines.push("| --- | --- | --- | --- | --- |");
    for (const session of weekSessions) {
      const done = session.study ? "[ ]" : "Rest";
      lines.push(
        `| ${session.day} | ${session.date} | ${done} | ${session.task} | ${session.minutes} |`
      );
    }
    lines.push("");
  }

  return `${lines.join("\n")}\n`;
}

function parseArgs(argv) {
  const options = { weeks: 8, daysPerWeek: 5, minutes: 25 };
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === "--help" || arg === "-h") {
      options.help = true;
    } else if (arg === "--weeks") {
      options.weeks = Number(argv[++index]);
    } else if (arg === "--days") {
      options.daysPerWeek = Number(argv[++index]);
    } else if (arg === "--minutes") {
      options.minutes = Number(argv[++index]);
    } else if (arg === "--start") {
      options.startDate = argv[++index];
    } else if (arg === "--output" || arg === "-o") {
      options.output = argv[++index];
    } else {
      throw new Error(`unknown option: ${arg}`);
    }
  }
  return options;
}

function printHelp() {
  process.stdout.write(
    [
      "Citizenship study calendar generator",
      "",
      "Usage:",
      "  node tools/study-calendar.js [options]",
      "",
      "Options:",
      "  --weeks <1-52>       number of weeks (default: 8)",
      "  --days <1-7>         study days per week (default: 5)",
      "  --minutes <5-240>    minutes per study session (default: 25)",
      "  --start <YYYY-MM-DD> first day of the plan (default: today)",
      "  --output, -o <file>  write the calendar to a Markdown file",
      "  --help, -h           show this help",
      "",
      "Example:",
      "  node tools/study-calendar.js --start 2026-01-05 --output my-calendar.md",
      ""
    ].join("\n")
  );
}

function main() {
  try {
    const options = parseArgs(process.argv.slice(2));
    if (options.help) {
      printHelp();
      return;
    }
    const calendar = buildCalendar(options);
    const markdown = formatCalendarMarkdown(calendar);
    if (options.output) {
      const target = path.resolve(process.cwd(), options.output);
      fs.writeFileSync(target, markdown, "utf8");
      process.stdout.write(`Wrote ${target}\n`);
    } else {
      process.stdout.write(markdown);
    }
  } catch (error) {
    process.stderr.write(`Error: ${error.message}\n`);
    process.exitCode = 1;
  }
}

if (require.main === module) {
  main();
}

module.exports = {
  WEEK_FOCUS,
  DAILY_TASKS,
  parseDate,
  formatDate,
  addDays,
  buildCalendar,
  formatCalendarMarkdown,
  parseArgs
};
