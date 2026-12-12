/**
 * Compares a student's refactored code against an exercise's reference
 * solution by running both through Pyodide with identical canned input
 * and diffing their stdout.
 */

import { runPython } from './pyodideRunner';

/**
 * Normalises program output so trailing whitespace and line-ending
 * differences don't cause false mismatches.
 * @param {string} text
 * @returns {string}
 */
function normalizeOutput(text) {
  return text
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.replace(/\s+$/, ''))
    .join('\n')
    .replace(/\n+$/, '');
}

/**
 * @typedef {Object} CaseResult
 * @property {string} label
 * @property {string[]} stdin
 * @property {boolean} passed
 * @property {string} expected
 * @property {string} actual
 * @property {string | null} error
 */

/**
 * Runs every test case for an exercise against both the reference
 * solution and the student's code, in sequence (Pyodide is single
 * threaded, so these cannot run concurrently).
 *
 * @param {any} pyodide a ready Pyodide instance
 * @param {import('../data/exercises').Exercise} exercise
 * @param {string} studentCode
 * @returns {Promise<{ allPassed: boolean, results: CaseResult[] }>}
 */
export async function checkExercise(pyodide, exercise, studentCode) {
  /** @type {CaseResult[]} */
  const results = [];

  for (const testCase of exercise.testCases) {
    const referenceRun = await runPython(pyodide, exercise.referenceSolution, testCase.stdin);
    const studentRun = await runPython(pyodide, studentCode, testCase.stdin);

    const expected = normalizeOutput(referenceRun.stdout);
    const actual = normalizeOutput(studentRun.stdout);
    const passed = !studentRun.error && expected === actual;

    results.push({
      label: testCase.label,
      stdin: testCase.stdin,
      passed,
      expected,
      actual,
      error: studentRun.error,
    });
  }

  return {
    allPassed: results.every((result) => result.passed),
    results,
  };
}
