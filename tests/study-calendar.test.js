"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");

const {
  buildCalendar,
  formatCalendarMarkdown,
  parseDate,
  formatDate,
  addDays,
  parseArgs
} = require("../tools/study-calendar.js");

test("default plan has 8 weeks and 40 study sessions", () => {
  const calendar = buildCalendar({ startDate: "2026-01-05" });
  assert.equal(calendar.sessions.length, 56);
  assert.equal(calendar.sessions.filter((session) => session.study).length, 40);
  assert.equal(calendar.totalStudyMinutes, 1000);
  assert.equal(calendar.totalStudyHours, 16.7);
});

test("sessions begin on the start date and advance one day at a time", () => {
  const calendar = buildCalendar({ startDate: "2026-01-05" });
  assert.equal(calendar.sessions[0].date, "2026-01-05");
  assert.equal(calendar.sessions[6].date, "2026-01-11");
  assert.equal(calendar.sessions[7].date, "2026-01-12");
  assert.equal(calendar.sessions[7].week, 2);
  assert.equal(calendar.sessions[7].day, 1);
});

test("rest days carry no study minutes", () => {
  const calendar = buildCalendar({ startDate: "2026-01-05", daysPerWeek: 5, minutes: 25 });
  const restDays = calendar.sessions.filter((session) => !session.study);
  assert.equal(restDays.length, 16);
  assert.ok(restDays.every((session) => session.minutes === 0));
  assert.ok(restDays.every((session) => session.task.includes("Rest or catch up")));
});

test("seven study days per week makes every session a study session", () => {
  const calendar = buildCalendar({
    weeks: 2,
    daysPerWeek: 7,
    minutes: 20,
    startDate: "2026-03-02"
  });
  assert.equal(calendar.sessions.length, 14);
  assert.ok(calendar.sessions.every((session) => session.study));
  assert.equal(calendar.totalStudyMinutes, 280);
});

test("custom week and minute settings are respected", () => {
  const calendar = buildCalendar({
    weeks: 4,
    daysPerWeek: 3,
    minutes: 40,
    startDate: "2026-04-01"
  });
  assert.equal(calendar.sessions.length, 28);
  assert.equal(calendar.sessions.filter((session) => session.study).length, 12);
  assert.equal(calendar.totalStudyMinutes, 480);
  assert.equal(calendar.totalStudyHours, 8);
});

test("invalid settings produce clear errors", () => {
  assert.throws(() => buildCalendar({ weeks: 0 }), /weeks must be a whole number/);
  assert.throws(() => buildCalendar({ daysPerWeek: 8 }), /days per week must be a whole number/);
  assert.throws(() => buildCalendar({ minutes: 4 }), /minutes must be a whole number/);
  assert.throws(() => buildCalendar({ startDate: "2026-02-30" }), /not a real calendar date/);
  assert.throws(() => buildCalendar({ startDate: "01/05/2026" }), /must use YYYY-MM-DD/);
});

test("date helpers work in UTC", () => {
  const date = parseDate("2026-12-31");
  assert.equal(formatDate(date), "2026-12-31");
  assert.equal(formatDate(addDays(date, 1)), "2027-01-01");
  assert.equal(formatDate(addDays(date, -1)), "2026-12-30");
});

test("markdown calendar is printable and includes every week", () => {
  const calendar = buildCalendar({ startDate: "2026-01-05" });
  const markdown = formatCalendarMarkdown(calendar);
  assert.match(markdown, /# Citizenship Study Calendar/);
  assert.match(markdown, /Start date: 2026-01-05/);
  assert.match(markdown, /## Week 1 - Set up and learn the principles/);
  assert.match(markdown, /## Week 8 - Final review and interview logistics/);
  assert.match(markdown, /\| 1 \| 2026-01-05 \| \[ \] \|/);
  assert.match(markdown, /Total planned study: 16\.7 hours\./);
  assert.match(markdown, /not legal advice/);
});

test("markdown uses singular wording for a one-week plan", () => {
  const calendar = buildCalendar({
    weeks: 1,
    daysPerWeek: 5,
    minutes: 25,
    startDate: "2026-01-05"
  });
  const markdown = formatCalendarMarkdown(calendar);
  assert.match(markdown, /Plan: 1 week, 5 study days per week, 25 minutes per session\./);
  assert.match(markdown, /Total planned study: 2\.1 hours\./);
});

test("parseArgs reads study calendar options", () => {
  const options = parseArgs([
    "--weeks",
    "10",
    "--days",
    "4",
    "--minutes",
    "30",
    "--start",
    "2026-05-01",
    "--output",
    "plan.md"
  ]);
  assert.equal(options.weeks, 10);
  assert.equal(options.daysPerWeek, 4);
  assert.equal(options.minutes, 30);
  assert.equal(options.startDate, "2026-05-01");
  assert.equal(options.output, "plan.md");
});

test("parseArgs rejects unknown options", () => {
  assert.throws(() => parseArgs(["--coffee"]), /unknown option/);
});
