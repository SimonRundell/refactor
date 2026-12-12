/**
 * Content for the standalone "Principles" lesson page. Each section has an
 * id matched against Exercise.principleRefs so a hint can link back here.
 */

/** @typedef {{ id: string, title: string, body: string[], example?: { before: string, after: string } }} PrincipleSection */

/** @type {{ title: string, intro: string[] }} */
export const principlesIntro = {
  title: 'How to refactor effectively',
  intro: [
    'Refactoring means changing the structure of working code without changing what it does. If the output changes, that is not a refactor — that is a rewrite, and it needs retesting from scratch.',
    'The workbench on the Practice tab checks this directly: your refactored code is run against the same inputs as the original, and the outputs must match exactly. That is the rule to hold onto for every exercise below.',
  ],
};

/** @type {{ title: string, steps: string[] }} */
export const workflow = {
  title: 'A safe refactoring workflow',
  steps: [
    'Make sure it works first. Run the code before you touch anything, and note exactly what it prints for a couple of different inputs.',
    'Make one small change at a time. Rename a variable. Extract one function. Do not combine five ideas into a single edit.',
    'Re-run it after every change. If the output no longer matches, undo and try a smaller step — do not keep piling changes on top of a broken one.',
    'Only move on once the output matches again. A half-finished refactor that does not run is worse than the messy original.',
    'Stop when it is readable, not when it is "clever". The goal is code a classmate could understand in thirty seconds, not the shortest possible line.',
  ],
};

/** @type {PrincipleSection[]} */
export const principles = [
  {
    id: 'naming',
    title: 'Naming',
    body: [
      'A variable name should say what the value is, not just what type it is. x, t, a and tmp tell you nothing six months later — or six minutes later, in someone else’s code.',
      'If you need a comment to explain what a variable holds, that is usually a sign the name should change instead.',
    ],
    example: {
      before: 'a = 5\nb = 3\nc = (a + b) * 2',
      after: 'width = 5\nheight = 3\nperimeter = (width + height) * 2',
    },
  },
  {
    id: 'magic-numbers',
    title: 'Magic numbers',
    body: [
      'A "magic number" is a literal value in the middle of your logic with no explanation — why 50? Why 0.2? Why 10?',
      'Give it a name instead, written as a constant near the top of the file. Future-you (or a teammate) can then find and change it in one place, and the logic reads like a sentence.',
    ],
    example: {
      before: 'if subtotal > 50:\n    ...',
      after: 'FREE_SHIPPING_THRESHOLD = 50\n\nif subtotal > FREE_SHIPPING_THRESHOLD:\n    ...',
    },
  },
  {
    id: 'duplication',
    title: 'Duplicated code',
    body: [
      'If you can point at two blocks of code and say "these are basically the same", that is duplication — and it means every future bug fix has to be made twice, in two places, correctly, or the two copies drift apart.',
      'The fix is almost always the same shape: pull the shared logic into one function, one loop, or one variable, and call it from both places it used to be written out.',
    ],
  },
  {
    id: 'loops-and-builtins',
    title: "Loops and Python's built-ins",
    body: [
      'Before writing a loop to total, count, filter or search a list by hand, check whether sum(), len(), max(), min() or sorted() already do it.',
      'Built-in functions are not "cheating" — they are tested, fast, and instantly recognisable to anyone else reading your code.',
    ],
  },
  {
    id: 'extract-function',
    title: 'Extracting functions',
    body: [
      'A long function that does five things is harder to read, harder to test, and harder to reuse than five short functions that each do one thing.',
      'A good signal that a function should be split: try to describe what it does in one sentence. If you need the word "and" more than once, it is probably more than one function.',
    ],
  },
  {
    id: 'guard-clauses',
    title: 'Guard clauses over nesting',
    body: [
      'Deeply nested if/else blocks ("the pyramid of doom") are hard to trace — by the fourth level of indentation, it is easy to lose track of which condition you are even inside.',
      'A guard clause checks the exceptional or invalid cases first and gets them out of the way, so the rest of the function can stay flat, usually with elif chains instead of nested ifs.',
    ],
  },
  {
    id: 'data-structures',
    title: 'Choosing the right data structure',
    body: [
      'Five separate variables that are conceptually "one thing with five parts" (five days of sales, five related settings) are a sign you want a list or dictionary instead.',
      'A dictionary is especially good when you are about to write a long if/elif chain that just checks "which of these fixed options is it?" — the chain often collapses into a single lookup.',
    ],
  },
  {
    id: 'comprehensions',
    title: 'Comprehensions',
    body: [
      'A list comprehension — [expression for item in list if condition] — replaces the common pattern of making an empty list, looping, and appending inside an if.',
      'Use one when it makes the code shorter and clearer. If the comprehension itself becomes hard to read, a plain loop is the better choice — readability always wins over compactness.',
    ],
  },
  {
    id: 'separation-of-concerns',
    title: 'Separating concerns',
    body: [
      'A function that reads input(), does a calculation, and calls print() all in one place is mixing three different jobs: getting data in, working something out, and showing data out.',
      'Pulling the calculation into its own function — one that only takes arguments and returns a value — means that calculation can be reused, and tested, without needing a keyboard attached.',
    ],
  },
  {
    id: 'classes-and-objects',
    title: 'Classes over parallel lists',
    body: [
      'If you find yourself keeping two or three lists in sync by matching index (names[i], scores[i], attempts[i]), that is usually a sign the data belongs together in one object.',
      'A class groups related data and the operations on it into one place, so a "student" can be passed around, printed and compared as a single thing instead of three loose values.',
    ],
  },
  {
    id: 'state-and-mutation',
    title: 'Hidden state and mutation',
    body: [
      'A global variable that several functions quietly read and rewrite is hard to reason about: you cannot tell what a function does just by looking at its parameters.',
      'Passing state in as a parameter and returning the updated version makes every function’s dependencies visible in its signature — nothing is hidden behind the scenes.',
    ],
  },
];

/**
 * Looks up a principle section by id.
 * @param {string} id
 * @returns {PrincipleSection | undefined}
 */
export function getPrincipleById(id) {
  return principles.find((section) => section.id === id);
}
