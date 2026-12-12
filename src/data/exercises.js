/**
 * The full exercise ladder for the refactoring workbench.
 *
 * Each exercise pairs a deliberately "smelly" starter script with a
 * reference solution that produces byte-for-byte identical output for
 * every listed test case. That equivalence is the whole point: a correct
 * refactor changes the code, never the behaviour. Reference solutions are
 * also what students see if they reveal the model answer.
 *
 * testCases.stdin is a list of strings fed to Python's input() in order,
 * one per call. Exercises with no input() calls use a single empty case.
 */

/**
 * @typedef {Object} TestCase
 * @property {string} label
 * @property {string[]} stdin
 */

/**
 * @typedef {Object} Exercise
 * @property {string} id
 * @property {number} order
 * @property {string} title
 * @property {string} smell
 * @property {string} summary
 * @property {string} task
 * @property {string[]} hints
 * @property {string[]} principleRefs
 * @property {string} starterCode
 * @property {string} referenceSolution
 * @property {TestCase[]} testCases
 */

/** @type {Exercise[]} */
export const exercises = [
  {
    id: 'l2-1-rename-vars',
    order: 1,
    title: 'Rename the cryptic variables',
    smell: 'Poor naming',
    summary:
      'Four single-letter variables stand in for a rectangle’s width, height, perimeter and area. The maths is fine; nobody reading it stands a chance.',
    task: 'Rename a, b, c and d to names that say what each value actually holds. Do not change what the program calculates or prints.',
    hints: [
      'What real-world quantity does each variable represent? Start there.',
      'A good variable name lets you delete the comment explaining it.',
      'perimeter and area are the two values being printed — their variable names should match the labels in the print statements.',
    ],
    principleRefs: ['naming'],
    starterCode: `a = 5
b = 3
c = (a + b) * 2
d = a * b
print("Perimeter:", c)
print("Area:", d)
`,
    referenceSolution: `width = 5
height = 3
perimeter = (width + height) * 2
area = width * height
print("Perimeter:", perimeter)
print("Area:", area)
`,
    testCases: [{ label: 'Default run', stdin: [] }],
  },
  {
    id: 'l2-2-magic-numbers',
    order: 2,
    title: 'Name the magic numbers',
    smell: 'Magic numbers',
    summary:
      'A VAT rate, a free-shipping threshold and a shipping cost are buried as unexplained literals (1.2, 50, 2.99) scattered through the logic.',
    task: 'Introduce named constants for the VAT rate, the free-shipping threshold and the shipping cost, and use them in place of the literal numbers.',
    hints: [
      'Constants are usually written in SCREAMING_SNAKE_CASE at the top of the file.',
      '1.2 is "1 + the VAT rate" — write it as an expression using your VAT_RATE constant instead of a second magic number.',
      'format(subtotal, ".2f") still works the same way once subtotal is built from constants — only the literals move.',
    ],
    principleRefs: ['magic-numbers', 'naming'],
    starterCode: `price = 25
qty = 3
subtotal = price * qty
total = subtotal * 1.2
print("Subtotal: £" + format(subtotal, ".2f"))
print("Total with tax: £" + format(total, ".2f"))
if subtotal > 50:
    print("Free shipping!")
else:
    print("Shipping cost: £2.99")
`,
    referenceSolution: `VAT_RATE = 0.2
FREE_SHIPPING_THRESHOLD = 50
SHIPPING_COST = 2.99

price = 25
qty = 3
subtotal = price * qty
total = subtotal * (1 + VAT_RATE)
print("Subtotal: £" + format(subtotal, ".2f"))
print("Total with tax: £" + format(total, ".2f"))
if subtotal > FREE_SHIPPING_THRESHOLD:
    print("Free shipping!")
else:
    print(f"Shipping cost: £{SHIPPING_COST}")
`,
    testCases: [{ label: 'Default run', stdin: [] }],
  },
  {
    id: 'l2-3-loop-not-copy-paste',
    order: 3,
    title: 'Turn copy-pasted prints into a loop',
    smell: 'Duplicated code',
    summary:
      'Four near-identical print statements, one per student. Add a fifth student and you have to copy-paste a fifth line.',
    task: 'Store the students as a list of (name, grade) pairs and print them with a single loop instead of four separate print statements.',
    hints: [
      'A list of tuples works well here: [("Aisha", "A"), ...].',
      'A for loop with tuple unpacking, for name, grade in students:, avoids any indexing.',
      'The printed text for each student should be identical to the original, just generated instead of typed out.',
    ],
    principleRefs: ['duplication', 'loops-and-builtins'],
    starterCode: `print("Student: Aisha, Grade: A")
print("Student: Tom, Grade: B")
print("Student: Priya, Grade: A")
print("Student: Josh, Grade: C")
`,
    referenceSolution: `students = [
    ("Aisha", "A"),
    ("Tom", "B"),
    ("Priya", "A"),
    ("Josh", "C"),
]
for name, grade in students:
    print(f"Student: {name}, Grade: {grade}")
`,
    testCases: [{ label: 'Default run', stdin: [] }],
  },
  {
    id: 'l2-4-repeated-calculation',
    order: 4,
    title: 'Stop recalculating the same thing',
    smell: 'Duplicated code',
    summary:
      'math.sqrt(x**2 + y**2) is calculated three separate times. If the formula ever needs to change, there are three places to find and fix.',
    task: 'Calculate the distance once, store it in a variable, and reuse that variable everywhere it is currently recalculated.',
    hints: [
      'Look for the exact same expression appearing more than once.',
      'Calculate it once near the top, store the result, then replace every repeat with the variable.',
      'The printed values and the if condition must still use the same number as before — only where it is calculated changes.',
    ],
    principleRefs: ['duplication'],
    starterCode: `import math

x = 50
y = 1
print("Distance:", math.sqrt(x**2 + y**2))
print("Rounded distance:", round(math.sqrt(x**2 + y**2)))
if math.sqrt(x**2 + y**2) > 10:
    print("That's far!")
`,
    referenceSolution: `import math

x = 50
y = 1
distance = math.sqrt(x**2 + y**2)
print("Distance:", distance)
print("Rounded distance:", round(distance))
if distance > 10:
    print("That's far!")
`,
    testCases: [{ label: 'Default run', stdin: [] }],
  },
  {
    id: 'l2-5-builtins-not-manual-loops',
    order: 5,
    title: 'Use len() and sum() instead of counting by hand',
    smell: 'Reinventing the wheel',
    summary:
      'Two separate loops manually total up and count a list of marks, one item at a time, when Python already has built-in functions for exactly this.',
    task: 'Replace both manual loops with sum() and len(). The total, count and average printed must stay the same.',
    hints: [
      'Python already has a function that adds up every number in a list.',
      'Python already has a function that counts how many items are in a list.',
      'Once total and count come from built-ins, the rest of the calculation does not need to change at all.',
    ],
    principleRefs: ['loops-and-builtins'],
    starterCode: `marks = [56, 78, 90, 42, 67, 88]

total = 0
for m in marks:
    total = total + m

count = 0
for m in marks:
    count = count + 1

average = total / count
print("Total:", total)
print("Count:", count)
print("Average:", round(average, 2))
`,
    referenceSolution: `marks = [56, 78, 90, 42, 67, 88]

total = sum(marks)
count = len(marks)
average = total / count
print("Total:", total)
print("Count:", count)
print("Average:", round(average, 2))
`,
    testCases: [{ label: 'Default run', stdin: [] }],
  },
  {
    id: 'b-1-extract-function',
    order: 6,
    title: 'Extract the repeated validation logic',
    smell: 'Duplicated code',
    summary:
      'Two near-identical blocks check whether a username is valid and print a message, one per username. The rule for "valid" lives in two places.',
    task: 'Write a function that checks whether a username is valid, and another that prints the right message for a given username. Call them for both usernames.',
    hints: [
      'Separate "is this valid?" (a question with a true/false answer) from "print a message about this" (an action).',
      'def is_valid_username(username): return len(username) >= 3 and username.isalnum() is the rule, extracted once.',
      'A second function can call the first one and decide what to print, so main code becomes two short function calls.',
    ],
    principleRefs: ['extract-function', 'duplication'],
    starterCode: `username1 = "al"
username2 = "jordan99"

if len(username1) >= 3 and username1.isalnum():
    print(f"{username1} is a valid username")
else:
    print(f"{username1} is NOT a valid username")

if len(username2) >= 3 and username2.isalnum():
    print(f"{username2} is a valid username")
else:
    print(f"{username2} is NOT a valid username")
`,
    referenceSolution: `def is_valid_username(username):
    return len(username) >= 3 and username.isalnum()

def report_validity(username):
    if is_valid_username(username):
        print(f"{username} is a valid username")
    else:
        print(f"{username} is NOT a valid username")

username1 = "al"
username2 = "jordan99"

report_validity(username1)
report_validity(username2)
`,
    testCases: [{ label: 'Default run', stdin: [] }],
  },
  {
    id: 'b-2-guard-clauses',
    order: 7,
    title: 'Flatten the pyramid with guard clauses',
    smell: 'Deep nesting',
    summary:
      'Four levels of nested if/else bury the actual grading rule under a pyramid of indentation.',
    task: 'Rewrite the nested if/else chain as a flat sequence of if / elif / else branches that checks invalid cases first and returns the same grade for every mark.',
    hints: [
      'Deal with the "this input is bad" cases first and get them out of the way early.',
      'elif lets you write a flat chain instead of nesting a new if inside every else.',
      'Order matters: check the highest grade boundary first, then work down, since each elif only runs if everything above it was false.',
    ],
    principleRefs: ['guard-clauses'],
    starterCode: `mark = input("Enter a mark out of 100: ")
mark = int(mark)

if mark >= 0:
    if mark <= 100:
        if mark >= 70:
            print("Grade: Distinction")
        else:
            if mark >= 50:
                print("Grade: Merit")
            else:
                if mark >= 30:
                    print("Grade: Pass")
                else:
                    print("Grade: Fail")
    else:
        print("Invalid mark: too high")
else:
    print("Invalid mark: too low")
`,
    referenceSolution: `mark = int(input("Enter a mark out of 100: "))

if mark < 0:
    print("Invalid mark: too low")
elif mark > 100:
    print("Invalid mark: too high")
elif mark >= 70:
    print("Grade: Distinction")
elif mark >= 50:
    print("Grade: Merit")
elif mark >= 30:
    print("Grade: Pass")
else:
    print("Grade: Fail")
`,
    testCases: [
      { label: 'Distinction', stdin: ['85'] },
      { label: 'Merit', stdin: ['55'] },
      { label: 'Pass', stdin: ['35'] },
      { label: 'Fail', stdin: ['10'] },
      { label: 'Too low', stdin: ['-5'] },
      { label: 'Too high', stdin: ['150'] },
    ],
  },
  {
    id: 'b-3-dictionary-not-variables',
    order: 8,
    title: 'Replace five variables with one dictionary',
    smell: 'Primitive obsession',
    summary:
      'Five separate day-of-week variables and a long chain of if statements find the best day the slow way.',
    task: 'Store the sales figures in a dictionary keyed by day name, then use sum() and max() to find the total and the best day.',
    hints: [
      'A dictionary of {"Monday": 120, ...} replaces all five separate variables.',
      'sum(sales.values()) replaces the long addition line.',
      'max(sales, key=sales.get) finds the key with the highest value — no manual comparison chain needed.',
    ],
    principleRefs: ['data-structures'],
    starterCode: `monday_sales = 120
tuesday_sales = 150
wednesday_sales = 90
thursday_sales = 200
friday_sales = 175

total = monday_sales + tuesday_sales + wednesday_sales + thursday_sales + friday_sales
best_day = "Monday"
best_value = monday_sales
if tuesday_sales > best_value:
    best_day = "Tuesday"
    best_value = tuesday_sales
if wednesday_sales > best_value:
    best_day = "Wednesday"
    best_value = wednesday_sales
if thursday_sales > best_value:
    best_day = "Thursday"
    best_value = thursday_sales
if friday_sales > best_value:
    best_day = "Friday"
    best_value = friday_sales

print("Total sales:", total)
print("Best day:", best_day, "with", best_value)
`,
    referenceSolution: `sales = {
    "Monday": 120,
    "Tuesday": 150,
    "Wednesday": 90,
    "Thursday": 200,
    "Friday": 175,
}

total = sum(sales.values())
best_day = max(sales, key=sales.get)
best_value = sales[best_day]

print("Total sales:", total)
print("Best day:", best_day, "with", best_value)
`,
    testCases: [{ label: 'Default run', stdin: [] }],
  },
  {
    id: 'b-4-comprehension',
    order: 9,
    title: 'Collapse two loops into a comprehension',
    smell: 'Verbose iteration',
    summary:
      'A manual loop filters temperatures one at a time into a new list, then a second manual loop adds them up.',
    task: 'Build the hot_days list with a list comprehension, then total it with sum(). The printed lists and numbers must be identical.',
    hints: [
      'A list comprehension is a for loop and an if condition written as [expression for item in list if condition].',
      '[t for t in temperatures if t >= 25] replaces the whole filtering loop in one line.',
      'Once hot_days is built, sum(hot_days) replaces the manual totalling loop.',
    ],
    principleRefs: ['comprehensions', 'loops-and-builtins'],
    starterCode: `temperatures = [18, 22, 15, 30, 27, 19, 33]

hot_days = []
for t in temperatures:
    if t >= 25:
        hot_days.append(t)

total_hot = 0
for t in hot_days:
    total_hot = total_hot + t

print("Hot days:", hot_days)
print("Number of hot days:", len(hot_days))
print("Total of hot days:", total_hot)
`,
    referenceSolution: `temperatures = [18, 22, 15, 30, 27, 19, 33]

hot_days = [t for t in temperatures if t >= 25]
total_hot = sum(hot_days)

print("Hot days:", hot_days)
print("Number of hot days:", len(hot_days))
print("Total of hot days:", total_hot)
`,
    testCases: [{ label: 'Default run', stdin: [] }],
  },
  {
    id: 'b-5-discount-table',
    order: 10,
    title: 'Replace duplicated discount logic with a lookup table',
    smell: 'Duplicated conditional logic',
    summary:
      'The same "is the cart total over the threshold?" check is written out twice, once inside the member branch and once inside the non-member branch, each with its own discount rate and message.',
    task: 'Replace all four nested branches with a single dictionary keyed by (is_member, is_over_threshold) that stores the discount rate and message together, then look the answer up once.',
    hints: [
      'There are exactly four possible combinations of membership and cart size — that is a strong hint a lookup table fits.',
      'A dictionary key can be a tuple: (True, True), (True, False), (False, True), (False, False).',
      'Convert is_member to a real boolean once (input(...).lower() == "y"), then look up DISCOUNT_TABLE[(is_member, cart_total >= 50)] to get both the rate and the message in one step.',
    ],
    principleRefs: ['data-structures', 'duplication'],
    starterCode: `is_member = input("Member? (y/n): ").strip().lower()
cart_total = float(input("Cart total: "))

if is_member == "y":
    if cart_total >= 50:
        discount = cart_total * 0.10
        print("10% member discount applied.")
    else:
        discount = cart_total * 0.05
        print("5% member discount applied.")
else:
    if cart_total >= 50:
        discount = cart_total * 0.05
        print("5% loyalty discount applied.")
    else:
        discount = 0
        print("No discount applied.")

final_total = cart_total - discount
print("Final total: £" + format(final_total, ".2f"))
`,
    referenceSolution: `DISCOUNT_TABLE = {
    (True, True): (0.10, "10% member discount applied."),
    (True, False): (0.05, "5% member discount applied."),
    (False, True): (0.05, "5% loyalty discount applied."),
    (False, False): (0.0, "No discount applied."),
}

is_member = input("Member? (y/n): ").strip().lower() == "y"
cart_total = float(input("Cart total: "))

rate, message = DISCOUNT_TABLE[(is_member, cart_total >= 50)]
discount = cart_total * rate
print(message)

final_total = cart_total - discount
print("Final total: £" + format(final_total, ".2f"))
`,
    testCases: [
      { label: 'Member, over threshold', stdin: ['y', '60'] },
      { label: 'Member, under threshold', stdin: ['y', '30'] },
      { label: 'Non-member, over threshold', stdin: ['n', '60'] },
      { label: 'Non-member, under threshold', stdin: ['n', '30'] },
    ],
  },
  {
    id: 't-1-checkout-functions',
    order: 11,
    title: 'Split checkout() into focused functions',
    smell: 'Long function, bad names, nested loops',
    summary:
      'One function builds the basket, totals it with a clunky nested loop, asks about membership, applies a discount and prints a receipt — all in a single block, with single-letter variables throughout.',
    task: 'Split checkout() into small functions, each with one job: building the items, calculating the subtotal and item count, asking about membership, and working out the discount. Give everything meaningful names. The printed receipt must not change.',
    hints: [
      'List the jobs this one function is doing: building data, calculating totals, asking a question, deciding a discount, printing. Each job can become its own function.',
      'sum(item["price"] * item["qty"] for item in items) replaces the nested for loop entirely — no inner range() needed.',
      'A function that decides the discount can return both the new total and the message to print, e.g. return subtotal * 0.90, "10% member discount applied."',
    ],
    principleRefs: ['extract-function', 'naming', 'loops-and-builtins', 'separation-of-concerns'],
    starterCode: `def checkout():
    items = [
        {"name": "apple", "price": 0.60, "qty": 4},
        {"name": "banana", "price": 1.20, "qty": 1},
        {"name": "bread", "price": 0.95, "qty": 2},
        {"name": "milk", "price": 0.60, "qty": 1},
        {"name": "apple", "price": 0.60, "qty": 1},
    ]

    x = 0
    t = 0

    for a in items:
        for b in range(a["qty"]):
            x = x + a["price"]
            t = t + 1

    print("Items bought:", t)
    print("Subtotal: £" + format(x, ".2f"))

    m = input("Member? (y/n): ").strip().lower()

    if m == "y":
        if x >= 10:
            x = x * 0.90
            print("10% member discount applied.")
        else:
            x = x * 0.95
            print("5% member discount applied (small basket).")
    else:
        if x >= 20:
            x = x * 0.97
            print("3% loyalty discount applied.")
        else:
            print("No discount applied.")

    print("Total: £" + format(x, ".2f"))

checkout()
`,
    referenceSolution: `def get_items():
    return [
        {"name": "apple", "price": 0.60, "qty": 4},
        {"name": "banana", "price": 1.20, "qty": 1},
        {"name": "bread", "price": 0.95, "qty": 2},
        {"name": "milk", "price": 0.60, "qty": 1},
        {"name": "apple", "price": 0.60, "qty": 1},
    ]

def calculate_totals(items):
    subtotal = sum(item["price"] * item["qty"] for item in items)
    item_count = sum(item["qty"] for item in items)
    return subtotal, item_count

def ask_is_member():
    return input("Member? (y/n): ").strip().lower() == "y"

def apply_discount(subtotal, is_member):
    if is_member:
        if subtotal >= 10:
            return subtotal * 0.90, "10% member discount applied."
        else:
            return subtotal * 0.95, "5% member discount applied (small basket)."
    else:
        if subtotal >= 20:
            return subtotal * 0.97, "3% loyalty discount applied."
        else:
            return subtotal, "No discount applied."

def checkout():
    items = get_items()
    subtotal, item_count = calculate_totals(items)

    print("Items bought:", item_count)
    print("Subtotal: £" + format(subtotal, ".2f"))

    is_member = ask_is_member()
    total, message = apply_discount(subtotal, is_member)
    print(message)
    print("Total: £" + format(total, ".2f"))

checkout()
`,
    testCases: [
      { label: 'Member', stdin: ['y'] },
      { label: 'Non-member', stdin: ['n'] },
      { label: 'Member, mixed case input', stdin: ['  Y  '] },
    ],
  },
  {
    id: 't-2-separate-io-from-logic',
    order: 12,
    title: 'Separate the maths from the input and output',
    smell: 'Mixed concerns',
    summary:
      'The BMI calculation and the category lookup are both buried inside a function that also reads input() and calls print(), so neither piece of logic can be reused or tested on its own.',
    task: 'Pull the BMI formula and the category lookup out into their own pure functions that take values in and return a value out, with no input() or print() inside them.',
    hints: [
      'A "pure" function takes arguments and returns a value — it never calls input() or print() itself.',
      'calculate_bmi(weight, height) should just do the division and return the number.',
      'bmi_category(bmi) should take a number and return a category string; the outer function is then just three lines: read input, call the two pure functions, print the results.',
    ],
    principleRefs: ['separation-of-concerns', 'extract-function'],
    starterCode: `def bmi_report():
    weight = float(input("Weight (kg): "))
    height = float(input("Height (m): "))

    bmi = weight / (height * height)

    print("Your BMI is:", round(bmi, 1))

    if bmi < 18.5:
        print("Category: Underweight")
    elif bmi < 25:
        print("Category: Healthy weight")
    elif bmi < 30:
        print("Category: Overweight")
    else:
        print("Category: Obese")

bmi_report()
`,
    referenceSolution: `def calculate_bmi(weight, height):
    return weight / (height * height)

def bmi_category(bmi):
    if bmi < 18.5:
        return "Underweight"
    elif bmi < 25:
        return "Healthy weight"
    elif bmi < 30:
        return "Overweight"
    else:
        return "Obese"

def bmi_report():
    weight = float(input("Weight (kg): "))
    height = float(input("Height (m): "))

    bmi = calculate_bmi(weight, height)
    print("Your BMI is:", round(bmi, 1))
    print("Category:", bmi_category(bmi))

bmi_report()
`,
    testCases: [
      { label: 'Underweight', stdin: ['45', '1.7'] },
      { label: 'Healthy weight', stdin: ['70', '1.75'] },
      { label: 'Overweight', stdin: ['50', '1.6'] },
      { label: 'Obese', stdin: ['100', '1.8'] },
    ],
  },
  {
    id: 't-3-class-not-parallel-lists',
    order: 13,
    title: 'Replace parallel lists with a class',
    smell: 'Parallel data structures',
    summary:
      'Three separate lists (names, scores, attempts) are kept in sync by matching index, and a loop over range(len(names)) reads all three using the same i.',
    task: 'Create a StudentResult class that holds one student’s name, score and attempt together, with a status property. Replace the three parallel lists with a single list of StudentResult objects.',
    hints: [
      'Parallel lists are a sign that the data belongs together in one object, not three separate collections.',
      'An __init__ method can store name, score and attempt as attributes on self.',
      'A @property for status, and a __str__ method for the printed line, let you print(result) directly instead of building an f-string by hand each time.',
    ],
    principleRefs: ['classes-and-objects', 'data-structures'],
    starterCode: `names = ["Aisha", "Tom", "Priya"]
scores = [82, 55, 91]
attempts = [1, 3, 1]

for i in range(len(names)):
    name = names[i]
    score = scores[i]
    attempt = attempts[i]
    status = "Passed" if score >= 60 else "Resit needed"
    print(f"{name}: {score} (attempt {attempt}) - {status}")

best_index = 0
for i in range(len(scores)):
    if scores[i] > scores[best_index]:
        best_index = i

print("Top student:", names[best_index], "with", scores[best_index])
`,
    referenceSolution: `class StudentResult:
    def __init__(self, name, score, attempt):
        self.name = name
        self.score = score
        self.attempt = attempt

    @property
    def status(self):
        return "Passed" if self.score >= 60 else "Resit needed"

    def __str__(self):
        return f"{self.name}: {self.score} (attempt {self.attempt}) - {self.status}"

results = [
    StudentResult("Aisha", 82, 1),
    StudentResult("Tom", 55, 3),
    StudentResult("Priya", 91, 1),
]

for result in results:
    print(result)

top = max(results, key=lambda r: r.score)
print("Top student:", top.name, "with", top.score)
`,
    testCases: [{ label: 'Default run', stdin: [] }],
  },
  {
    id: 't-4-remove-global-state',
    order: 14,
    title: 'Remove the hidden global state',
    smell: 'Global mutable state',
    summary:
      'basket is a global list that every function quietly reads or rewrites. remove_item even needs a global statement to reassign it. None of the functions show, from their signature alone, what they depend on.',
    task: 'Make basket an explicit parameter and return value for every function that uses it, so nothing is hidden behind a global statement. The printed output must stay identical.',
    hints: [
      'If a function needs data, pass it in as a parameter rather than reaching for a global.',
      'Instead of mutating the list in place, build a new list and return it: return basket + [(name, price)].',
      'At the call site, reassign the result each time: basket = add_item(basket, "Pen", 1.50).',
    ],
    principleRefs: ['state-and-mutation', 'extract-function'],
    starterCode: `basket = []

def add_item(name, price):
    basket.append((name, price))
    print(f"Added {name} (£{price:.2f})")

def remove_item(name):
    global basket
    basket = [item for item in basket if item[0] != name]
    print(f"Removed {name}")

def print_total():
    total = 0
    for item in basket:
        total = total + item[1]
    print("Total: £" + format(total, ".2f"))

add_item("Pen", 1.50)
add_item("Notebook", 3.20)
add_item("Pen", 1.50)
remove_item("Pen")
print_total()
`,
    referenceSolution: `def add_item(basket, name, price):
    print(f"Added {name} (£{price:.2f})")
    return basket + [(name, price)]

def remove_item(basket, name):
    print(f"Removed {name}")
    return [item for item in basket if item[0] != name]

def print_total(basket):
    total = sum(price for _, price in basket)
    print("Total: £" + format(total, ".2f"))

basket = []
basket = add_item(basket, "Pen", 1.50)
basket = add_item(basket, "Notebook", 3.20)
basket = add_item(basket, "Pen", 1.50)
basket = remove_item(basket, "Pen")
print_total(basket)
`,
    testCases: [{ label: 'Default run', stdin: [] }],
  },
  {
    id: 't-5-stock-report-capstone',
    order: 15,
    title: 'Capstone: rebuild the stock report',
    smell: 'Multiple smells combined',
    summary:
      'Three products are each stored as a trio of separate variables (name, price, qty). The low-stock check repeats the same magic number three times, a single long main() does everything, and the variable names (t, low, disc, t2) say nothing.',
    task: 'Combine everything from this ladder: store products as a list of dictionaries, name the low-stock threshold and discount rate as constants, and split main() into functions for building the inventory, calculating stock value, finding low-stock items, and printing the report.',
    hints: [
      'Start with the data: three variable-trios (n1/p1/q1, n2/p2/q2, n3/p3/q3) want to become one list of dictionaries.',
      'The magic number 10 appears three times for the same reason each time — that is one constant, not three literals.',
      'Once the data is a list, stock_value() and low_stock_items() can each be a single generator expression or list comprehension, and print_stock_report() just calls them and prints the results.',
    ],
    principleRefs: [
      'data-structures',
      'magic-numbers',
      'extract-function',
      'separation-of-concerns',
      'naming',
    ],
    starterCode: `def main():
    n1 = "Widget"
    p1 = 2.50
    q1 = 120
    n2 = "Gadget"
    p2 = 15.00
    q2 = 8
    n3 = "Gizmo"
    p3 = 7.25
    q3 = 45

    t = 0
    low = []

    if q1 < 10:
        low.append(n1)
    t = t + p1 * q1

    if q2 < 10:
        low.append(n2)
    t = t + p2 * q2

    if q3 < 10:
        low.append(n3)
    t = t + p3 * q3

    print("Stock value: £" + format(t, ".2f"))

    if len(low) > 0:
        print("Low stock warning for:", ", ".join(low))
    else:
        print("All stock levels OK")

    disc = input("Apply clearance discount? (y/n): ").strip().lower()
    if disc == "y":
        t2 = t * 0.8
        print("Discounted stock value: £" + format(t2, ".2f"))
    else:
        print("No discount applied")

main()
`,
    referenceSolution: `LOW_STOCK_THRESHOLD = 10
CLEARANCE_DISCOUNT = 0.8

def build_inventory():
    return [
        {"name": "Widget", "price": 2.50, "qty": 120},
        {"name": "Gadget", "price": 15.00, "qty": 8},
        {"name": "Gizmo", "price": 7.25, "qty": 45},
    ]

def stock_value(inventory):
    return sum(item["price"] * item["qty"] for item in inventory)

def low_stock_items(inventory):
    return [item["name"] for item in inventory if item["qty"] < LOW_STOCK_THRESHOLD]

def print_stock_report(inventory):
    total = stock_value(inventory)
    print("Stock value: £" + format(total, ".2f"))

    low = low_stock_items(inventory)
    if low:
        print("Low stock warning for:", ", ".join(low))
    else:
        print("All stock levels OK")

    return total

def main():
    inventory = build_inventory()
    total = print_stock_report(inventory)

    apply_discount = input("Apply clearance discount? (y/n): ").strip().lower() == "y"
    if apply_discount:
        discounted = total * CLEARANCE_DISCOUNT
        print("Discounted stock value: £" + format(discounted, ".2f"))
    else:
        print("No discount applied")

main()
`,
    testCases: [
      { label: 'With discount', stdin: ['y'] },
      { label: 'Without discount', stdin: ['n'] },
    ],
  },
];

/**
 * Looks up an exercise by id.
 * @param {string} id
 * @returns {Exercise | undefined}
 */
export function getExerciseById(id) {
  return exercises.find((exercise) => exercise.id === id);
}

/**
 * The exercise ladder in order, easiest to hardest. Exercises are not
 * grouped by qualification level — ability with this kind of problem
 * doesn't line up neatly with exam tier, so everyone works the same list.
 * @returns {Exercise[]}
 */
export function orderedExercises() {
  return [...exercises].sort((a, b) => a.order - b.order);
}
