import { ProgrammingWorld } from '../../types/codeverse';

export const PYTHON_WORLD: ProgrammingWorld = {
  id: 'python',
  name: 'Python',
  shortCode: 'PY',
  universeTitle: 'Pythonia: Algorithmic Core',
  tagline: 'Readable, expressive power from foundational scripting to data engineering and automation.',
  accentHex: '#38BDF8',
  secondaryHex: '#818CF8',
  executionMode: 'pyodide-wasm',
  executionLabel: 'Pyodide WebAssembly Runtime',
  executionDetails:
    'Executes real Python 3 inside an isolated Pyodide WebAssembly sandbox directly in your browser.',
  fileExtension: 'py',
  skillNodes: [
    {
      id: 'py_skill_foundations',
      worldId: 'python',
      title: 'Variables & Data Types',
      description: 'Store, label, and transform numbers, strings, and booleans.',
      tier: 1,
      prerequisiteIds: [],
      requiredLessonIds: ['py-1-1', 'py-1-2'],
    },
    {
      id: 'py_skill_logic',
      worldId: 'python',
      title: 'Boolean Logic & Branching',
      description: 'Route execution paths with if/elif/else and logical operators.',
      tier: 2,
      prerequisiteIds: ['py_skill_foundations'],
      requiredLessonIds: ['py-2-1', 'py-2-2'],
    },
    {
      id: 'py_skill_loops',
      worldId: 'python',
      title: 'Iteration & Loop Control',
      description: 'Automate repetition using for/while loops, break, and continue.',
      tier: 3,
      prerequisiteIds: ['py_skill_logic'],
      requiredLessonIds: ['py-3-1', 'py-3-2'],
    },
    {
      id: 'py_skill_functions',
      worldId: 'python',
      title: 'Modular Functions & Recursion',
      description: 'Encapsulate reusable computation with parameters, scope, and return values.',
      tier: 4,
      prerequisiteIds: ['py_skill_loops'],
      requiredLessonIds: ['py-4-1', 'py-4-2'],
    },
    {
      id: 'py_skill_structures',
      worldId: 'python',
      title: 'Collections & Strings',
      description: 'Model structured datasets with lists, tuples, dictionaries, and sets.',
      tier: 5,
      prerequisiteIds: ['py_skill_functions'],
      requiredLessonIds: ['py-5-1', 'py-5-2'],
    },
    {
      id: 'py_skill_oop',
      worldId: 'python',
      title: 'Object-Oriented Architecture',
      description: 'Build extensible systems with classes, inheritance, and polymorphism.',
      tier: 6,
      prerequisiteIds: ['py_skill_structures'],
      requiredLessonIds: ['py-6-1'],
    },
    {
      id: 'py_skill_systems',
      worldId: 'python',
      title: 'Resilient Systems & Errors',
      description: 'Handle exceptions, parse structured JSON/data, and organize modules.',
      tier: 7,
      prerequisiteIds: ['py_skill_oop'],
      requiredLessonIds: ['py-7-1'],
    },
    {
      id: 'py_skill_creator',
      worldId: 'python',
      title: 'Applied Software Synthesis',
      description: 'Combine algorithms, state, and automation into complete applications.',
      tier: 8,
      prerequisiteIds: ['py_skill_systems'],
      requiredLessonIds: ['py-8-1'],
    },
  ],
  chapters: [
    {
      level: 1,
      rankName: 'Initiate',
      chapterTitle: 'World 1: The Foundation',
      description: 'Understand what programming is, bind variables, inspect data types, and apply operators.',
      topics: ['What is programming?', 'Introduction to Python', 'Variables', 'Data types', 'Input and output', 'Operators'],
      lessons: [
        {
          id: 'py-1-1',
          worldId: 'python',
          chapterLevel: 1,
          orderInChapter: 1,
          title: 'Variables, Data Types & Output',
          subtitle: 'Give meaning to raw memory with named labels and core Python types.',
          estimatedMinutes: 8,
          conceptExplanation:
            'Programming is the craft of writing unambiguous step-by-step instructions a computer can execute deterministically. In Python, variables bind human-readable names to values in memory—such as integers (`int`), decimals (`float`), text (`str`), and truth values (`bool`). You display results with `print()`.',
          whyItMatters:
            'Every application—from spacecraft telemetry to recommendation feeds—depends on storing state in variables and choosing accurate data types so calculations behave predictably.',
          realWorldAnalogy:
            'Think of a variable as a labeled storage crate in a warehouse. The label on the outside (`fuel_level`) stays the same while the contents inside (`94.5`) can be inspected, updated, or combined with other crates.',
          syntaxDemonstration: {
            syntax: 'mission_name = "Orion"\norbit_count = 4\nfuel_ratio = 0.85\nis_ready = True\nprint(mission_name, orbit_count)',
            breakdown: [
              'mission_name = "Orion" creates a string (str) variable without needing a separate type keyword.',
              'orbit_count = 4 stores an exact whole number (int).',
              'fuel_ratio = 0.85 stores a floating-point decimal (float).',
              'is_ready = True stores a boolean flag (bool) with capital T or F.',
              'print(...) sends formatted text to standard output.',
            ],
          },
          workingExamples: [
            {
              title: 'Inspecting Types and Formatted Output',
              code: 'ship = "Voyager"\ncrew = 6\ndistance_ly = 4.24\nprint(f"{ship} carries {crew} engineers across {distance_ly} light years.")\nprint(type(crew), type(distance_ly))',
              explanation: 'Python f-strings (`f"..."`) embed variables directly inside curly braces, and `type()` reveals the runtime class of any value.',
            },
          ],
          interactiveExercise: {
            prompt:
              'Create a variable `planet` set to `"Kepler"` and an integer variable `moons` set to `3`. Print `Kepler has 3 moons` using an f-string or comma-separated print.',
            starterCode: 'planet = ""\nmoons = 0\n\n# Print the formatted message below\n',
            hint: 'Assign `"Kepler"` to `planet` and `3` to `moons`, then call `print(f"{planet} has {moons} moons")`.',
            solutionApproach:
              'Bind string `"Kepler"` and integer `3` to the requested variable names, then format them cleanly into `print()`.',
            testCases: [
              {
                id: 'py-1-1-ex-1',
                description: 'Prints "Kepler has 3 moons"',
                expectedOutputContains: 'Kepler has 3 moons',
              },
              {
                id: 'py-1-1-ex-2',
                description: 'Defines planet and moons variables',
                requiredPatterns: [
                  { pattern: 'planet\\s*=', message: 'Define a `planet` variable.' },
                  { pattern: 'moons\\s*=', message: 'Define a `moons` variable.' },
                ],
              },
            ],
          },
          quiz: {
            id: 'py-1-1-q',
            prompt: 'Which Python statement creates a floating-point (`float`) variable rather than a string or integer?',
            options: [
              {
                id: 'a',
                label: 'gravity = "9.81"',
                errorExplanation: 'Wrapping 9.81 in quotes creates a text string (`str`), so arithmetic like `gravity * 2` would repeat text instead of multiplying numbers.',
              },
              {
                id: 'b',
                label: 'gravity = 9.81',
              },
              {
                id: 'c',
                label: 'gravity = 9',
                errorExplanation: 'A whole number without a decimal point is an integer (`int`), not a `float`.',
              },
              {
                id: 'd',
                label: 'gravity = True',
                errorExplanation: '`True` is a boolean (`bool`) truth value, not a decimal number.',
              },
            ],
            correctOptionId: 'b',
            hint: 'Numbers written with a decimal point and no quotation marks become floats in Python.',
            explanation: 'In Python, `9.81` without quotes is parsed as a `float`, whereas `"9.81"` is a `str` and `9` is an `int`.',
          },
          practicalChallenge: {
            prompt:
              'Compute a spacecraft launch payload summary: set `capsule_mass = 4200` and `cargo_mass = 1350`, store their sum in `total_mass`, and print `Total payload: 5550 kg`.',
            starterCode: 'capsule_mass = 4200\ncargo_mass = 1350\n# Calculate total_mass and print the exact line\n',
            hint: 'Use `total_mass = capsule_mass + cargo_mass` and `print(f"Total payload: {total_mass} kg")`.',
            solutionApproach:
              'Sum both mass integers into `total_mass` and interpolate it with units in `print()`.',
            testCases: [
              {
                id: 'py-1-1-ch-1',
                description: 'Outputs "Total payload: 5550 kg"',
                expectedOutputContains: 'Total payload: 5550 kg',
              },
              {
                id: 'py-1-1-ch-2',
                description: 'Uses total_mass variable computed with +',
                requiredPatterns: [
                  { pattern: 'total_mass\\s*=', message: 'Store the sum inside `total_mass`.' },
                  { pattern: '\\+', message: 'Add `capsule_mass` and `cargo_mass` using `+`.' },
                ],
              },
            ],
          },
          completionCriteria: 'Pass the interactive exercise, conceptual quiz, and payload calculation challenge.',
        },
        {
          id: 'py-1-2',
          worldId: 'python',
          chapterLevel: 1,
          orderInChapter: 2,
          title: 'Operators, Input Parsing & Arithmetic',
          subtitle: 'Transform values using arithmetic, floor division, modulo, and type casting.',
          estimatedMinutes: 8,
          conceptExplanation:
            'Python operators perform math and data transformations: `+`, `-`, `*`, `/` (true float division), `//` (integer floor division), `%` (remainder/modulo), and `**` (exponentiation). Because user input arrives as text (`str`), `int()` and `float()` convert strings into numbers before calculation.',
          whyItMatters:
            'Correctly separating `/` from `//` and using `%` prevents subtle off-by-one bugs in pagination, time formatting, and financial rounding.',
          realWorldAnalogy:
            'Splitting 17 slices of pizza evenly among 5 engineers uses floor division (`17 // 5 = 3` slices each) and modulo (`17 % 5 = 2` leftover slices).',
          syntaxDemonstration: {
            syntax: 'raw_seconds = int("135")\nminutes = raw_seconds // 60\nremainder = raw_seconds % 60\nprint(f"{minutes}m {remainder}s")',
            breakdown: [
              'int("135") converts string input into integer 135.',
              '// performs floor division, discarding any fractional part.',
              '% computes the exact integer remainder after division.',
              '** raises a base number to an exponent (e.g., 2 ** 3 == 8).',
            ],
          },
          workingExamples: [
            {
              title: 'Time Conversion & Exponentiation',
              code: 'seconds = 200\nmins = seconds // 60\nsecs = seconds % 60\nenergy = 2 ** 10\nprint(f"{mins}m {secs}s | Buffer: {energy} bytes")',
              explanation: 'Combines floor division, modulo, and exponentiation cleanly.',
            },
          ],
          interactiveExercise: {
            prompt:
              'Convert `total_minutes = 145` into hours and remaining minutes using `//` and `%`. Print `2h 25m`.',
            starterCode: 'total_minutes = 145\nhours = 0\nmins = 0\n\n# Compute hours and mins using // and %\nprint(f"{hours}h {mins}m")\n',
            hint: 'Divide by 60 using `total_minutes // 60` for hours and `total_minutes % 60` for remaining minutes.',
            solutionApproach: 'Apply integer division `// 60` and remainder `% 60` on `total_minutes`.',
            testCases: [
              {
                id: 'py-1-2-ex-1',
                description: 'Prints "2h 25m"',
                expectedOutputContains: '2h 25m',
              },
              {
                id: 'py-1-2-ex-2',
                description: 'Uses // and % operators',
                requiredPatterns: [
                  { pattern: '//', message: 'Use floor division `//`.' },
                  { pattern: '%', message: 'Use modulo `%`.' },
                ],
              },
            ],
          },
          quiz: {
            id: 'py-1-2-q',
            prompt: 'What is the result of `15 // 4` and `15 % 4` in Python?',
            options: [
              { id: 'a', label: '3.75 and 3', errorExplanation: 'Regular `/` produces `3.75`, whereas `//` truncates toward negative infinity to produce an integer.' },
              { id: 'b', label: '3 and 3' },
              { id: 'c', label: '4 and 1', errorExplanation: '4 times 4 is 16, which exceeds 15; only 3 whole groups of 4 fit inside 15.' },
              { id: 'd', label: '3 and 0.75', errorExplanation: 'Modulo `%` returns the integer remainder (`3`), not the decimal fraction.' },
            ],
            correctOptionId: 'b',
            hint: 'How many full times does 4 go into 15, and how much is left over?',
            explanation: '4 fits into 15 three times (`3 * 4 = 12`), leaving a remainder of `15 - 12 = 3`.',
          },
          practicalChallenge: {
            prompt:
              'Given string `raw_price = "48"` and `tax_rate = 0.1`, cast `raw_price` to a number, calculate `final_price = price + (price * tax_rate)`, and print `Final: 52.8`.',
            starterCode: 'raw_price = "48"\ntax_rate = 0.1\n\n# Cast raw_price, calculate final_price, and print\n',
            hint: 'Use `price = float(raw_price)` or `int(raw_price)`, then multiply by `tax_rate` and add to `price`.',
            solutionApproach: 'Parse `raw_price` with `float()` or `int()`, add tax, and print `f"Final: {final_price}"`.',
            testCases: [
              {
                id: 'py-1-2-ch-1',
                description: 'Outputs "Final: 52.8"',
                expectedOutputContains: 'Final: 52.8',
              },
              {
                id: 'py-1-2-ch-2',
                description: 'Uses type casting int() or float()',
                requiredPatterns: [
                  { pattern: '(int|float)\\s*\\(', message: 'Cast `raw_price` using `int()` or `float()`.' },
                ],
              },
            ],
          },
          completionCriteria: 'Pass exercise, quiz, and type-cast pricing challenge.',
        },
      ],
    },
    {
      level: 2,
      rankName: 'Apprentice',
      chapterTitle: 'World 2: Logic Gate',
      description: 'Control program decisions with conditionals, comparison operators, logical gates, and nested checks.',
      topics: ['Conditional statements', 'Comparison operators', 'Logical operators', 'Nested conditions'],
      lessons: [
        {
          id: 'py-2-1',
          worldId: 'python',
          chapterLevel: 2,
          orderInChapter: 1,
          title: 'Conditionals & Comparison Operators',
          subtitle: 'Branch execution cleanly with if, elif, else and comparison expressions.',
          estimatedMinutes: 8,
          conceptExplanation:
            'Conditional statements allow programs to make decisions based on runtime data. Comparison operators (`==`, `!=`, `<`, `<=`, `>`, `>=`) evaluate to `True` or `False`, steering Python into the matching `if`, `elif`, or `else` indented block.',
          whyItMatters:
            'Without branching, software would follow a single rigid script regardless of user input, sensor readings, or account permissions.',
          realWorldAnalogy:
            'An automated highway toll gate reads vehicle class sensors: if weight > 3500kg, route to commercial lane; elif passenger pass active, open express lane; else request standard fare.',
          syntaxDemonstration: {
            syntax: 'temp = 72\nif temp > 85:\n    print("Cooling active")\nelif temp >= 65:\n    print("Nominal range")\nelse:\n    print("Heater active")',
            breakdown: [
              'Each condition ends with a colon `:` and indents its body by 4 spaces.',
              'elif only evaluates if all earlier conditions were False.',
              'else acts as the fallback branch when nothing above matched.',
            ],
          },
          workingExamples: [
            {
              title: 'Tiered Score Classifier',
              code: 'score = 88\nif score >= 90:\n    grade = "A"\nelif score >= 80:\n    grade = "B"\nelse:\n    grade = "C"\nprint(f"Grade: {grade}")',
              explanation: 'Orders checks from highest threshold to lowest so the first matching branch wins.',
            },
          ],
          interactiveExercise: {
            prompt:
              'Set `battery = 18`. Write an `if / elif / else` block: print `"Critical"` if `< 20`, `"Low"` if `< 50`, otherwise `"Healthy"`.',
            starterCode: 'battery = 18\n\n# Write your conditional check below\n',
            hint: 'Check `if battery < 20:` first, then `elif battery < 50:`, then `else:`.',
            solutionApproach: 'Order thresholds ascending when using `<` so `< 20` is caught before `< 50`.',
            testCases: [
              {
                id: 'py-2-1-ex-1',
                description: 'Prints "Critical" for battery = 18',
                expectedOutputContains: 'Critical',
              },
              {
                id: 'py-2-1-ex-2',
                description: 'Uses if, elif, and else branches',
                requiredPatterns: [
                  { pattern: '\\bif\\b', message: 'Use an `if` statement.' },
                  { pattern: '\\belif\\b', message: 'Use an `elif` branch.' },
                  { pattern: '\\belse\\b', message: 'Include an `else` fallback.' },
                ],
              },
            ],
          },
          quiz: {
            id: 'py-2-1-q',
            prompt: 'Why is `if x == 10:` used instead of `if x = 10:` in Python?',
            options: [
              { id: 'a', label: '`=` is assignment, whereas `==` compares equality' },
              { id: 'b', label: '`==` only works for strings', errorExplanation: '`==` compares equality for numbers, strings, booleans, lists, and most objects.' },
              { id: 'c', label: '`=` checks approximate equality', errorExplanation: 'Single `=` assigns a value to a variable and raises a SyntaxError inside an `if` condition.' },
              { id: 'd', label: '`==` assigns twice for safety', errorExplanation: '`==` is a comparison operator returning `True` or `False`, not an assignment.' },
            ],
            correctOptionId: 'a',
            hint: 'Think about the difference between storing a value and asking a yes/no question.',
            explanation: 'Single `=` binds a variable; double `==` evaluates whether two values are equal.',
          },
          practicalChallenge: {
            prompt:
              'Write a function `classify_speed(mph)` that returns `"Overspeed"` if `mph > 75`, `"Optimal"` if `mph >= 45`, and `"Too Slow"` otherwise. Call `print(classify_speed(62))`.',
            starterCode: 'def classify_speed(mph):\n    # Return the classification string\n    pass\n\nprint(classify_speed(62))\n',
            hint: 'Replace `pass` with `if mph > 75: return "Overspeed"` followed by `elif` and `else`.',
            solutionApproach: 'Return the exact strings across the three non-overlapping speed ranges.',
            testCases: [
              {
                id: 'py-2-1-ch-1',
                description: 'Outputs "Optimal" for 62 mph',
                expectedOutputContains: 'Optimal',
              },
              {
                id: 'py-2-1-ch-2',
                description: 'Handles > 75 and < 45 edge cases',
                assertionCode: 'assert classify_speed(80) == "Overspeed" and classify_speed(30) == "Too Slow"',
              },
            ],
          },
          completionCriteria: 'Pass battery classifier, equality quiz, and speed test assertions.',
        },
        {
          id: 'py-2-2',
          worldId: 'python',
          chapterLevel: 2,
          orderInChapter: 2,
          title: 'Logical Operators & Nested Conditions',
          subtitle: 'Combine boolean gates (and, or, not) and multi-stage security checks.',
          estimatedMinutes: 8,
          conceptExplanation:
            'Logical operators combine multiple boolean conditions: `and` requires all conditions to be `True`; `or` requires at least one `True`; `not` flips `True` to `False`. Nested conditions place an `if` block inside another `if` block for multi-step validation.',
          whyItMatters:
            'Authentication gates, loan approvals, and game collision rules all depend on combining multiple conditions accurately without redundant checks.',
          realWorldAnalogy:
            'Entering a cleanroom vault requires a keycard AND a biometric scan; if an emergency override is active OR maintenance mode is enabled, secondary rules apply.',
          syntaxDemonstration: {
            syntax: 'has_key = True\nis_admin = False\nis_locked = False\nif has_key and not is_locked:\n    if is_admin:\n        print("Full access")\n    else:\n        print("Standard access")',
            breakdown: [
              '`and` evaluates left-to-right and short-circuits if the first expression is False.',
              '`not is_locked` flips False to True.',
              'Nested `if is_admin:` only runs once the outer gate passes.',
            ],
          },
          workingExamples: [
            {
              title: 'Flight Launch Readiness Gate',
              code: 'fuel_ok = True\nweather_clear = True\noverride = False\nif (fuel_ok and weather_clear) or override:\n    print("Launch cleared")\nelse:\n    print("Launch held")',
              explanation: 'Parentheses make operator precedence explicit when mixing `and` with `or`.',
            },
          ],
          interactiveExercise: {
            prompt:
              'Given `age = 21` and `has_ticket = True`, write an `if` condition using `and` to print `"Admitted"` when `age >= 18` and `has_ticket` is True, else `"Denied"`.',
            starterCode: 'age = 21\nhas_ticket = True\n\n# Check both conditions with and\n',
            hint: 'Use `if age >= 18 and has_ticket:`.',
            solutionApproach: 'Combine the comparison and boolean variable with `and`.',
            testCases: [
              {
                id: 'py-2-2-ex-1',
                description: 'Prints "Admitted"',
                expectedOutputContains: 'Admitted',
              },
              {
                id: 'py-2-2-ex-2',
                description: 'Uses logical `and` operator',
                requiredPatterns: [{ pattern: '\\band\\b', message: 'Use the `and` operator.' }],
              },
            ],
          },
          quiz: {
            id: 'py-2-2-q',
            prompt: 'What does `not (True and False) or False` evaluate to?',
            options: [
              { id: 'a', label: 'False', errorExplanation: '`True and False` is `False`, and `not False` flips it to `True`. `True or False` is `True`.' },
              { id: 'b', label: 'True' },
              { id: 'c', label: 'None', errorExplanation: 'Boolean expressions always evaluate to a boolean (`True` or `False`), never `None`.' },
              { id: 'd', label: 'SyntaxError', errorExplanation: 'Parentheses and boolean operators are completely valid Python syntax.' },
            ],
            correctOptionId: 'b',
            hint: 'Evaluate inside the parentheses first: `True and False` -> `False`, then apply `not`.',
            explanation: '`True and False` is `False`; `not False` is `True`; `True or False` evaluates to `True`.',
          },
          practicalChallenge: {
            prompt:
              'Write `can_access(role, mfa_verified, suspended)`: return `"Granted"` only if `not suspended` AND (`role == "admin"` or `mfa_verified`). Otherwise return `"Blocked"`. Print `can_access("member", True, False)`.',
            starterCode: 'def can_access(role, mfa_verified, suspended):\n    # Implement access logic\n    pass\n\nprint(can_access("member", True, False))\n',
            hint: 'Use parentheses around `(role == "admin" or mfa_verified)` combined with `not suspended and (...)`.',
            solutionApproach: 'Group the `or` check inside parentheses so `not suspended` applies to both.',
            testCases: [
              {
                id: 'py-2-2-ch-1',
                description: 'Outputs "Granted" for verified member',
                expectedOutputContains: 'Granted',
              },
              {
                id: 'py-2-2-ch-2',
                description: 'Blocks suspended admins and unverified members',
                assertionCode: 'assert can_access("admin", False, True) == "Blocked" and can_access("member", False, False) == "Blocked"',
              },
            ],
          },
          completionCriteria: 'Pass logical gate exercise, boolean precedence quiz, and security challenge.',
        },
      ],
    },
    {
      level: 3,
      rankName: 'Explorer',
      chapterTitle: 'World 3: Loop Dimension',
      description: 'Automate repetition with for loops, while loops, break/continue, and nested grids.',
      topics: ['For loops', 'While loops', 'Break and continue', 'Nested loops'],
      lessons: [
        {
          id: 'py-3-1',
          worldId: 'python',
          chapterLevel: 3,
          orderInChapter: 1,
          title: 'For Loops, Range & Accumulators',
          subtitle: 'Iterate over sequences and numeric ranges without repetitive code.',
          estimatedMinutes: 8,
          conceptExplanation:
            'A `for` loop steps through each item of an iterable—such as `range(start, stop)`, a list, or a string—executing the loop body once per element. Combining a `for` loop with an accumulator variable lets you compute sums, counts, and filtered collections.',
          whyItMatters:
            'Whether processing 10 records or 10 million sensor samples, loops let a single concise block handle arbitrarily large workloads.',
          realWorldAnalogy:
            'Inspecting every cargo pod on a conveyor belt one by one and adding its weight to a running clipboard total.',
          syntaxDemonstration: {
            syntax: 'total = 0\nfor num in range(1, 6):\n    total += num\nprint("Sum:", total)',
            breakdown: [
              'range(1, 6) yields 1, 2, 3, 4, 5 (stop value 6 is excluded).',
              'total += num is shorthand for total = total + num.',
              'The final print runs once after the loop finishes.',
            ],
          },
          workingExamples: [
            {
              title: 'Counting Even Numbers',
              code: 'evens = []\nfor n in range(2, 11, 2):\n    evens.append(n)\nprint("Even sequence:", evens)',
              explanation: 'The third argument to `range(start, stop, step)` controls step size.',
            },
          ],
          interactiveExercise: {
            prompt:
              'Use a `for` loop with `range(1, 5)` to multiply numbers into `product` (starting at `1`) and print `Product: 24`.',
            starterCode: 'product = 1\n# Multiply product by each number in range(1, 5)\n\nprint(f"Product: {product}")\n',
            hint: 'Inside `for n in range(1, 5):`, write `product *= n`.',
            solutionApproach: 'Iterate `1..4` and multiply each integer into `product`.',
            testCases: [
              {
                id: 'py-3-1-ex-1',
                description: 'Prints "Product: 24"',
                expectedOutputContains: 'Product: 24',
              },
              {
                id: 'py-3-1-ex-2',
                description: 'Uses a for loop with range',
                requiredPatterns: [
                  { pattern: '\\bfor\\b', message: 'Use a `for` loop.' },
                  { pattern: 'range\\(', message: 'Use `range()`.' },
                ],
              },
            ],
          },
          quiz: {
            id: 'py-3-1-q',
            prompt: 'Which sequence of numbers does `range(2, 8, 2)` generate?',
            options: [
              { id: 'a', label: '2, 4, 6, 8', errorExplanation: 'Python `range(start, stop, step)` is half-open: the `stop` value `8` is always excluded.' },
              { id: 'b', label: '2, 4, 6' },
              { id: 'c', label: '0, 2, 4, 6', errorExplanation: 'Starting value is `2`, not `0`.' },
              { id: 'd', label: '2, 3, 4, 5, 6, 7', errorExplanation: 'The third parameter `2` sets the step increment to 2.' },
            ],
            correctOptionId: 'b',
            hint: 'Remember: `start` is inclusive, `stop` is exclusive, and `step` is 2.',
            explanation: '`range(2, 8, 2)` begins at 2, steps by 2, and stops strictly before 8: `[2, 4, 6]`.',
          },
          practicalChallenge: {
            prompt:
              'Write `sum_multiples_of_3(limit)` returning the sum of all integers from `1` up to and including `limit` that are divisible by 3 (`n % 3 == 0`). Print `sum_multiples_of_3(10)` (should be `18`).',
            starterCode: 'def sum_multiples_of_3(limit):\n    total = 0\n    # Loop 1..limit and add multiples of 3\n    return total\n\nprint(sum_multiples_of_3(10))\n',
            hint: 'Loop `for n in range(1, limit + 1):` and check `if n % 3 == 0: total += n`.',
            solutionApproach: 'Include `limit` via `limit + 1` and accumulate numbers divisible by 3.',
            testCases: [
              {
                id: 'py-3-1-ch-1',
                description: 'Outputs 18 for limit = 10',
                expectedOutputContains: '18',
              },
              {
                id: 'py-3-1-ch-2',
                description: 'Passes edge case limit = 15 (sum 45)',
                assertionCode: 'assert sum_multiples_of_3(15) == 45 and sum_multiples_of_3(2) == 0',
              },
            ],
          },
          completionCriteria: 'Pass factorial loop exercise, range quiz, and sum_multiples_of_3 challenge.',
        },
        {
          id: 'py-3-2',
          worldId: 'python',
          chapterLevel: 3,
          orderInChapter: 2,
          title: 'While Loops, Break, Continue & Nested Loops',
          subtitle: 'Master condition-driven loops, early exits, and 2D iteration.',
          estimatedMinutes: 9,
          conceptExplanation:
            'A `while` loop repeats as long as a condition stays `True`—ideal when the exact number of iterations is unknown beforehand. Inside any loop, `break` exits the loop immediately, `continue` skips to the next iteration, and nested loops iterate over grids or pairs.',
          whyItMatters:
            'Game loops, search algorithms, retry backoffs, and matrix operations all rely on `while`, `break`, `continue`, and nested traversal.',
          realWorldAnalogy:
            'Scanning rows and seats in a theater: outer loop steps through each row, inner loop checks each seat; `continue` skips reserved seats, and `break` stops once you find an empty VIP seat.',
          syntaxDemonstration: {
            syntax: 'for n in range(1, 10):\n    if n % 2 == 0:\n        continue\n    if n > 6:\n        break\n    print(n)',
            breakdown: [
              'continue skips printing even numbers.',
              'break terminates the loop completely once n exceeds 6.',
              'Output is 1, 3, 5.',
            ],
          },
          workingExamples: [
            {
              title: 'Nested Grid Coordinates',
              code: 'pairs = []\nfor row in range(2):\n    for col in range(3):\n        pairs.append((row, col))\nprint(pairs)',
              explanation: 'For every single step of the outer loop, the inner loop runs completely.',
            },
          ],
          interactiveExercise: {
            prompt:
              'Use a `while` loop starting at `count = 3` that counts down while `count > 0`, printing each number, then prints `"Liftoff"`.',
            starterCode: 'count = 3\n# Write while loop decrementing count\n\nprint("Liftoff")\n',
            hint: 'Inside `while count > 0:`, print `count` and decrement `count -= 1` so the loop terminates.',
            solutionApproach: 'Ensure `count` decrements every iteration to avoid an infinite loop.',
            testCases: [
              {
                id: 'py-3-2-ex-1',
                description: 'Prints 3, 2, 1, and Liftoff',
                expectedOutputContains: 'Liftoff',
              },
              {
                id: 'py-3-2-ex-2',
                description: 'Uses while loop and decrements count',
                requiredPatterns: [
                  { pattern: '\\bwhile\\b', message: 'Use a `while` loop.' },
                  { pattern: 'count\\s*[-=]', message: 'Update `count` inside the loop.' },
                ],
              },
            ],
          },
          quiz: {
            id: 'py-3-2-q',
            prompt: 'What happens when Python executes `continue` inside a loop?',
            options: [
              { id: 'a', label: 'It exits the loop permanently', errorExplanation: 'Exiting permanently is what `break` does, not `continue`.' },
              { id: 'b', label: 'It skips the rest of the current iteration and jumps to the next check' },
              { id: 'c', label: 'It pauses execution for one second', errorExplanation: '`continue` does not pause; it immediately advances control flow.' },
              { id: 'd', label: 'It restarts the entire program', errorExplanation: 'Control stays inside the enclosing loop.' },
            ],
            correctOptionId: 'b',
            hint: 'Think of `continue` as "skip this item and continue looping".',
            explanation: '`continue` bypasses any remaining statements in the current iteration and re-evaluates the loop header.',
          },
          practicalChallenge: {
            prompt:
              'Write `find_first_above(nums, threshold)` using a loop with `break` (or early return) to return the first number strictly greater than `threshold`, or `-1` if none exists. Print `find_first_above([4, 9, 15, 22], 10)`.',
            starterCode: 'def find_first_above(nums, threshold):\n    result = -1\n    # Loop through nums and break when found\n    return result\n\nprint(find_first_above([4, 9, 15, 22], 10))\n',
            hint: 'Check `if n > threshold: result = n; break`.',
            solutionApproach: 'Iterate `nums`, set `result` on first match, and `break` immediately.',
            testCases: [
              {
                id: 'py-3-2-ch-1',
                description: 'Prints 15 for threshold 10',
                expectedOutputContains: '15',
              },
              {
                id: 'py-3-2-ch-2',
                description: 'Returns -1 when no value exceeds threshold',
                assertionCode: 'assert find_first_above([1, 2, 3], 5) == -1 and find_first_above([3, 8, 9], 2) == 3',
              },
            ],
          },
          completionCriteria: 'Pass while countdown, continue/break quiz, and early-exit search challenge.',
        },
      ],
    },
    {
      level: 4,
      rankName: 'Developer',
      chapterTitle: 'World 4: Function Lab',
      description: 'Design reusable functions with parameters, return values, lexical scope, and recursion.',
      topics: ['Functions', 'Parameters', 'Return values', 'Scope', 'Recursion'],
      lessons: [
        {
          id: 'py-4-1',
          worldId: 'python',
          chapterLevel: 4,
          orderInChapter: 1,
          title: 'Functions, Parameters, Return & Scope',
          subtitle: 'Package logic into clean, testable units with isolated local state.',
          estimatedMinutes: 9,
          conceptExplanation:
            'Functions (`def name(params):`) encapsulate reusable computations. Parameters accept inputs, `return` sends a value back to the caller (unlike `print()`, which only displays text), and local variables live strictly inside the function scope so they do not pollute global state.',
          whyItMatters:
            'Functions eliminate duplicated code, simplify unit testing, and prevent accidental variable collisions across large codebases.',
          realWorldAnalogy:
            'A coffee machine takes parameters (beans, water), processes them internally in its own sealed chamber (local scope), and returns a finished espresso to whoever pressed the button.',
          syntaxDemonstration: {
            syntax: 'def apply_discount(price, percent=10):\n    saved = price * (percent / 100)\n    return price - saved\n\nfinal = apply_discount(200, 25)\nprint(final)',
            breakdown: [
              'percent=10 defines a default parameter value if omitted.',
              'saved is a local variable scoped strictly inside apply_discount.',
              'return hands back 150.0 so the caller can store or reuse it.',
            ],
          },
          workingExamples: [
            {
              title: 'Returning vs Printing',
              code: 'def area(w, h):\n    return w * h\n\ntotal_area = area(5, 4) + area(3, 2)\nprint("Combined area:", total_area)',
              explanation: 'Because `area()` returns a number, multiple calls can be added together directly.',
            },
          ],
          interactiveExercise: {
            prompt:
              'Define a function `celsius_to_fahrenheit(c)` that returns `(c * 9 / 5) + 32`. Print `celsius_to_fahrenheit(25)`.',
            starterCode: '# Define celsius_to_fahrenheit(c)\n\nprint(celsius_to_fahrenheit(25))\n',
            hint: 'Use `def celsius_to_fahrenheit(c):` and `return (c * 9 / 5) + 32`.',
            solutionApproach: 'Return the converted numeric value rather than printing inside the function.',
            testCases: [
              {
                id: 'py-4-1-ex-1',
                description: 'Prints 77.0',
                expectedOutputContains: '77',
              },
              {
                id: 'py-4-1-ex-2',
                description: 'Works for freezing and boiling points',
                assertionCode: 'assert celsius_to_fahrenheit(0) == 32 and celsius_to_fahrenheit(100) == 212',
              },
            ],
          },
          quiz: {
            id: 'py-4-1-q',
            prompt: 'If a function prints a number using `print()` but has no `return` statement, what value does calling it return?',
            options: [
              { id: 'a', label: '0', errorExplanation: 'Python never defaults return values to 0.' },
              { id: 'b', label: 'The printed text as a string', errorExplanation: '`print()` writes to standard output and returns `None`; it does not return text to the caller.' },
              { id: 'c', label: 'None' },
              { id: 'd', label: 'True', errorExplanation: 'Functions without `return` do not return booleans.' },
            ],
            correctOptionId: 'c',
            hint: 'Python uses a special singleton object representing "no value".',
            explanation: 'Every Python function without an explicit `return` value implicitly returns `None`.',
          },
          practicalChallenge: {
            prompt:
              'Write `clamp(value, low=0, high=100)` that returns `low` if `value < low`, `high` if `value > high`, or `value` otherwise. Print `clamp(135)` and `clamp(-5, 10, 50)`.',
            starterCode: 'def clamp(value, low=0, high=100):\n    # Return clamped number\n    pass\n\nprint(clamp(135), clamp(-5, 10, 50))\n',
            hint: 'Check `if value < low: return low`, `if value > high: return high`, `return value`.',
            solutionApproach: 'Use default parameters `low=0, high=100` and boundary guards.',
            testCases: [
              {
                id: 'py-4-1-ch-1',
                description: 'Prints "100 10"',
                expectedOutputContains: '100 10',
              },
              {
                id: 'py-4-1-ch-2',
                description: 'Preserves values already in range',
                assertionCode: 'assert clamp(42) == 42 and clamp(5, 0, 10) == 5',
              },
            ],
          },
          completionCriteria: 'Pass temperature converter, None return quiz, and clamp function challenge.',
        },
        {
          id: 'py-4-2',
          worldId: 'python',
          chapterLevel: 4,
          orderInChapter: 2,
          title: 'Recursion & Base Cases',
          subtitle: 'Solve self-similar problems cleanly by calling a function on smaller subproblems.',
          estimatedMinutes: 9,
          conceptExplanation:
            'Recursion occurs when a function calls itself to solve a smaller version of the same problem. Every valid recursive function has two essential parts: a **base case** that stops the recursion immediately, and a **recursive step** that moves strictly closer to the base case.',
          whyItMatters:
            'Trees, nested directories, JSON ASTs, and divide-and-conquer sorting algorithms (mergesort, quicksort) are naturally recursive.',
          realWorldAnalogy:
            'Opening nested Russian dolls: if the doll is solid (base case), stop; otherwise open it and repeat on the smaller doll inside (recursive step).',
          syntaxDemonstration: {
            syntax: 'def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)\n\nprint(factorial(5))',
            breakdown: [
              'if n <= 1: return 1 is the base case preventing infinite recursion.',
              'factorial(n - 1) shrinks n toward 1 on each call.',
            ],
          },
          workingExamples: [
            {
              title: 'Recursive Sum of List',
              code: 'def sum_list(items):\n    if not items:\n        return 0\n    return items[0] + sum_list(items[1:])\n\nprint(sum_list([3, 5, 7]))',
              explanation: 'Each call consumes the head element and recurses on the remaining slice.',
            },
          ],
          interactiveExercise: {
            prompt:
              'Complete the recursive `sum_to(n)` function so `sum_to(4)` returns `1 + 2 + 3 + 4 = 10`. Ensure `n <= 0` returns `0`.',
            starterCode: 'def sum_to(n):\n    if n <= 0:\n        return 0\n    # Recursive step below\n    \n\nprint(sum_to(4))\n',
            hint: 'Return `n + sum_to(n - 1)`.',
            solutionApproach: 'Combine `n` with the recursive result for `n - 1`.',
            testCases: [
              {
                id: 'py-4-2-ex-1',
                description: 'Prints 10 for sum_to(4)',
                expectedOutputContains: '10',
              },
              {
                id: 'py-4-2-ex-2',
                description: 'Calls sum_to recursively',
                requiredPatterns: [{ pattern: 'sum_to\\s*\\(', message: 'Call `sum_to()` recursively inside itself.' }],
                assertionCode: 'assert sum_to(6) == 21 and sum_to(0) == 0',
              },
            ],
          },
          quiz: {
            id: 'py-4-2-q',
            prompt: 'What error occurs if a recursive function forgets its base case?',
            options: [
              { id: 'a', label: 'It automatically stops after 10 calls', errorExplanation: 'Python does not guess when to stop your algorithm after 10 calls.' },
              { id: 'b', label: 'RecursionError (maximum recursion depth exceeded)' },
              { id: 'c', label: 'SyntaxError before running', errorExplanation: 'Missing a logical base case is a runtime bug, not a syntax error.' },
              { id: 'd', label: 'It returns 0', errorExplanation: 'Unbounded calls keep pushing frames onto the call stack until the limit trips.' },
            ],
            correctOptionId: 'b',
            hint: 'Think about the call stack filling up.',
            explanation: 'Without a reachable base case, each call pushes a new stack frame until Python raises `RecursionError`.',
          },
          practicalChallenge: {
            prompt:
              'Write a recursive `power(base, exp)` function (where `exp >= 0`) without using `**`. Print `power(2, 5)` (should be `32`).',
            starterCode: 'def power(base, exp):\n    # Base case exp == 0 returns 1\n    pass\n\nprint(power(2, 5))\n',
            hint: 'If `exp == 0: return 1`, else `return base * power(base, exp - 1)`.',
            solutionApproach: 'Multiply `base` by `power(base, exp - 1)` down to `exp == 0`.',
            testCases: [
              {
                id: 'py-4-2-ch-1',
                description: 'Prints 32 for power(2, 5)',
                expectedOutputContains: '32',
              },
              {
                id: 'py-4-2-ch-2',
                description: 'Handles exp = 0 and other powers without **',
                assertionCode: 'assert power(3, 0) == 1 and power(3, 4) == 81',
              },
            ],
          },
          completionCriteria: 'Pass recursive sum, RecursionError quiz, and recursive power challenge.',
        },
      ],
    },
    {
      level: 5,
      rankName: 'Engineer',
      chapterTitle: 'World 5: Data Structures',
      description: 'Master Lists, Tuples, Dictionaries, Sets, and String manipulation.',
      topics: ['Lists', 'Tuples', 'Dictionaries', 'Sets', 'Strings'],
      lessons: [
        {
          id: 'py-5-1',
          worldId: 'python',
          chapterLevel: 5,
          orderInChapter: 1,
          title: 'Lists, Tuples & String Processing',
          subtitle: 'Store ordered sequences, immutable coordinates, and slice text cleanly.',
          estimatedMinutes: 9,
          conceptExplanation:
            'A `list` (`[1, 2, 3]`) is a mutable ordered sequence supporting `.append()`, indexing, and slicing (`items[1:3]`). A `tuple` (`(10, 20)`) is an immutable ordered sequence great for fixed records. Strings (`str`) also support slicing and methods like `.strip()`, `.lower()`, and `.split()`.',
          whyItMatters:
            'Choosing between mutable lists and immutable tuples prevents accidental mutations while keeping data pipelines fast and expressive.',
          realWorldAnalogy:
            'A list is a whiteboard roster you can add or remove names from; a tuple is an engraved GPS coordinate pair that should never be half-edited.',
          syntaxDemonstration: {
            syntax: 'scores = [80, 92, 85]\nscores.append(95)\ncoords = (37.77, -122.41)\nwords = "  code verse  ".strip().split()',
            breakdown: [
              'scores.append(95) mutates the list in place.',
              'coords cannot be reassigned item-by-item because tuples are immutable.',
              'strip().split() trims outer whitespace and splits into ["code", "verse"].',
            ],
          },
          workingExamples: [
            {
              title: 'List Comprehension & Slicing',
              code: 'nums = [1, 2, 3, 4, 5]\nsquares = [n * n for n in nums if n % 2 == 1]\nprint(squares, nums[-2:])',
              explanation: 'List comprehensions build filtered/mapped lists concisely, and negative slices grab trailing items.',
            },
          ],
          interactiveExercise: {
            prompt:
              'Clean `raw = "  Python,Rust,SQL  "` by stripping whitespace, splitting on `","`, and printing the resulting list.',
            starterCode: 'raw = "  Python,Rust,SQL  "\n# Strip and split on comma\nlanguages = []\nprint(languages)\n',
            hint: 'Use `languages = raw.strip().split(",")`.',
            solutionApproach: 'Chain `.strip()` before `.split(",")` so no leading/trailing spaces remain.',
            testCases: [
              {
                id: 'py-5-1-ex-1',
                description: "Outputs ['Python', 'Rust', 'SQL']",
                expectedOutputContains: "['Python', 'Rust', 'SQL']",
              },
            ],
          },
          quiz: {
            id: 'py-5-1-q',
            prompt: 'Which statement best distinguishes a Python `tuple` from a `list`?',
            options: [
              { id: 'a', label: 'Tuples can only store numbers', errorExplanation: 'Tuples can store any mix of types, including strings, lists, and objects.' },
              { id: 'b', label: 'Tuples are immutable after creation, whereas lists can be modified in place' },
              { id: 'c', label: 'Lists do not preserve order', errorExplanation: 'Both lists and tuples preserve insertion order and support indexing.' },
              { id: 'd', label: 'Tuples cannot be indexed with [0]', errorExplanation: 'Tuples support indexing and slicing just like lists.' },
            ],
            correctOptionId: 'b',
            hint: 'Try calling `.append()` on `(1, 2)` versus `[1, 2]`.',
            explanation: 'Lists are mutable (`append`, `pop`, item assignment), whereas tuples are immutable sequences.',
          },
          practicalChallenge: {
            prompt:
              'Write `top_two(nums)` that returns a tuple `(highest, second_highest)` from a list of at least 2 numbers without mutating the original list. Print `top_two([12, 45, 7, 33])`.',
            starterCode: 'def top_two(nums):\n    # Sort a copy descending and return top 2 as a tuple\n    pass\n\nprint(top_two([12, 45, 7, 33]))\n',
            hint: 'Use `ordered = sorted(nums, reverse=True)` and `return (ordered[0], ordered[1])`.',
            solutionApproach: '`sorted()` returns a fresh list without modifying `nums`, allowing clean tuple extraction.',
            testCases: [
              {
                id: 'py-5-1-ch-1',
                description: 'Prints (45, 33)',
                expectedOutputContains: '(45, 33)',
              },
              {
                id: 'py-5-1-ch-2',
                description: 'Returns a tuple and does not mutate input list',
                assertionCode: 'src = [5, 1, 9]\nres = top_two(src)\nassert isinstance(res, tuple) and res == (9, 5) and src == [5, 1, 9]',
              },
            ],
          },
          completionCriteria: 'Pass string pipeline exercise, tuple quiz, and non-mutating top_two challenge.',
        },
        {
          id: 'py-5-2',
          worldId: 'python',
          chapterLevel: 5,
          orderInChapter: 2,
          title: 'Dictionaries & Sets',
          subtitle: 'Achieve instant key-value lookups and mathematical deduplication.',
          estimatedMinutes: 9,
          conceptExplanation:
            'A `dict` maps unique keys to values (`{"py": "Python"}`) with O(1) average lookup speed. A `set` (`{"a", "b"}`) stores unique unordered elements and supports fast membership checks, unions (`|`), and intersections (`&`).',
          whyItMatters:
            'Dictionaries power JSON APIs, caches, and frequency counters; sets eliminate duplicates and compute overlaps in milliseconds.',
          realWorldAnalogy:
            'A dictionary is a library card index (look up book shelf instantly by ISBN key); a set is a guest check-in roster where signing twice only records you once.',
          syntaxDemonstration: {
            syntax: 'xp = {"python": 120, "sql": 80}\nxp["rust"] = xp.get("rust", 0) + 50\nunique_tags = set(["api", "db", "api"])',
            breakdown: [
              'xp.get("rust", 0) safely returns 0 if "rust" is missing instead of raising KeyError.',
              'set(["api", "db", "api"]) collapses duplicates to {"api", "db"}.',
            ],
          },
          workingExamples: [
            {
              title: 'Word Frequency Counter',
              code: 'counts = {}\nfor word in ["go", "py", "go"]:\n    counts[word] = counts.get(word, 0) + 1\nprint(counts)',
              explanation: 'Using `.get(word, 0)` avoids extra `if word in counts:` boilerplate.',
            },
          ],
          interactiveExercise: {
            prompt:
              'Given `a = {"py", "js", "sql"}` and `b = {"sql", "rust", "js"}`, compute the common skills using set intersection (`&`) and print `sorted(a & b)`.',
            starterCode: 'a = {"py", "js", "sql"}\nb = {"sql", "rust", "js"}\n# Compute intersection and print sorted result\n',
            hint: 'Call `print(sorted(a & b))`.',
            solutionApproach: 'Use `&` to find elements present in both sets.',
            testCases: [
              {
                id: 'py-5-2-ex-1',
                description: "Prints ['js', 'sql']",
                expectedOutputContains: "['js', 'sql']",
              },
            ],
          },
          quiz: {
            id: 'py-5-2-q',
            prompt: 'Why use `inventory.get("laser", 0)` instead of `inventory["laser"]`?',
            options: [
              { id: 'a', label: '`.get()` converts strings into integers', errorExplanation: '`.get()` returns the stored value or the fallback default without converting types.' },
              { id: 'b', label: '`.get()` safely returns a default value if the key is missing instead of raising KeyError' },
              { id: 'c', label: 'Bracket lookup only works on lists', errorExplanation: 'Bracket lookup works on dictionaries too, but raises `KeyError` on missing keys.' },
              { id: 'd', label: '`.get()` deletes the key after reading', errorExplanation: '`.get()` is read-only; `.pop()` removes keys.' },
            ],
            correctOptionId: 'b',
            hint: 'What happens if `"laser"` is not in `inventory`?',
            explanation: '`dict.get(key, default)` prevents `KeyError` crashes when querying optional keys.',
          },
          practicalChallenge: {
            prompt:
              'Write `count_chars(text)` returning a dictionary mapping each non-space character to its count. Print `count_chars("a b a")["a"]` (should be `2`).',
            starterCode: 'def count_chars(text):\n    freq = {}\n    # Count each character ignoring spaces\n    return freq\n\nprint(count_chars("a b a")["a"])\n',
            hint: 'Loop `for ch in text:`: skip if `ch == " "`, otherwise `freq[ch] = freq.get(ch, 0) + 1`.',
            solutionApproach: 'Filter spaces and increment character counts using `.get()`.',
            testCases: [
              {
                id: 'py-5-2-ch-1',
                description: 'Outputs 2 for "a" in "a b a"',
                expectedOutputContains: '2',
              },
              {
                id: 'py-5-2-ch-2',
                description: 'Excludes spaces and counts all characters accurately',
                assertionCode: 'res = count_chars("code verse")\nassert " " not in res and res["e"] == 3 and res["c"] == 1',
              },
            ],
          },
          completionCriteria: 'Pass set intersection, dict.get quiz, and frequency counter challenge.',
        },
      ],
    },
    {
      level: 6,
      rankName: 'Architect',
      chapterTitle: 'World 6: Object-Oriented World',
      description: 'Model systems with classes, objects, encapsulation, inheritance, and polymorphism.',
      topics: ['Classes', 'Objects', 'Inheritance', 'Encapsulation', 'Polymorphism'],
      lessons: [
        {
          id: 'py-6-1',
          worldId: 'python',
          chapterLevel: 6,
          orderInChapter: 1,
          title: 'Classes, Inheritance & Polymorphism',
          subtitle: 'Bundle state and behavior into extensible object hierarchies.',
          estimatedMinutes: 10,
          conceptExplanation:
            'A `class` is a blueprint for creating objects (`instances`). `__init__` initializes attributes on `self`. **Encapsulation** protects internal state behind methods (like `_balance` with `deposit()`), **Inheritance** (`class Child(Parent):`) reuses shared behavior, and **Polymorphism** lets subclasses override methods like `speak()` or `area()` with specialized behavior.',
          whyItMatters:
            'Object-oriented modeling keeps complex UI components, game entities, and domain services modular and extendable without rewriting core logic.',
          realWorldAnalogy:
            'Vehicle is a base blueprint with `speed` and `move()`. ElectricCar and Drone inherit from Vehicle but override `move()`—one rolls on asphalt, the other flies.',
          syntaxDemonstration: {
            syntax: 'class Drone:\n    def __init__(self, callsign):\n        self.callsign = callsign\n        self._battery = 100\n    def status(self):\n        return f"{self.callsign}: {self._battery}%"',
            breakdown: [
              '__init__(self, ...) runs automatically when Drone("Nova") is instantiated.',
              'self refers to the specific object instance.',
              'Leading underscore _battery signals internal state managed by class methods.',
            ],
          },
          workingExamples: [
            {
              title: 'Inheritance & Method Override',
              code: 'class Unit:\n    def power(self):\n        return 10\n\nclass HeavyUnit(Unit):\n    def power(self):\n        return super().power() * 3\n\nprint([u.power() for u in [Unit(), HeavyUnit()]])',
              explanation: 'Calling `[u.power() ...]` demonstrates polymorphism: both objects share the same interface with different outputs.',
            },
          ],
          interactiveExercise: {
            prompt:
              'Create a class `Account` with `__init__(self, owner, balance=0)` and a `deposit(self, amount)` method that adds `amount` to `self.balance` if `amount > 0`. Instantiate `acc = Account("Ada", 50)`, call `acc.deposit(25)`, and print `acc.balance`.',
            starterCode: 'class Account:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n    # Add deposit method\n\nacc = Account("Ada", 50)\nacc.deposit(25)\nprint(acc.balance)\n',
            hint: 'Define `def deposit(self, amount):` checking `if amount > 0: self.balance += amount`.',
            solutionApproach: 'Guard against negative deposits and update `self.balance`.',
            testCases: [
              {
                id: 'py-6-1-ex-1',
                description: 'Prints 75',
                expectedOutputContains: '75',
              },
              {
                id: 'py-6-1-ex-2',
                description: 'Ignores non-positive deposits',
                assertionCode: 't = Account("Test", 10); t.deposit(-50); assert t.balance == 10',
              },
            ],
          },
          quiz: {
            id: 'py-6-1-q',
            prompt: 'What is `super()` primarily used for inside a Python subclass?',
            options: [
              { id: 'a', label: 'To make variables run twice as fast', errorExplanation: '`super()` resolves method lookup along the inheritance chain; it is not a speed booster.' },
              { id: 'b', label: 'To invoke a method or constructor defined on the parent class' },
              { id: 'c', label: 'To delete private attributes', errorExplanation: '`super()` never deletes attributes.' },
              { id: 'd', label: 'To convert a class into a dictionary', errorExplanation: '`super()` accesses parent class methods, not dictionaries.' },
            ],
            correctOptionId: 'b',
            hint: 'Think of extending `__init__` in a child class without duplicating parent setup.',
            explanation: '`super()` delegates to the parent class implementation so subclasses can extend rather than copy-paste parent logic.',
          },
          practicalChallenge: {
            prompt:
              'Create a base class `Shape` with `area(self)` returning `0`, and two subclasses `Square(side)` and `Rectangle(w, h)` overriding `area()`. Print `Square(4).area() + Rectangle(3, 5).area()` (should be `31`).',
            starterCode: 'class Shape:\n    def area(self):\n        return 0\n\n# Define Square(Shape) and Rectangle(Shape)\n\nprint(Square(4).area() + Rectangle(3, 5).area())\n',
            hint: 'Each subclass defines `__init__` to store dimensions and overrides `def area(self):` to return `side * side` or `w * h`.',
            solutionApproach: 'Demonstrate inheritance and polymorphism through overridden `area()` methods.',
            testCases: [
              {
                id: 'py-6-1-ch-1',
                description: 'Outputs 31',
                expectedOutputContains: '31',
              },
              {
                id: 'py-6-1-ch-2',
                description: 'Subclasses inherit from Shape',
                assertionCode: 'assert isinstance(Square(3), Shape) and isinstance(Rectangle(2, 4), Shape) and Square(5).area() == 25',
              },
            ],
          },
          completionCriteria: 'Pass Account class, super() quiz, and polymorphic Shape challenge.',
        },
      ],
    },
    {
      level: 7,
      rankName: 'Master',
      chapterTitle: 'World 7: Advanced Systems',
      description: 'Build resilient software with exception handling, modules, JSON APIs, file streams, and databases.',
      topics: ['File handling', 'Exception handling', 'Modules', 'APIs', 'Database integration'],
      lessons: [
        {
          id: 'py-7-1',
          worldId: 'python',
          chapterLevel: 7,
          orderInChapter: 1,
          title: 'Exception Handling, JSON Modules & Resilient Parsing',
          subtitle: 'Recover gracefully from malformed inputs and structured payloads.',
          estimatedMinutes: 10,
          conceptExplanation:
            'Real-world systems encounter corrupt files, invalid API payloads, and zero-division edge cases. `try / except / finally` catches specific exceptions (`ValueError`, `ZeroDivisionError`, `json.JSONDecodeError`) without crashing the entire process, while Python standard library modules like `json` and `math` provide battle-tested tooling.',
          whyItMatters:
            'Unhandled exceptions terminate production servers and lose user work; explicit exception handling isolates failures and returns clear diagnostics.',
          realWorldAnalogy:
            'A circuit breaker trips cleanly inside a single room (`except`) instead of letting a faulty toaster burn down the entire power grid.',
          syntaxDemonstration: {
            syntax: 'import json\ntry:\n    payload = json.loads(\'{"xp": 150}\')\n    print(payload["xp"])\nexcept json.JSONDecodeError:\n    print("Invalid JSON payload")',
            breakdown: [
              'import json loads the built-in JSON serialization module.',
              'try wraps operations that could raise runtime errors.',
              'except catches the exact error type so unrelated bugs are not silently hidden.',
            ],
          },
          workingExamples: [
            {
              title: 'Safe Division Helper',
              code: 'def safe_ratio(a, b):\n    try:\n        return round(a / b, 2)\n    except ZeroDivisionError:\n        return None\n\nprint(safe_ratio(10, 4), safe_ratio(10, 0))',
              explanation: 'Catching `ZeroDivisionError` returns `None` cleanly instead of halting execution.',
            },
          ],
          interactiveExercise: {
            prompt:
              'Complete `parse_int(raw, fallback=0)` using `try / except ValueError:` so `parse_int("42")` returns `42` and `parse_int("oops", -1)` returns `-1`. Print both.',
            starterCode: 'def parse_int(raw, fallback=0):\n    # Use try / except ValueError\n    pass\n\nprint(parse_int("42"), parse_int("oops", -1))\n',
            hint: 'Wrap `return int(raw)` in `try:` and `return fallback` in `except ValueError:`.',
            solutionApproach: 'Catch only `ValueError` during `int(raw)` conversion.',
            testCases: [
              {
                id: 'py-7-1-ex-1',
                description: 'Prints "42 -1"',
                expectedOutputContains: '42 -1',
              },
              {
                id: 'py-7-1-ex-2',
                description: 'Uses try and except ValueError',
                requiredPatterns: [
                  { pattern: '\\btry\\s*:', message: 'Use a `try:` block.' },
                  { pattern: 'except\\s+ValueError', message: 'Catch `ValueError` specifically.' },
                ],
              },
            ],
          },
          quiz: {
            id: 'py-7-1-q',
            prompt: 'Why should you catch specific exceptions (like `except ValueError:`) rather than a bare `except:`?',
            options: [
              { id: 'a', label: 'Bare `except:` is slower by 50x', errorExplanation: 'The issue is correctness and debuggability, not raw CPU speed.' },
              { id: 'b', label: 'A bare `except:` hides unexpected bugs, typos, and KeyboardInterrupt signals' },
              { id: 'c', label: 'Python forbids bare `except:` with a SyntaxError', errorExplanation: 'Python allows bare `except:` syntactically, though linters strongly warn against it.' },
              { id: 'd', label: 'Specific exceptions skip the `try` block', errorExplanation: 'The `try` block always executes normally.' },
            ],
            correctOptionId: 'b',
            hint: 'Imagine swallowing a `NameError` typo and thinking it was a bad user input.',
            explanation: 'Catching narrow exception classes prevents masking unrelated programming errors.',
          },
          practicalChallenge: {
            prompt:
              'Import `json` and write `extract_active_names(json_str)` that parses a JSON list of user objects (`{"name": str, "active": bool}`), returns names of active users, and returns `[]` if `json.JSONDecodeError` occurs. Print `extract_active_names(\'[{"name":"Ada","active":true},{"name":"Bob","active":false}]\')`.',
            starterCode: 'import json\n\ndef extract_active_names(json_str):\n    # Parse safely and return active user names\n    pass\n\nprint(extract_active_names(\'[{"name":"Ada","active":true},{"name":"Bob","active":false}]\'))\n',
            hint: 'Use `try: data = json.loads(json_str)` then `[u["name"] for u in data if u.get("active")]`, and `except json.JSONDecodeError: return []`.',
            solutionApproach: 'Combine safe JSON parsing with list comprehension filtering.',
            testCases: [
              {
                id: 'py-7-1-ch-1',
                description: "Prints ['Ada']",
                expectedOutputContains: "['Ada']",
              },
              {
                id: 'py-7-1-ch-2',
                description: 'Returns [] on malformed JSON without crashing',
                assertionCode: 'assert extract_active_names("{broken") == []',
              },
            ],
          },
          completionCriteria: 'Pass parse_int exercise, exception specificity quiz, and resilient JSON parser.',
        },
      ],
    },
    {
      level: 8,
      rankName: 'Grandmaster',
      chapterTitle: "World 8: Creator's Realm",
      description: 'Synthesize algorithms, state machines, automation scripts, and real-world software.',
      topics: ['Build practical applications', 'Automation projects', 'Mini games', 'Real-world software'],
      bossChallengeId: 'boss-python-1',
      lessons: [
        {
          id: 'py-8-1',
          worldId: 'python',
          chapterLevel: 8,
          orderInChapter: 1,
          title: 'State Pipelines & Automation Design',
          subtitle: 'Architect multi-step rule engines and automated data workflows.',
          estimatedMinutes: 12,
          conceptExplanation:
            'Real-world applications unify data structures, pure helper functions, classes, and defensive error handling into cohesive pipelines. Designing pure, deterministic state transitions makes automation scripts, games, and backend services easy to verify and scale.',
          whyItMatters:
            'Grandmaster engineers do not write tangled scripts—they compose clear data pipelines where every transformation step can be tested independently.',
          realWorldAnalogy:
            'An automated warehouse dispatcher sorts incoming orders, validates stock, deducts inventory atomically, and emits structured dispatch receipts.',
          syntaxDemonstration: {
            syntax: 'def process_orders(orders, stock):\n    fulfilled = []\n    for item, qty in orders:\n        if stock.get(item, 0) >= qty:\n            stock[item] -= qty\n            fulfilled.append((item, qty))\n    return fulfilled',
            breakdown: [
              'Pure orchestration function accepts explicit inputs (orders, stock).',
              'Atomic guard ensures stock never goes negative.',
              'Returns deterministic receipt list for downstream audit.',
            ],
          },
          workingExamples: [
            {
              title: 'Event Log Aggregator',
              code: 'events = [("login", 1), ("run", 3), ("login", 1)]\nsummary = {}\nfor kind, weight in events:\n    summary[kind] = summary.get(kind, 0) + weight\nprint(summary)',
              explanation: 'Aggregates raw event tuples into clean metric totals.',
            },
          ],
          interactiveExercise: {
            prompt:
              'Write `apply_commands(commands)` starting `x = 0`: `"inc"` adds 1, `"dec"` subtracts 1, `"double"` multiplies by 2. Print `apply_commands(["inc", "inc", "double", "dec"])` (should be `3`).',
            starterCode: 'def apply_commands(commands):\n    x = 0\n    # Process each command in order\n    return x\n\nprint(apply_commands(["inc", "inc", "double", "dec"]))\n',
            hint: 'Loop `for cmd in commands:` and update `x` using `if / elif`.',
            solutionApproach: 'Process sequential state transitions cleanly in a single loop.',
            testCases: [
              {
                id: 'py-8-1-ex-1',
                description: 'Prints 3',
                expectedOutputContains: '3',
              },
              {
                id: 'py-8-1-ex-2',
                description: 'Handles empty and multi-step sequences',
                assertionCode: 'assert apply_commands([]) == 0 and apply_commands(["inc", "double", "double"]) == 4',
              },
            ],
          },
          quiz: {
            id: 'py-8-1-q',
            prompt: 'Why is separating core calculation logic into pure functions (taking parameters and returning values) beneficial for real-world software?',
            options: [
              { id: 'a', label: 'Pure functions are easier to test, reuse, and debug without hidden side effects' },
              { id: 'b', label: 'Pure functions automatically connect to SQL databases', errorExplanation: 'Database I/O is a side effect, not an automatic feature of pure functions.' },
              { id: 'c', label: 'Pure functions eliminate the need for loops', errorExplanation: 'Pure functions frequently use loops or comprehensions internally.' },
              { id: 'd', label: 'Pure functions skip type errors at runtime', errorExplanation: 'Python still enforces runtime types inside pure functions.' },
            ],
            correctOptionId: 'a',
            hint: 'Think about predicting a function output when it only depends on its inputs.',
            explanation: 'Deterministic functions without hidden global mutations are predictable, composable, and effortless to unit test.',
          },
          practicalChallenge: {
            prompt:
              'Build `summarize_expenses(entries)` where `entries` is a list of `(category, amount)` tuples. Return a dictionary mapping each category to its total rounded to 2 decimals, ignoring negative amounts. Print `summarize_expenses([("cloud", 12.5), ("food", 8.2), ("cloud", 4.5), ("food", -3)])`.',
            starterCode: 'def summarize_expenses(entries):\n    totals = {}\n    # Accumulate non-negative amounts per category\n    return totals\n\nprint(summarize_expenses([("cloud", 12.5), ("food", 8.2), ("cloud", 4.5), ("food", -3)]))\n',
            hint: 'Unpack `for cat, amt in entries:`, skip `if amt < 0: continue`, and accumulate `round(totals.get(cat, 0) + amt, 2)`.',
            solutionApproach: 'Combine tuple unpacking, guard clauses, dictionary accumulation, and rounding.',
            testCases: [
              {
                id: 'py-8-1-ch-1',
                description: 'Computes cloud: 17.0 and food: 8.2',
                assertionCode: 'res = summarize_expenses([("cloud", 12.5), ("food", 8.2), ("cloud", 4.5), ("food", -3)]); assert res == {"cloud": 17.0, "food": 8.2}',
              },
            ],
          },
          completionCriteria: 'Pass command processor, architecture quiz, and expense aggregator challenge to unlock the Python Boss Battle.',
        },
      ],
    },
  ],
};
