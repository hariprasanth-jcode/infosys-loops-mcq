const QUESTIONS = [
  {
    id: 1,
    level: "Basic",
    topic: "for",
    topicLabel: "for loop",
    focus: "Step increment & loop termination",
    prompt: "What will be the output of the following Java code?",
    code: `int sum = 0;
for (int i = 1; i <= 5; i += 2) {
    sum += i;
}
System.out.println(sum);`,
    options: [
      "6",
      "10",
      "9",
      "15"
    ],
    correctIndex: 2,
    explanation:
      "The loop starts at i = 1 and increments by 2 each iteration (i += 2). It executes for i = 1, 3, and 5. When i becomes 7, the condition (7 <= 5) is false and the loop terminates. Thus, sum = 1 + 3 + 5 = 9.",
    traceHeaders: ["Iteration", "i (before check)", "i <= 5", "sum (after)", "i (after update)"],
    traceRows: [
      ["1", "1", "true", "0 + 1 = 1", "3"],
      ["2", "3", "true", "1 + 3 = 4", "5"],
      ["3", "5", "true", "4 + 5 = 9", "7"],
      ["4", "7", "false (exit)", "9", "—"]
    ]
  },
  {
    id: 2,
    level: "Basic",
    topic: "do-while",
    topicLabel: "do-while loop",
    focus: "Exit-controlled guarantee",
    prompt: "What will be the output of the following Java code?",
    code: `int x = 10;
do {
    System.out.print(x + " ");
    x++;
} while (x < 10);`,
    options: [
      "10",
      "Nothing is printed",
      "10 11",
      "Infinite loop"
    ],
    correctIndex: 0,
    explanation:
      "A do-while loop is exit-controlled: the body executes at least once before evaluating the condition. It prints 10, increments x to 11, then checks (11 < 10) which is false, ending the loop.",
    traceHeaders: ["Iteration", "x (at start)", "Printed", "x (after x++)", "x < 10"],
    traceRows: [
      ["1", "10", "10", "11", "false (exit)"]
    ]
  },
  {
    id: 3,
    level: "Basic",
    topic: "while",
    topicLabel: "while loop",
    focus: "Post-increment inside condition",
    prompt: "What will be the output of the following Java code?",
    code: `int i = 1;
while (i++ <= 3) {
    System.out.print(i + " ");
}`,
    options: [
      "1 2 3",
      "2 3 4",
      "1 2 3 4",
      "2 3"
    ],
    correctIndex: 1,
    explanation:
      "Post-increment (i++) compares the current value of i against 3 first, and immediately increments i before entering the loop body. So when 1 <= 3 is true, i becomes 2 before printing. This repeats for 2 <= 3 (prints 3) and 3 <= 3 (prints 4).",
    traceHeaders: ["Check #", "i (tested)", "i++ <= 3", "i (inside body)", "Printed"],
    traceRows: [
      ["1", "1", "true", "2", "2"],
      ["2", "2", "true", "3", "3"],
      ["3", "3", "true", "4", "4"],
      ["4", "4", "false (exit)", "5", "—"]
    ]
  },
  {
    id: 4,
    level: "Intermediate",
    topic: "for",
    topicLabel: "for loop",
    focus: "Trailing semicolon trap",
    prompt: "What will be the output of the following Java code?",
    code: `int i;
for (i = 0; i < 5; i++);
{
    System.out.println(i);
}`,
    options: [
      "0 1 2 3 4",
      "4",
      "5",
      "Compilation error"
    ],
    correctIndex: 2,
    explanation:
      "The semicolon right after the for header terminates the loop with an empty body. The loop runs 5 times until i becomes 5 (failing i < 5). Because i was declared outside the loop, it remains in scope and the standalone block prints 5 once.",
    traceHeaders: ["Step", "i", "i < 5", "Action"],
    traceRows: [
      ["Init", "0", "true", "Empty body; i++ -> 1"],
      ["Iter 2..5", "1..4", "true", "Empty body; i++ -> 5"],
      ["Check", "5", "false", "Loop exits"],
      ["Block", "5", "—", "Prints 5"]
    ]
  },
  {
    id: 5,
    level: "Intermediate",
    topic: "while",
    topicLabel: "while loop",
    focus: "continue skipping update statement",
    prompt: "What happens when the following Java code is executed?",
    code: `int i = 0;
while (i < 4) {
    if (i == 2) {
        continue;
    }
    System.out.print(i + " ");
    i++;
}`,
    options: [
      "Prints 0 1 3",
      "Prints 0 1 2 3",
      "Compilation error",
      "Prints 0 1 and enters an infinite loop"
    ],
    correctIndex: 3,
    explanation:
      "For i = 0 and i = 1, it prints 0 1 and increments i. When i becomes 2, (i == 2) is true and continue jumps directly back to while (i < 4), skipping both print and i++. Since i remains 2 forever, the loop never terminates.",
    traceHeaders: ["Iteration", "i (at start)", "i == 2", "Action", "i (at end)"],
    traceRows: [
      ["1", "0", "false", "Prints 0, i++", "1"],
      ["2", "1", "false", "Prints 1, i++", "2"],
      ["3", "2", "true", "continue (skips print & i++)", "2"],
      ["4+", "2", "true", "Repeats indefinitely (infinite loop)", "2"]
    ]
  },
  {
    id: 6,
    level: "Intermediate",
    topic: "do-while",
    topicLabel: "do-while loop",
    focus: "Condition check vs. break statement",
    prompt: "What will be the output of the following Java code?",
    code: `int count = 0;
int num = 5;
do {
    num -= 2;
    count++;
    if (num <= 0) {
        break;
    }
} while (num > 1);
System.out.println(count + " " + num);`,
    options: [
      "3 1",
      "3 -1",
      "2 0",
      "2 1"
    ],
    correctIndex: 3,
    explanation:
      "In iteration 1, num becomes 3 and count becomes 1 (3 > 1 is true). In iteration 2, num becomes 1 and count becomes 2. Since num <= 0 is false, break is not triggered; then while (1 > 1) evaluates to false and the loop exits cleanly, printing 2 1.",
    traceHeaders: ["Iteration", "num (after -=2)", "count", "num <= 0", "num > 1"],
    traceRows: [
      ["1", "3", "1", "false", "true (continue)"],
      ["2", "1", "2", "false", "false (exit)"]
    ]
  },
  {
    id: 7,
    level: "Intermediate",
    topic: "nested",
    topicLabel: "nested loop",
    focus: "Triangular pattern iteration count",
    prompt: "How many times will '*' be printed by the following Java code?",
    code: `for (int i = 1; i <= 4; i++) {
    for (int j = 1; j <= i; j++) {
        System.out.print("*");
    }
}`,
    options: [
      "10",
      "6",
      "4",
      "16"
    ],
    correctIndex: 0,
    explanation:
      "The inner loop runs i times for each outer iteration i = 1, 2, 3, 4. Total '*' printed = 1 + 2 + 3 + 4 = 10.",
    traceHeaders: ["Outer i", "Inner j values", "Stars printed", "Cumulative"],
    traceRows: [
      ["1", "1", "1", "1"],
      ["2", "1, 2", "2", "3"],
      ["3", "1, 2, 3", "3", "6"],
      ["4", "1, 2, 3, 4", "4", "10"]
    ]
  },
  {
    id: 8,
    level: "Advanced",
    topic: "nested",
    topicLabel: "nested loop",
    focus: "break scope inside nested loops",
    prompt: "What will be the output of the following Java code?",
    code: `for (int i = 1; i <= 3; i++) {
    for (int j = 1; j <= 3; j++) {
        if (i == j) {
            break;
        }
        System.out.print(i + "" + j + " ");
    }
}`,
    options: [
      "12 13 21 23 31 32",
      "11 22 33",
      "21 31 32",
      "Nothing is printed"
    ],
    correctIndex: 2,
    explanation:
      "An unlabeled break exits only the innermost loop. When i = 1, j = 1 hits i == j and breaks immediately. When i = 2, j = 1 prints 21, then j = 2 breaks. When i = 3, j = 1 and j = 2 print 31 32, then j = 3 breaks.",
    traceHeaders: ["i", "j", "i == j", "Action / Output"],
    traceRows: [
      ["1", "1", "true", "break inner loop"],
      ["2", "1", "false", "prints 21"],
      ["2", "2", "true", "break inner loop"],
      ["3", "1", "false", "prints 31"],
      ["3", "2", "false", "prints 32"],
      ["3", "3", "true", "break inner loop"]
    ]
  },
  {
    id: 9,
    level: "Advanced",
    topic: "nested",
    topicLabel: "nested loop",
    focus: "Outer variable not re-initialized",
    prompt: "What will be the output of the following Java code?",
    code: `int total = 0;
int j = 1;
for (int i = 1; i <= 3; i++) {
    while (j <= 2) {
        total += i * j;
        j++;
    }
}
System.out.println(total);`,
    options: [
      "18",
      "3",
      "9",
      "6"
    ],
    correctIndex: 1,
    explanation:
      "Notice j = 1 is initialized outside the for loop and is never reset. During i = 1, the while loop runs for j = 1 and j = 2 (total = 1*1 + 1*2 = 3) and leaves j = 3. For i = 2 and i = 3, while (3 <= 2) is immediately false.",
    traceHeaders: ["i", "j (at start of while)", "j <= 2", "total (after)"],
    traceRows: [
      ["1", "1", "true", "0 + (1*1) = 1 (j->2)"],
      ["1", "2", "true", "1 + (1*2) = 3 (j->3)"],
      ["1", "3", "false", "3"],
      ["2", "3", "false (skipped)", "3"],
      ["3", "3", "false (skipped)", "3"]
    ]
  },
  {
    id: 10,
    level: "Advanced",
    topic: "do-while",
    topicLabel: "nested + do-while",
    focus: "continue inside do-while nested in for",
    prompt: "What will be the output of the following Java code?",
    code: `int result = 0;
for (int i = 1; i <= 3; i++) {
    int j = i;
    do {
        if (j % 2 == 0) {
            j++;
            continue;
        }
        result += j;
        j++;
    } while (j <= 3);
}
System.out.println(result);`,
    options: [
      "10",
      "7",
      "12",
      "14"
    ],
    correctIndex: 0,
    explanation:
      "In a do-while loop, continue jumps directly to the while condition check. For i = 1: odd values 1 and 3 are added (result = 4). For i = 2: j = 2 is even so it increments to 3 and continues to while (3 <= 3), then adds 3 (result = 7). For i = 3: adds 3 (result = 10).",
    traceHeaders: ["i", "j", "j % 2 == 0", "result (after)", "while (j <= 3)"],
    traceRows: [
      ["1", "1", "false", "0 + 1 = 1 (j->2)", "2 <= 3 (true)"],
      ["1", "2", "true (continue)", "1 (j->3)", "3 <= 3 (true)"],
      ["1", "3", "false", "1 + 3 = 4 (j->4)", "4 <= 3 (false)"],
      ["2", "2", "true (continue)", "4 (j->3)", "3 <= 3 (true)"],
      ["2", "3", "false", "4 + 3 = 7 (j->4)", "4 <= 3 (false)"],
      ["3", "3", "false", "7 + 3 = 10 (j->4)", "4 <= 3 (false)"]
    ]
  },
  {
    id: 11,
    level: "Basic",
    topic: "while",
    topicLabel: "while loop · missing line",
    focus: "Find the missing line — reverse step update",
    prompt: "Which missing line should replace // ____ MISSING LINE ____ so the code prints 10 8 6 4 2?",
    code: `int i = 10;
while (i >= 2) {
    System.out.print(i + " ");
    // ____ MISSING LINE ____
}`,
    options: [
      "i -= 2;",
      "i += 2;",
      "i--;",
      "i /= 2;"
    ],
    correctIndex: 0,
    explanation:
      "Starting at i = 10 and stepping down by 2 (i -= 2;) produces 10, 8, 6, 4, 2. When i becomes 0, (0 >= 2) is false and the loop terminates.",
    traceHeaders: ["Iteration", "i (before print)", "Printed", "i (after i -= 2)", "i >= 2"],
    traceRows: [
      ["1", "10", "10", "8", "true"],
      ["2", "8", "8", "6", "true"],
      ["3", "6", "6", "4", "true"],
      ["4", "4", "4", "2", "true"],
      ["5", "2", "2", "0", "false (exit)"]
    ]
  },
  {
    id: 12,
    level: "Basic",
    topic: "for",
    topicLabel: "for loop · missing line",
    focus: "Find the missing line — factorial accumulator",
    prompt: "Which missing line should replace // ____ MISSING LINE ____ so the code prints 120 (factorial of 5)?",
    code: `int fact = 1;
for (int i = 1; i <= 5; i++) {
    // ____ MISSING LINE ____
}
System.out.println(fact);`,
    options: [
      "fact += i;",
      "fact = i * i;",
      "fact = fact * 5;",
      "fact *= i;"
    ],
    correctIndex: 3,
    explanation:
      "To compute 5! = 1 * 2 * 3 * 4 * 5, fact must be multiplied by the loop counter i on every iteration using fact *= i;. Using fact += i; would instead compute 1 + 15 = 16.",
    traceHeaders: ["Iteration", "i", "Operation", "fact (after)"],
    traceRows: [
      ["1", "1", "1 * 1", "1"],
      ["2", "2", "1 * 2", "2"],
      ["3", "3", "2 * 3", "6"],
      ["4", "4", "6 * 4", "24"],
      ["5", "5", "24 * 5", "120"]
    ]
  },
  {
    id: 13,
    level: "Intermediate",
    topic: "while",
    topicLabel: "while loop · missing line",
    focus: "Find the missing line — reverse a number",
    prompt: "Which missing line should replace // ____ MISSING LINE ____ so the code reverses num = 1234 and prints 4321?",
    code: `int num = 1234;
int rev = 0;
while (num > 0) {
    int digit = num % 10;
    // ____ MISSING LINE ____
    num /= 10;
}
System.out.println(rev);`,
    options: [
      "rev = rev * 10 + digit;",
      "rev += digit;",
      "rev = digit * 10 + rev;",
      "rev = num * 10 + digit;"
    ],
    correctIndex: 0,
    explanation:
      "Multiplying rev by 10 shifts previously extracted digits one place to the left before appending the new last digit: rev = rev * 10 + digit;.",
    traceHeaders: ["Iteration", "num (start)", "digit = num % 10", "rev = rev * 10 + digit", "num /= 10"],
    traceRows: [
      ["1", "1234", "4", "0 * 10 + 4 = 4", "123"],
      ["2", "123", "3", "4 * 10 + 3 = 43", "12"],
      ["3", "12", "2", "43 * 10 + 2 = 432", "1"],
      ["4", "1", "1", "432 * 10 + 1 = 4321", "0 (exit)"]
    ]
  },
  {
    id: 14,
    level: "Intermediate",
    topic: "do-while",
    topicLabel: "do-while loop · missing line",
    focus: "Find the missing line — count digits",
    prompt: "Which missing line should replace // ____ MISSING LINE ____ so the code prints 3 (number of digits in 508)?",
    code: `int n = 508;
int digits = 0;
do {
    digits++;
    // ____ MISSING LINE ____
} while (n > 0);
System.out.println(digits);`,
    options: [
      "n %= 10;",
      "n -= 10;",
      "n /= 10;",
      "n--;"
    ],
    correctIndex: 2,
    explanation:
      "Integer division n /= 10; removes the rightmost digit on each iteration (508 -> 50 -> 5 -> 0). Using do-while also ensures n = 0 counts as 1 digit.",
    traceHeaders: ["Iteration", "digits", "n /= 10", "n > 0"],
    traceRows: [
      ["1", "1", "508 / 10 = 50", "true"],
      ["2", "2", "50 / 10 = 5", "true"],
      ["3", "3", "5 / 10 = 0", "false (exit)"]
    ]
  },
  {
    id: 15,
    level: "Advanced",
    topic: "nested",
    topicLabel: "nested loop · missing line",
    focus: "Find the missing line — skip diagonal pairs",
    prompt: "Which missing line should replace // ____ MISSING LINE ____ so the code prints 12 13 21 23 31 32?",
    code: `for (int i = 1; i <= 3; i++) {
    for (int j = 1; j <= 3; j++) {
        // ____ MISSING LINE ____
        System.out.print(i + "" + j + " ");
    }
}`,
    options: [
      "if (i == j) break;",
      "if (i != j) continue;",
      "if (i == j) continue;",
      "if (i == j) return;"
    ],
    correctIndex: 2,
    explanation:
      "Using if (i == j) continue; skips printing only when i equals j (11, 22, 33) and continues the inner loop to remaining j values. In contrast, break (as in Q8) would exit the inner loop early and skip 12 and 13.",
    traceHeaders: ["i", "j", "i == j", "Action / Output"],
    traceRows: [
      ["1", "1", "true", "continue (skips 11)"],
      ["1", "2, 3", "false", "prints 12 13"],
      ["2", "2", "true", "continue (skips 22)"],
      ["2", "1, 3", "false", "prints 21 23"],
      ["3", "3", "true", "continue (skips 33)"],
      ["3", "1, 2", "false", "prints 31 32"]
    ]
  },
  {
    id: 16,
    level: "Intermediate",
    topic: "for",
    topicLabel: "for loop",
    focus: "Multiple loop variables with comma operator",
    prompt: "What will be the output of the following Java code?",
    code: `int count = 0;
for (int i = 1, j = 10; i < j; i += 2, j -= 3) {
    count++;
}
System.out.println(count);`,
    options: [
      "2",
      "1",
      "3",
      "4"
    ],
    correctIndex: 0,
    explanation:
      "A for loop can initialize and update multiple variables separated by commas. Iteration 1: (1 < 10) is true, count = 1, then i = 3, j = 7. Iteration 2: (3 < 7) is true, count = 2, then i = 5, j = 4. Next check (5 < 4) is false, so the loop exits.",
    traceHeaders: ["Check #", "i", "j", "i < j", "count (after)"],
    traceRows: [
      ["1", "1", "10", "true", "1 (i->3, j->7)"],
      ["2", "3", "7", "true", "2 (i->5, j->4)"],
      ["3", "5", "4", "false (exit)", "2"]
    ]
  },
  {
    id: 17,
    level: "Intermediate",
    topic: "while",
    topicLabel: "while loop · missing line",
    focus: "Find the missing line — Euclidean GCD",
    prompt: "Which missing line should replace // ____ MISSING LINE ____ so the code computes and prints 6 (the GCD of 48 and 18)?",
    code: `int a = 48, b = 18;
while (b != 0) {
    int temp = b;
    // ____ MISSING LINE ____
    a = temp;
}
System.out.println(a);`,
    options: [
      "b = a % b;",
      "b = a / b;",
      "b = temp % a;",
      "b -= a;"
    ],
    correctIndex: 0,
    explanation:
      "Euclidean algorithm replaces (a, b) with (b, a % b) until b becomes 0. Storing b in temp first allows b = a % b; before assigning a = temp;.",
    traceHeaders: ["Iteration", "a (start)", "b (start)", "b = a % b", "a = temp"],
    traceRows: [
      ["1", "48", "18", "48 % 18 = 12", "18"],
      ["2", "18", "12", "18 % 12 = 6", "12"],
      ["3", "12", "6", "12 % 6 = 0", "6 (exit)"]
    ]
  },
  {
    id: 18,
    level: "Intermediate",
    topic: "do-while",
    topicLabel: "do-while loop",
    focus: "Post-decrement inside while condition",
    prompt: "What will be the output of the following Java code?",
    code: `int x = 3;
do {
    System.out.print(x + " ");
} while (x-- > 0);`,
    options: [
      "3 2 1",
      "3 2 1 0",
      "2 1 0",
      "3 2"
    ],
    correctIndex: 1,
    explanation:
      "Post-decrement (x--) compares the current value of x against 0 first, then decrements x. When x is 1, (1 > 0) is true and x becomes 0, so the loop runs once more and prints 0 before (0 > 0) evaluates to false.",
    traceHeaders: ["Iteration", "Printed", "Condition tested", "x (after x--)"],
    traceRows: [
      ["1", "3", "3 > 0 (true)", "2"],
      ["2", "2", "2 > 0 (true)", "1"],
      ["3", "1", "1 > 0 (true)", "0"],
      ["4", "0", "0 > 0 (false, exit)", "-1"]
    ]
  },
  {
    id: 19,
    level: "Intermediate",
    topic: "nested",
    topicLabel: "nested loop",
    focus: "Unique pair iteration with j = i + 1",
    prompt: "What will be the output of the following Java code?",
    code: `int count = 0;
for (int i = 1; i <= 4; i++) {
    for (int j = i + 1; j <= 4; j++) {
        if ((i + j) % 2 == 0) {
            count++;
        }
    }
}
System.out.println(count);`,
    options: [
      "2",
      "3",
      "4",
      "6"
    ],
    correctIndex: 0,
    explanation:
      "The inner loop checks unordered pairs (i, j) with i < j from {1, 2, 3, 4}: (1,2), (1,3), (1,4), (2,3), (2,4), (3,4). Only (1,3) -> 4 and (2,4) -> 6 have even sums, so count is 2.",
    traceHeaders: ["i", "j values checked", "Pairs with even (i + j)", "count"],
    traceRows: [
      ["1", "2, 3, 4", "(1, 3)", "1"],
      ["2", "3, 4", "(2, 4)", "2"],
      ["3", "4", "none", "2"],
      ["4", "— (5 <= 4 false)", "none", "2"]
    ]
  },
  {
    id: 20,
    level: "Intermediate",
    topic: "for",
    topicLabel: "for loop",
    focus: "Modifying loop counter inside loop body",
    prompt: "What will be the output of the following Java code?",
    code: `int sum = 0;
for (int i = 1; i <= 6; i++) {
    if (i % 2 == 0) {
        i++;
    }
    sum += i;
}
System.out.println(sum);`,
    options: [
      "9",
      "16",
      "12",
      "21"
    ],
    correctIndex: 1,
    explanation:
      "When i is even (2, 4, 6), i++ inside the body advances i to 3, 5, and 7 respectively before adding to sum, and the for-header i++ runs afterward. Thus sum adds 1 + 3 + 5 + 7 = 16.",
    traceHeaders: ["i (at check)", "i % 2 == 0", "i (added to sum)", "sum", "i (after header i++)"],
    traceRows: [
      ["1", "false", "1", "1", "2"],
      ["2", "true (i++ -> 3)", "3", "4", "4"],
      ["4", "true (i++ -> 5)", "5", "9", "6"],
      ["6", "true (i++ -> 7)", "7", "16", "8 (exit)"]
    ]
  },
  {
    id: 21,
    level: "Advanced",
    topic: "nested",
    topicLabel: "nested loop",
    focus: "Labeled break exiting outer loop",
    prompt: "What will be the output of the following Java code?",
    code: `int total = 0;
outer:
for (int i = 1; i <= 3; i++) {
    for (int j = 1; j <= 3; j++) {
        if (i + j == 4) {
            break outer;
        }
        total += j;
    }
}
System.out.println(total);`,
    options: [
      "6",
      "4",
      "3",
      "18"
    ],
    correctIndex: 2,
    explanation:
      "When i = 1: j = 1 adds 1 (total = 1), j = 2 adds 2 (total = 3), and j = 3 satisfies (1 + 3 == 4). break outer; immediately exits the outer loop as well, so total stays 3.",
    traceHeaders: ["i", "j", "i + j == 4", "total / Action"],
    traceRows: [
      ["1", "1", "false (2)", "total = 0 + 1 = 1"],
      ["1", "2", "false (3)", "total = 1 + 2 = 3"],
      ["1", "3", "true (4)", "break outer (exits both loops)"]
    ]
  },
  {
    id: 22,
    level: "Advanced",
    topic: "nested",
    topicLabel: "nested loop",
    focus: "Labeled continue skipping to outer iteration",
    prompt: "What will be the output of the following Java code?",
    code: `int sum = 0;
outer:
for (int i = 1; i <= 3; i++) {
    for (int j = 1; j <= 3; j++) {
        if (j == 2) {
            continue outer;
        }
        sum += i * j;
    }
}
System.out.println(sum);`,
    options: [
      "3",
      "24",
      "12",
      "6"
    ],
    correctIndex: 3,
    explanation:
      "For each outer i (1, 2, 3), j = 1 adds i * 1 to sum. When j == 2, continue outer; abandons the rest of the inner loop (including j = 3) and proceeds directly to i++. Thus sum = 1 + 2 + 3 = 6.",
    traceHeaders: ["i", "j", "j == 2", "Action / sum"],
    traceRows: [
      ["1", "1", "false", "sum = 0 + 1 = 1"],
      ["1", "2", "true", "continue outer (i -> 2)"],
      ["2", "1", "false", "sum = 1 + 2 = 3"],
      ["2", "2", "true", "continue outer (i -> 3)"],
      ["3", "1", "false", "sum = 3 + 3 = 6"],
      ["3", "2", "true", "continue outer (i -> 4, exit)"]
    ]
  },
  {
    id: 23,
    level: "Advanced",
    topic: "while",
    topicLabel: "while loop · missing line",
    focus: "Find the missing line — binary to decimal",
    prompt: "Which missing line should replace // ____ MISSING LINE ____ so the code converts binary 1011 to decimal and prints 11?",
    code: `int bin = 1011;
int dec = 0;
int base = 1;
while (bin > 0) {
    int last = bin % 10;
    dec += last * base;
    // ____ MISSING LINE ____
    bin /= 10;
}
System.out.println(dec);`,
    options: [
      "base += 2;",
      "base *= 10;",
      "base *= 2;",
      "base++;"
    ],
    correctIndex: 2,
    explanation:
      "Each binary digit position represents a power of 2 (1, 2, 4, 8, ...). Multiplying base by 2 (base *= 2;) after each digit computes 1*1 + 1*2 + 0*4 + 1*8 = 11.",
    traceHeaders: ["Iteration", "bin", "last", "dec (after)", "base (after *= 2)"],
    traceRows: [
      ["1", "1011", "1", "0 + 1*1 = 1", "2"],
      ["2", "101", "1", "1 + 1*2 = 3", "4"],
      ["3", "10", "0", "3 + 0*4 = 3", "8"],
      ["4", "1", "1", "3 + 1*8 = 11", "16 (bin=0, exit)"]
    ]
  },
  {
    id: 24,
    level: "Advanced",
    topic: "do-while",
    topicLabel: "nested + do-while",
    focus: "Shared state modified by nested while & do-while",
    prompt: "What will be the output of the following Java code?",
    code: `int n = 10;
int steps = 0;
while (n > 1) {
    do {
        n -= 3;
        steps++;
    } while (n > 5);
    n += 1;
}
System.out.println(steps + " " + n);`,
    options: [
      "4 1",
      "3 1",
      "4 0",
      "5 1"
    ],
    correctIndex: 0,
    explanation:
      "Outer 1 (n=10): do-while runs twice (10->7->4, steps=2), then n += 1 makes n=5. Outer 2 (n=5): do-while runs once (5->2, steps=3), then n=3. Outer 3 (n=3): do-while runs once (3->0, steps=4), then n=1. Now (1 > 1) is false, printing 4 1.",
    traceHeaders: ["Outer iter", "n (start)", "Inner do-while (n -= 3)", "steps", "n (after n += 1)"],
    traceRows: [
      ["1", "10", "10->7 (>5), 7->4 (<=5)", "2", "5"],
      ["2", "5", "5->2 (<=5)", "3", "3"],
      ["3", "3", "3->0 (<=5)", "4", "1 (exit)"]
    ]
  },
  {
    id: 25,
    level: "Advanced",
    topic: "nested",
    topicLabel: "nested loop · missing line",
    focus: "Find the missing line — count primes from 2 to 10",
    prompt: "Which missing line should replace // ____ MISSING LINE ____ so the code counts prime numbers from 2 to 10 and prints 4?",
    code: `int primes = 0;
for (int n = 2; n <= 10; n++) {
    boolean isPrime = true;
    for (int d = 2; d * d <= n; d++) {
        // ____ MISSING LINE ____
    }
    if (isPrime) {
        primes++;
    }
}
System.out.println(primes);`,
    options: [
      "if (n % d == 0) { isPrime = false; break; }",
      "if (n % d != 0) { isPrime = false; break; }",
      "if (n % d == 0) { isPrime = true; continue; }",
      "if (d % n == 0) { isPrime = false; break; }"
    ],
    correctIndex: 0,
    explanation:
      "If any divisor d (where 2 <= d <= sqrt(n)) divides n evenly (n % d == 0), n is composite, so we set isPrime = false and break out of the inner loop. Primes found in [2..10] are 2, 3, 5, 7 (count = 4).",
    traceHeaders: ["n", "d checked (d*d <= n)", "Divisible (n % d == 0)?", "isPrime", "primes"],
    traceRows: [
      ["2, 3", "none (4 > n)", "—", "true", "2"],
      ["4", "d = 2", "yes (4 % 2 == 0 -> break)", "false", "2"],
      ["5", "d = 2", "no", "true", "3"],
      ["6", "d = 2", "yes (break)", "false", "3"],
      ["7", "d = 2", "no", "true", "4"],
      ["8, 9, 10", "d = 2 or 3", "yes (break)", "false", "4"]
    ]
  },
  {
    id: 26,
    level: "Intermediate",
    topic: "arrays",
    topicLabel: "1D array · while",
    focus: "Two-pointer compound condition with asymmetric steps",
    prompt: "What will be the output of the following Java code?",
    code: `int[] arr = {3, 6, 10, 9, 2, 8, 1, 5};
int l = 0, r = arr.length - 1, res = 0;
while (l <= r && ((arr[l] + arr[r]) % 2 == 0 || arr[l] < arr[r])) {
    res += arr[r] - arr[l];
    l++;
    r -= 2;
}
System.out.println(res + " " + l + " " + r);`,
    options: [
      "4 3 1",
      "9 3 1",
      "3 2 3",
      "4 2 3"
    ],
    correctIndex: 3,
    explanation:
      "At (l=0, r=7): 3+5=8 (even), res = 5-3 = 2, then l=1, r=5. At (l=1, r=5): 6+8=14 (even), res = 2 + (8-6) = 4, then l=2, r=3. At (l=2, r=3): 10+9=19 (odd) and 10 < 9 is false, so the loop exits with res=4, l=2, r=3.",
    traceHeaders: ["Step", "l, r", "arr[l], arr[r]", "(sum even) || (arr[l] < arr[r])", "res (after)", "next l, r"],
    traceRows: [
      ["1", "0, 7", "3, 5", "8 even -> true", "0 + (5 - 3) = 2", "1, 5"],
      ["2", "1, 5", "6, 8", "14 even -> true", "2 + (8 - 6) = 4", "2, 3"],
      ["3", "2, 3", "10, 9", "19 odd || 10 < 9 -> false (exit)", "4", "2, 3"]
    ]
  },
  {
    id: 27,
    level: "Intermediate",
    topic: "arrays",
    topicLabel: "1D array · for",
    focus: "In-place array mutation with conditional counter skip",
    prompt: "What will be the output of the following Java code?",
    code: `int[] a = {1, 2, 3, 4, 5};
for (int i = 0; i < a.length - 1; i++) {
    a[i + 1] = a[i] + a[i + 1];
    if (a[i + 1] % 2 == 0) {
        i++;
    }
}
System.out.println(a[1] + " " + a[3] + " " + a[4]);`,
    options: [
      "3 10 15",
      "3 4 9",
      "3 7 12",
      "2 4 9"
    ],
    correctIndex: 1,
    explanation:
      "i=0: a[1] becomes 1+2=3 (odd). i=1: a[2] becomes 3+3=6 (even!), so body i++ plus header i++ jumps i from 1 to 3, skipping i=2 and leaving a[3]=4 unchanged. i=3: a[4] becomes 4+5=9. Output: 3 4 9.",
    traceHeaders: ["i (start)", "a[i+1] updated", "a[i+1] even?", "Array snapshot", "next i"],
    traceRows: [
      ["0", "a[1] = 1 + 2 = 3", "no", "[1, 3, 3, 4, 5]", "1"],
      ["1", "a[2] = 3 + 3 = 6", "yes (i++ twice)", "[1, 3, 6, 4, 5]", "3"],
      ["3", "a[4] = 4 + 5 = 9", "no", "[1, 3, 6, 4, 9]", "4 (exit)"]
    ]
  },
  {
    id: 28,
    level: "Intermediate",
    topic: "2d-arrays",
    topicLabel: "2D array · nested for",
    focus: "Upper-triangular reverse column traversal",
    prompt: "What will be the output of the following Java code?",
    code: `int[][] m = {
    {2, 4, 6},
    {1, 3, 5},
    {7, 8, 9}
};
int sum = 0;
for (int r = 0; r < m.length; r++) {
    for (int c = m[r].length - 1; c >= r; c--) {
        if (m[r][c] % 2 != 0) {
            sum += m[r][c];
        } else {
            sum -= (r + c);
        }
    }
}
System.out.println(sum);`,
    options: [
      "14",
      "11",
      "17",
      "20"
    ],
    correctIndex: 0,
    explanation:
      "The inner loop visits upper-triangular cells (c >= r) right-to-left: r=0 visits (0,2)=6 (-2), (0,1)=4 (-1 -> -3), (0,0)=2 (-0 -> -3); r=1 visits (1,2)=5 (+5 -> 2), (1,1)=3 (+3 -> 5); r=2 visits (2,2)=9 (+9 -> 14).",
    traceHeaders: ["r", "c", "m[r][c]", "Branch", "sum (after)"],
    traceRows: [
      ["0", "2", "6", "even -> -(0+2)", "-2"],
      ["0", "1", "4", "even -> -(0+1)", "-3"],
      ["0", "0", "2", "even -> -(0+0)", "-3"],
      ["1", "2", "5", "odd -> +5", "2"],
      ["1", "1", "3", "odd -> +3", "5"],
      ["2", "2", "9", "odd -> +9", "14"]
    ]
  },
  {
    id: 29,
    level: "Intermediate",
    topic: "2d-arrays",
    topicLabel: "2D array · missing line",
    focus: "Find the missing line — zig-zag snake traversal",
    prompt: "Which missing line should replace // ____ MISSING LINE ____ so the code prints the 2D array in zig-zag order: 1 2 3 6 5 4 7 8 9?",
    code: `int[][] grid = {
    {1, 2, 3},
    {4, 5, 6},
    {7, 8, 9}
};
for (int i = 0; i < grid.length; i++) {
    for (int j = 0; j < grid[i].length; j++) {
        // ____ MISSING LINE ____
        System.out.print(grid[i][col] + " ");
    }
}`,
    options: [
      "int col = (i % 2 != 0) ? j : grid[i].length - 1 - j;",
      "int col = (j % 2 == 0) ? i : grid[i].length - 1 - i;",
      "int col = (i % 2 == 0) ? j : grid[i].length - 1 - j;",
      "int col = grid[i].length - 1 - j;"
    ],
    correctIndex: 2,
    explanation:
      "Even-indexed rows (i = 0, 2) must be traversed left-to-right (col = j), while odd-indexed rows (i = 1) must be traversed right-to-left (col = grid[i].length - 1 - j).",
    traceHeaders: ["Row i", "i % 2 == 0", "col sequence (j = 0,1,2)", "Printed"],
    traceRows: [
      ["0", "true", "0, 1, 2", "1 2 3"],
      ["1", "false", "2, 1, 0", "6 5 4"],
      ["2", "true", "0, 1, 2", "7 8 9"]
    ]
  },
  {
    id: 30,
    level: "Advanced",
    topic: "arrays",
    topicLabel: "1D array · while",
    focus: "Indirect array jumping, sentinel marking & short-circuit bounds",
    prompt: "What will be the output of the following Java code?",
    code: `int[] jump = {2, 3, 0, 4, 1};
int idx = 0, steps = 0;
while (idx >= 0 && idx < jump.length && jump[idx] != -1) {
    int next = jump[idx];
    jump[idx] = -1;
    idx = next + (steps % 2);
    steps++;
}
System.out.println(steps + " " + idx);`,
    options: [
      "3 4",
      "ArrayIndexOutOfBoundsException",
      "5 1",
      "4 5"
    ],
    correctIndex: 3,
    explanation:
      "Step 0 (idx=0): next=2, jump[0]=-1, idx=2+0=2. Step 1 (idx=2): next=0, jump[2]=-1, idx=0+1=1. Step 2 (idx=1): next=3, jump[1]=-1, idx=3+0=3. Step 3 (idx=3): next=4, jump[3]=-1, idx=4+1=5. Now idx < 5 is false, so && short-circuits safely and prints 4 5.",
    traceHeaders: ["steps", "idx (start)", "next = jump[idx]", "steps % 2", "new idx"],
    traceRows: [
      ["0", "0", "2 (jump[0]=-1)", "0", "2 + 0 = 2"],
      ["1", "2", "0 (jump[2]=-1)", "1", "0 + 1 = 1"],
      ["2", "1", "3 (jump[1]=-1)", "0", "3 + 0 = 3"],
      ["3", "3", "4 (jump[3]=-1)", "1", "4 + 1 = 5 (exit at idx<5)"]
    ]
  },
  {
    id: 31,
    level: "Advanced",
    topic: "arrays",
    topicLabel: "1D array · do-while",
    focus: "Coupled condition (index & accumulator) with continue in do-while",
    prompt: "What will be the output of the following Java code?",
    code: `int[] arr = {6, 2, 5, 3, 4, 8};
int i = 0, acc = 0;
do {
    if (arr[i] % 2 == 0) {
        acc += arr[i];
        i += 2;
        continue;
    }
    acc -= arr[i];
    i++;
} while (i < arr.length && acc >= 0);
System.out.println(acc + " " + i);`,
    options: [
      "10 6",
      "-2 4",
      "1 3",
      "-2 6"
    ],
    correctIndex: 1,
    explanation:
      "i=0 (6 even): acc=6, i=2, continue checks (2<6 && 6>=0) -> true. i=2 (5 odd): acc=1, i=3 -> true. i=3 (3 odd): acc=1-3=-2, i=4 -> while checks (4<6 && -2>=0) which is false! Loop stops early at acc=-2, i=4.",
    traceHeaders: ["Iter", "i", "arr[i]", "acc (after)", "next i", "while (i < 6 && acc >= 0)"],
    traceRows: [
      ["1", "0", "6 (even)", "0 + 6 = 6", "2", "true"],
      ["2", "2", "5 (odd)", "6 - 5 = 1", "3", "true"],
      ["3", "3", "3 (odd)", "1 - 3 = -2", "4", "false (acc < 0, exit)"]
    ]
  },
  {
    id: 32,
    level: "Advanced",
    topic: "2d-arrays",
    topicLabel: "2D array · nested for",
    focus: "In-place arithmetic swap aliasing on main diagonal",
    prompt: "What will be the output of the following Java code?",
    code: `int[][] mat = {
    {1, 2, 3},
    {4, 5, 6},
    {7, 8, 9}
};
for (int i = 0; i < 3; i++) {
    for (int j = i; j < 3; j++) {
        mat[i][j] = mat[i][j] + mat[j][i];
        mat[j][i] = mat[i][j] - mat[j][i];
    }
}
System.out.println(mat[0][1] + " " + mat[1][0] + " " + mat[2][2]);`,
    options: [
      "6 2 0",
      "4 2 9",
      "4 2 0",
      "6 4 9"
    ],
    correctIndex: 0,
    explanation:
      "For off-diagonal pairs (i < j), the 2-line update leaves mat[i][j] = old mat[i][j] + old mat[j][i] (so mat[0][1] = 2 + 4 = 6) and sets mat[j][i] = old mat[i][j] (so mat[1][0] = 2). On the diagonal (i == j), mat[i][i] aliases itself, so mat[i][i] - mat[i][i] = 0 (mat[2][2] = 0).",
    traceHeaders: ["(i, j)", "mat[i][j] = sum", "mat[j][i] = diff", "Key cell result"],
    traceRows: [
      ["(0, 0)", "mat[0][0] = 1+1 = 2", "mat[0][0] = 2-2 = 0", "diagonal -> 0"],
      ["(0, 1)", "mat[0][1] = 2+4 = 6", "mat[1][0] = 6-4 = 2", "mat[0][1]=6, mat[1][0]=2"],
      ["(0, 2)", "mat[0][2] = 3+7 = 10", "mat[2][0] = 10-7 = 3", "mat[0][2]=10, mat[2][0]=3"],
      ["(1, 1)", "mat[1][1] = 10", "mat[1][1] = 0", "diagonal -> 0"],
      ["(1, 2)", "mat[1][2] = 6+8 = 14", "mat[2][1] = 14-8 = 6", "mat[1][2]=14, mat[2][1]=6"],
      ["(2, 2)", "mat[2][2] = 18", "mat[2][2] = 0", "mat[2][2] = 0"]
    ]
  },
  {
    id: 33,
    level: "Advanced",
    topic: "2d-arrays",
    topicLabel: "2D array · while",
    focus: "Multi-branch 2D grid walk with 4-bound exit condition",
    prompt: "What will be the output of the following Java code?",
    code: `int[][] m = {
    {1, 2, 3, 4},
    {5, 6, 7, 8},
    {9, 10, 11, 12}
};
int r = 0, c = 0, sum = 0;
while (r >= 0 && r < m.length && c >= 0 && c < m[0].length) {
    sum += m[r][c];
    if (m[r][c] % 3 == 0) {
        r++;
        c--;
    } else if (m[r][c] % 2 == 0) {
        r++;
    } else {
        c++;
    }
}
System.out.println(sum + " " + r + " " + c);`,
    options: [
      "18 3 -1",
      "21 3 0",
      "16 3 1",
      "18 2 -1"
    ],
    correctIndex: 0,
    explanation:
      "(0,0)=1 (else -> c=1, sum=1) -> (0,1)=2 (even -> r=1, sum=3) -> (1,1)=6 (div by 3 -> r=2, c=0, sum=9) -> (2,0)=9 (div by 3 -> r=3, c=-1, sum=18). Next check sees r < 3 is false and exits, printing 18 3 -1.",
    traceHeaders: ["Step", "r, c", "m[r][c]", "sum (after)", "Branch & next r, c"],
    traceRows: [
      ["1", "0, 0", "1", "1", "else -> c++ (0, 1)"],
      ["2", "0, 1", "2", "3", "% 2 == 0 -> r++ (1, 1)"],
      ["3", "1, 1", "6", "9", "% 3 == 0 -> r++, c-- (2, 0)"],
      ["4", "2, 0", "9", "18", "% 3 == 0 -> r++, c-- (3, -1, exit)"]
    ]
  },
  {
    id: 34,
    level: "Intermediate",
    topic: "nested",
    topicLabel: "nested for · continue",
    focus: "Infosys Lex style — inner loop condition with j / 2 & continue",
    prompt: "What will be the output of the code given below?",
    code: `public class Tester {
    public static void main(String[] args) {
        int sum = 0;
        for (int i = 1; i <= 7; i += 2) {
            for (int j = 10; j > i; j -= 3) {
                if (i >= j / 2) {
                    continue;
                } else {
                    sum += i + j;
                }
            }
        }
        System.out.println("Sum = " + sum);
    }
}`,
    options: [
      "Sum = 24",
      "Sum = 47",
      "Sum = 37",
      "Sum = 19"
    ],
    correctIndex: 2,
    explanation:
      "For i = 1: j = 10, 7, 4 all satisfy 1 < j / 2 (5, 3, 2), adding (1+10) + (1+7) + (1+4) = 24. For i = 3: j = 10 satisfies 3 < 5 -> adds 3+10 = 13 (sum = 37), while j = 7 (3 >= 3) and j = 4 (3 >= 2) execute continue. For i = 5 and i = 7, i >= j / 2 is always true.",
    traceHeaders: ["i", "j", "j / 2", "i >= j / 2", "sum (after)"],
    traceRows: [
      ["1", "10, 7, 4", "5, 3, 2", "false (all 3)", "11 + 8 + 5 = 24"],
      ["3", "10", "5", "false (3 < 5)", "24 + 13 = 37"],
      ["3", "7, 4", "3, 2", "true (continue)", "37"],
      ["5, 7", "10, 7", "5, 3", "true (continue)", "37"]
    ]
  },
  {
    id: 35,
    level: "Intermediate",
    topic: "for",
    topicLabel: "for + switch fall-through",
    focus: "Infosys Lex style — switch without break inside for loop",
    prompt: "What will be the output of the code given below?",
    code: `public class Tester {
    public static void main(String[] args) {
        int score = 0;
        for (int i = 1; i <= 5; i++) {
            switch (i % 3) {
                case 0:
                    score += 3;
                case 1:
                    score += 1;
                    break;
                default:
                    score += 2;
            }
        }
        System.out.println("Score = " + score);
    }
}`,
    options: [
      "Score = 9",
      "Score = 8",
      "Score = 12",
      "Score = 10"
    ],
    correctIndex: 3,
    explanation:
      "Notice case 0 has no break, so when i = 3 (3 % 3 == 0), execution runs case 0 (+3) AND falls through into case 1 (+1), adding 4 total. Across i = 1..5: 1 + 2 + (3+1) + 1 + 2 = 10.",
    traceHeaders: ["i", "i % 3", "Cases executed", "score (after)"],
    traceRows: [
      ["1", "1", "case 1 (+1, break)", "1"],
      ["2", "2", "default (+2)", "3"],
      ["3", "0", "case 0 (+3) -> falls to case 1 (+1, break)", "7"],
      ["4", "1", "case 1 (+1, break)", "8"],
      ["5", "2", "default (+2)", "10"]
    ]
  },
  {
    id: 36,
    level: "Intermediate",
    topic: "arrays",
    topicLabel: "1D array · for-each",
    focus: "Infosys Lex style — for-each reading ahead into mutated array",
    prompt: "What will be the output of the code given below?",
    code: `public class Tester {
    public static void main(String[] args) {
        int[] nums = {10, 15, 20, 25};
        int idx = 0;
        for (int val : nums) {
            if (val % 4 == 0) {
                nums[idx] = val / 2;
            } else {
                nums[idx] = val + 3;
            }
            idx++;
            if (idx < nums.length && nums[idx] > 18) {
                nums[idx] -= 5;
            }
        }
        System.out.println(nums[0] + " " + nums[1] + " " + nums[2] + " " + nums[3]);
    }
}`,
    options: [
      "13 18 10 28",
      "13 18 23 10",
      "13 18 15 20",
      "13 18 18 10"
    ],
    correctIndex: 3,
    explanation:
      "for-each reads elements live from nums as idx advances: after idx=1 updates nums[1]=18, the look-ahead subtracts 5 from nums[2] (20 -> 15). Thus the next for-each iteration reads val = 15 (not 20!), updates nums[2] = 18, and subtracts 5 from nums[3] (25 -> 20), which then becomes 20 / 2 = 10.",
    traceHeaders: ["idx", "val (read)", "nums[idx] updated", "Look-ahead on nums[idx+1]", "nums snapshot"],
    traceRows: [
      ["0", "10", "10 + 3 = 13", "nums[1]=15 <= 18 (no change)", "[13, 15, 20, 25]"],
      ["1", "15", "15 + 3 = 18", "nums[2]=20 > 18 -> 15", "[13, 18, 15, 25]"],
      ["2", "15", "15 + 3 = 18", "nums[3]=25 > 18 -> 20", "[13, 18, 18, 20]"],
      ["3", "20", "20 / 2 = 10", "idx=4 (out of bounds)", "[13, 18, 18, 10]"]
    ]
  },
  {
    id: 37,
    level: "Advanced",
    topic: "arrays",
    topicLabel: "1D array · for-each + switch",
    focus: "Infosys Lex style — switch fall-through mutating next array element",
    prompt: "What will be the output of the code given below?",
    code: `public class Tester {
    public static void main(String s[]) {
        int[] marks = {40, 55, 62, 71, 84};
        int count = 0;
        for (int m : marks) {
            switch (m % 2) {
                default:
                    marks[count] = m + 1;
                case 0:
                    marks[count] = m + 2;
                    count++;
                case 1:
                    marks[count] = m + 3;
                    break;
            }
        }
        for (int i = 0; i < marks.length; i++) {
            System.out.print(marks[i] + " ");
        }
    }
}`,
    options: [
      "42 58 64 74 86",
      "ArrayIndexOutOfBoundsException",
      "42 46 64 68 86",
      "42 64 86 87 84"
    ],
    correctIndex: 3,
    explanation:
      "Because case 0 lacks a break, every even m overwrites marks[count], increments count, and falls through into case 1 to overwrite the NEXT slot marks[count] = m + 3 (which becomes odd!). The very next for-each step reads that newly overwritten odd value instead of the original element, so count only advances on even steps and ends at 3.",
    traceHeaders: ["Step", "m (read)", "m % 2", "Writes & count", "marks snapshot"],
    traceRows: [
      ["0", "40", "0 (case 0->1)", "marks[0]=42, count->1, marks[1]=43", "[42, 43, 62, 71, 84]"],
      ["1", "43", "1 (case 1)", "marks[1]=46 (count stays 1)", "[42, 46, 62, 71, 84]"],
      ["2", "62", "0 (case 0->1)", "marks[1]=64, count->2, marks[2]=65", "[42, 64, 65, 71, 84]"],
      ["3", "65", "1 (case 1)", "marks[2]=68 (count stays 2)", "[42, 64, 68, 71, 84]"],
      ["4", "84", "0 (case 0->1)", "marks[2]=86, count->3, marks[3]=87", "[42, 64, 86, 87, 84]"]
    ]
  },
  {
    id: 38,
    level: "Advanced",
    topic: "2d-arrays",
    topicLabel: "2D array · switch + label",
    focus: "Infosys Lex style — 2D for-each with switch fall-through & continue outer",
    prompt: "What will be the output of the code given below?",
    code: `public class Tester {
    public static void main(String[] args) {
        int[][] data = {
            {2, 3, 4},
            {4, 6, 7},
            {7, 8, 9}
        };
        int total = 0;
        outer:
        for (int[] row : data) {
            for (int val : row) {
                switch (val % 3) {
                    case 0:
                        total += val;
                        continue outer;
                    case 1:
                        total -= 2;
                    case 2:
                        total += 1;
                        break;
                }
            }
        }
        System.out.println("Total = " + total);
    }
}`,
    options: [
      "Total = 16",
      "Total = 24",
      "Total = 21",
      "Total = 18"
    ],
    correctIndex: 3,
    explanation:
      "case 1 falls through into case 2 (-2 + 1 = -1), case 2 adds +1, and case 0 adds val then executes continue outer; (abandoning the rest of that row). Row 0: 2 (+1) -> 3 (+3, next row). Row 1: 4 (-2+1) -> 6 (+6, next row). Row 2: 7 (-2+1) -> 8 (+1) -> 9 (+9). Total = 18.",
    traceHeaders: ["Row", "val", "val % 3", "Action", "total (after)"],
    traceRows: [
      ["0", "2", "2", "case 2 (+1)", "1"],
      ["0", "3", "0", "case 0 (+3, continue outer -> skips 4)", "4"],
      ["1", "4", "1", "case 1 (-2) -> case 2 (+1)", "3"],
      ["1", "6", "0", "case 0 (+6, continue outer -> skips 7)", "9"],
      ["2", "7", "1", "case 1 (-2) -> case 2 (+1)", "8"],
      ["2", "8", "2", "case 2 (+1)", "9"],
      ["2", "9", "0", "case 0 (+9, continue outer)", "18"]
    ]
  },
  {
    id: 39,
    level: "Advanced",
    topic: "arrays",
    topicLabel: "1D array · while + switch",
    focus: "Infosys Lex style — missing line inside switch-while reducer",
    prompt: "Which missing line should replace // ____ MISSING LINE ____ so the code prints 17?",
    code: `public class Tester {
    public static void main(String[] args) {
        int[] arr = {3, 4, 5, 6};
        int res = 0;
        for (int x : arr) {
            while (x > 1) {
                switch (x % 2) {
                    case 0:
                        res += 2;
                        x /= 2;
                        break;
                    case 1:
                        res += 1;
                        // ____ MISSING LINE ____
                        break;
                }
            }
        }
        System.out.println(res);
    }
}`,
    options: [
      "x--;",
      "x /= 2;",
      "x -= 2;",
      "continue;"
    ],
    correctIndex: 0,
    explanation:
      "With x--; in case 1: x=3 -> (3->2->1) adds 1+2=3; x=4 -> (4->2->1) adds 2+2=4; x=5 -> (5->4->2->1) adds 1+2+2=5; x=6 -> (6->3->2->1) adds 2+1+2=5. Total = 3 + 4 + 5 + 5 = 17. (Using x /= 2; or x -= 2; would give 11, and continue; causes an infinite loop on x = 3.)",
    traceHeaders: ["arr element", "x trajectory (with x--;)", "Points added", "Cumulative res"],
    traceRows: [
      ["3", "3 (odd:+1) -> 2 (even:+2) -> 1", "1 + 2 = 3", "3"],
      ["4", "4 (even:+2) -> 2 (even:+2) -> 1", "2 + 2 = 4", "7"],
      ["5", "5 (odd:+1) -> 4 (+2) -> 2 (+2) -> 1", "1 + 2 + 2 = 5", "12"],
      ["6", "6 (+2) -> 3 (+1) -> 2 (+2) -> 1", "2 + 1 + 2 = 5", "17"]
    ]
  },
  {
    id: 40,
    level: "Intermediate",
    topic: "while",
    topicLabel: "while + switch · continue",
    focus: "continue inside switch jumps to while loop header",
    prompt: "What will be the output of the code given below?",
    code: `public class Tester {
    public static void main(String[] args) {
        int i = 0, sum = 0;
        while (i < 6) {
            i++;
            switch (i) {
                case 2:
                case 4:
                    continue;
                case 5:
                    sum += 10;
                    break;
                default:
                    sum += i;
            }
            sum++;
        }
        System.out.println(sum);
    }
}`,
    options: [
      "19",
      "30",
      "26",
      "24"
    ],
    correctIndex: 3,
    explanation:
      "Inside a switch enclosed by a loop, break exits only the switch (so sum++ still runs), whereas continue jumps directly to the next iteration of while (skipping sum++). Values added: i=1 (1+1=2), i=2 (skipped), i=3 (3+1=4), i=4 (skipped), i=5 (10+1=11), i=6 (6+1=7). Total = 2 + 4 + 11 + 7 = 24.",
    traceHeaders: ["i (after i++)", "switch branch", "sum++ runs?", "sum (after)"],
    traceRows: [
      ["1", "default (+1, break)", "yes (+1)", "2"],
      ["2", "case 2 -> continue", "no (skipped)", "2"],
      ["3", "default (+3, break)", "yes (+1)", "6"],
      ["4", "case 4 -> continue", "no (skipped)", "6"],
      ["5", "case 5 (+10, break)", "yes (+1)", "17"],
      ["6", "default (+6, break)", "yes (+1)", "24"]
    ]
  },
  {
    id: 41,
    level: "Intermediate",
    topic: "do-while",
    topicLabel: "do-while + switch",
    focus: "switch fall-through & break scope inside do-while",
    prompt: "What will be the output of the code given below?",
    code: `public class Tester {
    public static void main(String[] args) {
        int x = 1, res = 0;
        do {
            switch (x) {
                case 1:
                    res += 2;
                    break;
                case 2:
                    res += 4;
                case 3:
                    res += 1;
                    break;
            }
            x++;
        } while (x <= 3);
        System.out.println(res + " " + x);
    }
}`,
    options: [
      "2 2",
      "7 4",
      "8 4",
      "7 3"
    ],
    correctIndex: 2,
    explanation:
      "break exits only the switch, never the enclosing do-while loop. x=1: case 1 adds 2 (res=2), x becomes 2. x=2: case 2 adds 4 AND falls through to case 3 adding 1 (res=7), x becomes 3. x=3: case 3 adds 1 (res=8), x becomes 4 and exits.",
    traceHeaders: ["x (start)", "switch case", "res (after)", "x (after x++)"],
    traceRows: [
      ["1", "case 1 (+2, break)", "2", "2 (<= 3)"],
      ["2", "case 2 (+4) -> falls to case 3 (+1)", "7", "3 (<= 3)"],
      ["3", "case 3 (+1, break)", "8", "4 (> 3, exit)"]
    ]
  },
  {
    id: 42,
    level: "Intermediate",
    topic: "arrays",
    topicLabel: "1D array · freq + while",
    focus: "Frequency array build followed by nested while drain",
    prompt: "What will be the output of the code given below?",
    code: `public class Tester {
    public static void main(String[] args) {
        int[] data = {2, 1, 2, 3, 1, 2};
        int[] freq = new int[4];
        for (int v : data) {
            freq[v]++;
        }
        int ans = 0;
        for (int k = 1; k < freq.length; k++) {
            while (freq[k] > 1) {
                ans += k;
                freq[k]--;
            }
        }
        System.out.println(ans);
    }
}`,
    options: [
      "3",
      "5",
      "8",
      "11"
    ],
    correctIndex: 1,
    explanation:
      "freq becomes [0, 2, 3, 1] (1 appears 2x, 2 appears 3x, 3 appears 1x). The second loop adds k while freq[k] > 1: for k=1 it adds 1 once (2->1); for k=2 it adds 2 twice (3->2->1 -> +4); for k=3 the while condition (1 > 1) is false. Total = 1 + 4 = 5.",
    traceHeaders: ["k", "Initial freq[k]", "while (freq[k] > 1) steps", "ans (after)"],
    traceRows: [
      ["1", "2", "1 iteration: ans += 1 (freq[1]->1)", "1"],
      ["2", "3", "2 iterations: ans += 2 + 2 (freq[2]->1)", "5"],
      ["3", "1", "0 iterations (1 > 1 false)", "5"]
    ]
  },
  {
    id: 43,
    level: "Intermediate",
    topic: "2d-arrays",
    topicLabel: "2D jagged array · nested for",
    focus: "Jagged 2D array traversal with parity & threshold filter",
    prompt: "What will be the output of the code given below?",
    code: `public class Tester {
    public static void main(String[] args) {
        int[][] jagged = {
            {5, 2, 8},
            {4, 9},
            {1, 6, 3, 7}
        };
        int total = 0;
        for (int r = 0; r < jagged.length; r++) {
            for (int c = 0; c < jagged[r].length; c++) {
                if ((r + c) % 2 == 1 && jagged[r][c] > 4) {
                    continue;
                }
                total += jagged[r][c];
            }
        }
        System.out.println(total);
    }
}`,
    options: [
      "26",
      "45",
      "39",
      "32"
    ],
    correctIndex: 3,
    explanation:
      "Cells skipped when (r + c) is odd AND value > 4: (0,1)=2 (not >4, kept), (1,0)=4 (not >4, kept), (2,1)=6 (odd & >4 -> skipped!), (2,3)=7 (odd & >4 -> skipped!). Sum of all elements is 45; subtracting skipped 6 + 7 = 13 yields 32.",
    traceHeaders: ["r", "Row values", "Skipped ((r+c) odd && >4)", "Row contribution", "total"],
    traceRows: [
      ["0", "{5, 2, 8}", "none ((0,1)=2 <= 4)", "5 + 2 + 8 = 15", "15"],
      ["1", "{4, 9}", "none ((1,0)=4 <= 4)", "4 + 9 = 13", "28"],
      ["2", "{1, 6, 3, 7}", "(2,1)=6 and (2,3)=7", "1 + 3 = 4", "32"]
    ]
  },
  {
    id: 44,
    level: "Intermediate",
    topic: "2d-arrays",
    topicLabel: "2D array · missing line",
    focus: "Find the missing line — secondary (anti-)diagonal sum",
    prompt: "Which missing line should replace // ____ MISSING LINE ____ so the code prints 150 (the secondary diagonal sum 30 + 50 + 70)?",
    code: `public class Tester {
    public static void main(String[] args) {
        int[][] mat = {
            {10, 20, 30},
            {40, 50, 60},
            {70, 80, 90}
        };
        int diagSum = 0;
        for (int i = 0; i < mat.length; i++) {
            // ____ MISSING LINE ____
        }
        System.out.println(diagSum);
    }
}`,
    options: [
      "diagSum += mat[i][i];",
      "diagSum += mat[i][mat.length - 1 - i];",
      "diagSum += mat[i][mat.length - i];",
      "diagSum += mat[mat.length - 1 - i][mat.length - 1 - i];"
    ],
    correctIndex: 1,
    explanation:
      "The secondary diagonal pairs row i with column (n - 1 - i): (0,2)=30, (1,1)=50, (2,0)=70, summing to 150. Using mat.length - i would throw ArrayIndexOutOfBoundsException when i = 0.",
    traceHeaders: ["i", "Column = mat.length - 1 - i", "mat[i][col]", "diagSum (after)"],
    traceRows: [
      ["0", "3 - 1 - 0 = 2", "30", "30"],
      ["1", "3 - 1 - 1 = 1", "50", "80"],
      ["2", "3 - 1 - 2 = 0", "70", "150"]
    ]
  },
  {
    id: 45,
    level: "Advanced",
    topic: "for",
    topicLabel: "for + switch · labeled break",
    focus: "Labeled break inside switch exiting enclosing for loop",
    prompt: "What will be the output of the code given below?",
    code: `public class Tester {
    public static void main(String[] args) {
        int total = 0;
        loop:
        for (int i = 1; i <= 5; i++) {
            switch (i % 3) {
                case 1:
                    total += i;
                    break;
                case 2:
                    total += i * 2;
                    break;
                case 0:
                    total += 10;
                    break loop;
            }
        }
        System.out.println(total);
    }
}`,
    options: [
      "25",
      "15",
      "39",
      "19"
    ],
    correctIndex: 1,
    explanation:
      "i=1 (1%3=1): total = 1. i=2 (2%3=2): total = 1 + 4 = 5. i=3 (3%3=0): total = 5 + 10 = 15, then break loop; exits the for loop immediately before i=4 and i=5 ever run!",
    traceHeaders: ["i", "i % 3", "Branch", "total (after)"],
    traceRows: [
      ["1", "1", "case 1 (+1, break switch)", "1"],
      ["2", "2", "case 2 (+2*2=4, break switch)", "5"],
      ["3", "0", "case 0 (+10, break loop -> exits for)", "15"]
    ]
  },
  {
    id: 46,
    level: "Advanced",
    topic: "arrays",
    topicLabel: "1D array · for",
    focus: "Symmetric index folding past array midpoint (double mutation)",
    prompt: "What will be the output of the code given below?",
    code: `public class Tester {
    public static void main(String[] args) {
        int[] arr = {1, 2, 3, 4, 5};
        for (int i = 0; i < arr.length; i++) {
            int j = arr.length - 1 - i;
            arr[i] = arr[i] + arr[j];
        }
        System.out.println(arr[0] + " " + arr[2] + " " + arr[4]);
    }
}`,
    options: [
      "6 6 6",
      "6 6 11",
      "6 3 11",
      "11 6 11"
    ],
    correctIndex: 1,
    explanation:
      "Because the loop runs all the way to arr.length (not arr.length / 2), the first half overwrites arr[0], arr[1], arr[2] BEFORE the second half reads them! At i=0: arr[0]=1+5=6; i=1: arr[1]=2+4=6; i=2: arr[2]=3+3=6; i=3: arr[3]=4+arr[1](6)=10; i=4: arr[4]=5+arr[0](6)=11.",
    traceHeaders: ["i", "j = 4 - i", "arr[i] + arr[j]", "arr snapshot"],
    traceRows: [
      ["0", "4", "1 + 5 = 6", "[6, 2, 3, 4, 5]"],
      ["1", "3", "2 + 4 = 6", "[6, 6, 3, 4, 5]"],
      ["2", "2", "3 + 3 = 6", "[6, 6, 6, 4, 5]"],
      ["3", "1", "4 + 6 (mutated!) = 10", "[6, 6, 6, 10, 5]"],
      ["4", "0", "5 + 6 (mutated!) = 11", "[6, 6, 6, 10, 11]"]
    ]
  },
  {
    id: 47,
    level: "Advanced",
    topic: "2d-arrays",
    topicLabel: "2D array · nested for",
    focus: "In-place 2D grid propagation depending on top & left neighbors",
    prompt: "What will be the output of the code given below?",
    code: `public class Tester {
    public static void main(String[] args) {
        int[][] g = {
            {1, 2, 3},
            {4, 1, 2},
            {2, 3, 1}
        };
        for (int r = 1; r < g.length; r++) {
            for (int c = 1; c < g[r].length; c++) {
                g[r][c] += Math.min(g[r - 1][c], g[r][c - 1]);
            }
        }
        System.out.println(g[1][2] + " " + g[2][1] + " " + g[2][2]);
    }
}`,
    options: [
      "5 4 5",
      "5 5 6",
      "4 5 6",
      "5 5 5"
    ],
    correctIndex: 1,
    explanation:
      "Each cell adds the minimum of its top neighbor and already-updated left neighbor: g[1][1] = 1 + min(2, 4) = 3; g[1][2] = 2 + min(3, 3) = 5; g[2][1] = 3 + min(3, 2) = 5; g[2][2] = 1 + min(5, 5) = 6.",
    traceHeaders: ["(r, c)", "g[r][c] old", "top g[r-1][c], left g[r][c-1]", "g[r][c] new"],
    traceRows: [
      ["(1, 1)", "1", "min(2, 4) = 2", "1 + 2 = 3"],
      ["(1, 2)", "2", "min(3, 3) = 3", "2 + 3 = 5"],
      ["(2, 1)", "3", "min(3, 2) = 2", "3 + 2 = 5"],
      ["(2, 2)", "1", "min(5, 5) = 5", "1 + 5 = 6"]
    ]
  },
  {
    id: 48,
    level: "Advanced",
    topic: "2d-arrays",
    topicLabel: "2D array · for-each + while",
    focus: "2D for-each with inner while reduction & conditional break",
    prompt: "What will be the output of the code given below?",
    code: `public class Tester {
    public static void main(String[] args) {
        int[][] m = {
            {12, 7, 9},
            {5, 14, 3},
            {8, 6, 11}
        };
        int score = 0;
        for (int[] row : m) {
            for (int val : row) {
                while (val > 5) {
                    if (val % 2 == 0) {
                        val /= 2;
                        score++;
                    } else {
                        val -= 3;
                        score += 2;
                        break;
                    }
                }
            }
        }
        System.out.println(score);
    }
}`,
    options: [
      "13",
      "11",
      "15",
      "17"
    ],
    correctIndex: 0,
    explanation:
      "Even values halve (+1) while >5, whereas odd values >5 add +2 once and immediately break the while loop: 12->6->3 (+2); 7 (+2, break); 9 (+2, break); 5 (skipped); 14->7 (+1, +2 break = +3); 3 (skipped); 8->4 (+1); 6->3 (+1); 11 (+2, break). Total = 2+2+2+0+3+0+1+1+2 = 13.",
    traceHeaders: ["Row", "Element traces (> 5)", "Score added", "Cumulative score"],
    traceRows: [
      ["0", "12->6->3 (+2); 7 (break:+2); 9 (break:+2)", "6", "6"],
      ["1", "5 (0); 14->7 (+1, break:+2); 3 (0)", "3", "9"],
      ["2", "8->4 (+1); 6->3 (+1); 11 (break:+2)", "4", "13"]
    ]
  },
  {
    id: 49,
    level: "Advanced",
    topic: "arrays",
    topicLabel: "1D array · while",
    focus: "Short-circuit OR with post-increment side effect in loop condition",
    prompt: "What will be the output of the code given below?",
    code: `public class Tester {
    public static void main(String[] args) {
        int[] a = {4, 7, 3, 9, 2, 7};
        int i = 0, sum = 0;
        while (i < a.length - 1 && (a[i] % 2 == 0 || a[i++] > 5)) {
            sum += a[i];
            i++;
        }
        System.out.println(sum + " " + i);
    }
}`,
    options: [
      "12 3",
      "9 5",
      "20 5",
      "16 5"
    ],
    correctIndex: 1,
    explanation:
      "When a[i] is even, || short-circuits and a[i++] > 5 is NOT evaluated. When a[i] is odd, a[i++] > 5 runs and increments i BEFORE the loop body reads a[i]! i=0 (4 even): sum=4, i=1. i=1 (7 odd, 7>5 true -> i becomes 2!): body adds a[2]=3 (sum=7), i=3. i=3 (9 odd, 9>5 true -> i becomes 4!): body adds a[4]=2 (sum=9), i=5. Loop exits at i < 5 false.",
    traceHeaders: ["i (check start)", "a[i] % 2 == 0", "RHS a[i++] > 5", "Body reads a[i]", "sum & next i"],
    traceRows: [
      ["0", "4 even (true)", "skipped (short-circuit)", "a[0] = 4", "sum=4, i=1"],
      ["1", "7 odd (false)", "7 > 5 true (i -> 2!)", "a[2] = 3", "sum=7, i=3"],
      ["3", "9 odd (false)", "9 > 5 true (i -> 4!)", "a[4] = 2", "sum=9, i=5 (exit)"]
    ]
  },
  {
    id: 50,
    level: "Advanced",
    topic: "2d-arrays",
    topicLabel: "2D array · missing line",
    focus: "Find the missing line — symmetric matrix check with labeled break",
    prompt: "Which missing line should replace // ____ MISSING LINE ____ so the code checks whether m is symmetric and prints false?",
    code: `public class Tester {
    public static void main(String[] args) {
        int[][] m = {
            {1, 4, 7},
            {4, 2, 9},
            {7, 8, 3}
        };
        boolean symmetric = true;
        outer:
        for (int i = 0; i < m.length; i++) {
            for (int j = i + 1; j < m.length; j++) {
                // ____ MISSING LINE ____
            }
        }
        System.out.println(symmetric);
    }
}`,
    options: [
      "if (m[i][j] != m[j][i]) { symmetric = false; break outer; }",
      "if (m[i][j] == m[j][i]) { symmetric = false; break outer; }",
      "if (m[i][j] != m[j][i]) { symmetric = true; break; }",
      "if (m[i][j] != m[i][i]) { symmetric = false; break outer; }"
    ],
    correctIndex: 0,
    explanation:
      "A square matrix is symmetric only if m[i][j] == m[j][i] for every upper-triangular pair (j > i). Upon finding any mismatch m[i][j] != m[j][i] (here m[1][2] = 9 != m[2][1] = 8), we set symmetric = false and break outer; immediately.",
    traceHeaders: ["(i, j)", "m[i][j] vs m[j][i]", "Mismatch?", "symmetric / Action"],
    traceRows: [
      ["(0, 1)", "m[0][1]=4 vs m[1][0]=4", "no", "true"],
      ["(0, 2)", "m[0][2]=7 vs m[2][0]=7", "no", "true"],
      ["(1, 2)", "m[1][2]=9 vs m[2][1]=8", "yes!", "false -> break outer"]
    ]
  },
  {
    id: 51,
    level: "Intermediate",
    topic: "methods",
    topicLabel: "static method · pass-by-value",
    focus: "Primitive pass-by-value vs discarded return value",
    prompt: "What will be the output of the code given below?",
    code: `public class Tester {
    static int modify(int x) {
        x = x * 2 + 3;
        return x;
    }
    public static void main(String[] args) {
        int a = 4;
        modify(a);
        int b = modify(a);
        System.out.println(a + " " + b);
    }
}`,
    options: [
      "11 11",
      "4 25",
      "11 25",
      "4 11"
    ],
    correctIndex: 3,
    explanation:
      "Java passes primitive arguments by value: modifying parameter x inside modify(a) does not change variable a in main (a stays 4). The first call modify(a); ignores the returned 11, and the second call assigns b = modify(4) = 11.",
    traceHeaders: ["Statement", "a in main", "x in modify", "Returned", "b in main"],
    traceRows: [
      ["int a = 4;", "4", "—", "—", "—"],
      ["modify(a);", "4", "4 -> 11", "11 (discarded)", "—"],
      ["int b = modify(a);", "4", "4 -> 11", "11", "11"]
    ]
  },
  {
    id: 52,
    level: "Intermediate",
    topic: "methods",
    topicLabel: "static method · early return",
    focus: "Early return inside loop & unmatched fallback return",
    prompt: "What will be the output of the code given below?",
    code: `public class Tester {
    static int findFirst(int[] arr, int target) {
        for (int i = 0; i < arr.length; i++) {
            if (arr[i] % target == 0) {
                return i * 10 + arr[i];
            }
        }
        return -1;
    }
    public static void main(String[] args) {
        int[] nums = {5, 11, 14, 21, 28};
        System.out.println(findFirst(nums, 7) + " " + findFirst(nums, 9));
    }
}`,
    options: [
      "24 -1",
      "34 -1",
      "68 -1",
      "34 0"
    ],
    correctIndex: 1,
    explanation:
      "findFirst(nums, 7) exits the method immediately via return when i = 2 (14 % 7 == 0), returning 2 * 10 + 14 = 34 without checking 21 or 28. findFirst(nums, 9) finishes the loop with no match and hits return -1;.",
    traceHeaders: ["Call", "Iterations checked", "Condition match", "Return value"],
    traceRows: [
      ["findFirst(nums, 7)", "i=0 (5), i=1 (11), i=2 (14)", "14 % 7 == 0 at i=2", "2 * 10 + 14 = 34"],
      ["findFirst(nums, 9)", "i=0..4 (5, 11, 14, 21, 28)", "none", "-1"]
    ]
  },
  {
    id: 53,
    level: "Intermediate",
    topic: "methods",
    topicLabel: "static boolean method",
    focus: "Boolean return helper invoked inside for loop condition",
    prompt: "What will be the output of the code given below?",
    code: `public class Tester {
    static boolean isValid(int n) {
        return (n % 2 == 0 && n % 3 != 0) || n > 10;
    }
    public static void main(String[] args) {
        int sum = 0;
        for (int i = 2; i <= 12; i += 2) {
            if (isValid(i)) {
                sum += i;
            }
        }
        System.out.println(sum);
    }
}`,
    options: [
      "24",
      "30",
      "42",
      "36"
    ],
    correctIndex: 3,
    explanation:
      "For i = 2, 4, 8, 10, (n % 2 == 0 && n % 3 != 0) is true. For i = 6, both clauses are false (6 % 3 == 0 and 6 <= 10). For i = 12, the right-hand clause (12 > 10) makes isValid(12) true! Sum = 2 + 4 + 8 + 10 + 12 = 36.",
    traceHeaders: ["i", "n % 2 == 0 && n % 3 != 0", "n > 10", "isValid(i)", "sum (after)"],
    traceRows: [
      ["2", "true", "false", "true", "2"],
      ["4", "true", "false", "true", "6"],
      ["6", "false (6 % 3 == 0)", "false", "false", "6"],
      ["8", "true", "false", "true", "14"],
      ["10", "true", "false", "true", "24"],
      ["12", "false (12 % 3 == 0)", "true (12 > 10)", "true", "36"]
    ]
  },
  {
    id: 54,
    level: "Intermediate",
    topic: "methods",
    topicLabel: "static int[] return type",
    focus: "Returning a new int[] array without mutating caller array",
    prompt: "What will be the output of the code given below?",
    code: `public class Tester {
    static int[] transform(int[] src) {
        int[] out = new int[src.length];
        for (int i = 0; i < src.length; i++) {
            out[i] = src[i] + (i * 2);
        }
        return out;
    }
    public static void main(String[] args) {
        int[] a = {3, 5, 7};
        int[] b = transform(a);
        System.out.println(a[2] + " " + b[1] + " " + b[2]);
    }
}`,
    options: [
      "11 7 11",
      "7 5 7",
      "7 7 11",
      "11 5 11"
    ],
    correctIndex: 2,
    explanation:
      "transform allocates and populates a separate array out = [3+0, 5+2, 7+4] = [3, 7, 11] and returns its reference to b. The original array a remains unchanged ([3, 5, 7]), so a[2]=7, b[1]=7, b[2]=11.",
    traceHeaders: ["i", "src[i]", "out[i] = src[i] + i*2", "a vs b"],
    traceRows: [
      ["0", "3", "3 + 0 = 3", "a[0]=3, b[0]=3"],
      ["1", "5", "5 + 2 = 7", "a[1]=5, b[1]=7"],
      ["2", "7", "7 + 4 = 11", "a[2]=7, b[2]=11"]
    ]
  },
  {
    id: 55,
    level: "Intermediate",
    topic: "methods",
    topicLabel: "static method · missing line",
    focus: "Find the missing line — static modifier & double return type",
    prompt: "Which missing method header should replace // ____ MISSING LINE ____ so the code compiles cleanly and prints 4.5?",
    code: `public class Tester {
    // ____ MISSING LINE ____
        int sum = 0;
        for (int x : arr) {
            if (x > 0) sum += x;
        }
        return sum / 2.0;
    }
    public static void main(String[] args) {
        int[] vals = {3, -2, 4, 2};
        System.out.println(halfPositiveSum(vals));
    }
}`,
    options: [
      "static int halfPositiveSum(int[] arr) {",
      "double halfPositiveSum(int[] arr) {",
      "static double halfPositiveSum(int[] arr) {",
      "static void halfPositiveSum(int[] arr) {"
    ],
    correctIndex: 2,
    explanation:
      "Because halfPositiveSum is called directly from static main without an object, it must be static; and because sum / 2.0 evaluates to a double (9 / 2.0 = 4.5), its return type must be double (int would fail with a lossy conversion compile error).",
    traceHeaders: ["Header candidate", "Callable from main?", "Matches return sum / 2.0?", "Outcome"],
    traceRows: [
      ["static int ...", "yes", "no (double -> int lossy)", "Compile error"],
      ["static double ...", "yes", "yes (double)", "Prints 4.5"],
      ["double ... (non-static)", "no (needs Tester instance)", "yes", "Compile error"],
      ["static void ...", "yes", "no (void cannot return value)", "Compile error"]
    ]
  },
  {
    id: 56,
    level: "Advanced",
    topic: "methods",
    topicLabel: "static void · array references",
    focus: "Mutating caller array vs reassigning local reference parameters",
    prompt: "What will be the output of the code given below?",
    code: `public class Tester {
    static void process(int[] x, int[] y) {
        x[1] += 10;
        x = y;
        x[0] += 5;
        y = new int[]{100, 200};
    }
    public static void main(String[] args) {
        int[] a = {1, 2};
        int[] b = {3, 4};
        process(a, b);
        System.out.println(a[0] + " " + a[1] + " " + b[0]);
    }
}`,
    options: [
      "1 12 3",
      "8 4 100",
      "1 12 8",
      "1 2 100"
    ],
    correctIndex: 2,
    explanation:
      "Java passes object references by value. x[1] += 10 mutates a[1] to 12. Reassigning x = y only repoints local parameter x to b's array (a still points to {1, 12}). Then x[0] += 5 mutates b[0] to 8. Finally y = new int[]{100, 200} only repoints local y (b stays {8, 4}).",
    traceHeaders: ["Line in process", "x points to", "y points to", "a & b in main"],
    traceRows: [
      ["start", "a ({1, 2})", "b ({3, 4})", "a={1, 2}, b={3, 4}"],
      ["x[1] += 10;", "a ({1, 12})", "b ({3, 4})", "a={1, 12}, b={3, 4}"],
      ["x = y;", "b ({3, 4})", "b ({3, 4})", "a={1, 12}, b={3, 4}"],
      ["x[0] += 5;", "b ({8, 4})", "b ({8, 4})", "a={1, 12}, b={8, 4}"],
      ["y = new int[]{100, 200};", "b ({8, 4})", "new {100, 200}", "a={1, 12}, b={8, 4}"]
    ]
  },
  {
    id: 57,
    level: "Advanced",
    topic: "methods",
    topicLabel: "static state · chained calls",
    focus: "Left-to-right argument evaluation with shared static variable",
    prompt: "What will be the output of the code given below?",
    code: `public class Tester {
    static int count = 1;
    static int step(int n) {
        count += n;
        return count;
    }
    static int combine(int p, int q) {
        return p * 2 + q;
    }
    public static void main(String[] args) {
        int ans = combine(step(2), step(3));
        System.out.println(ans + " " + count);
    }
}`,
    options: [
      "10 6",
      "11 6",
      "12 6",
      "12 4"
    ],
    correctIndex: 2,
    explanation:
      "Java evaluates method arguments strictly left-to-right: step(2) runs first (count = 1 + 2 = 3, returns 3 -> p = 3), then step(3) runs (count = 3 + 3 = 6, returns 6 -> q = 6). combine(3, 6) returns 3 * 2 + 6 = 12, and count is 6.",
    traceHeaders: ["Evaluation step", "count (before)", "count (after)", "Value"],
    traceRows: [
      ["1st arg: step(2)", "1", "3", "p = 3"],
      ["2nd arg: step(3)", "3", "6", "q = 6"],
      ["combine(3, 6)", "6", "6", "3 * 2 + 6 = 12"]
    ]
  },
  {
    id: 58,
    level: "Advanced",
    topic: "methods",
    topicLabel: "static recursive method",
    focus: "Recursive call stack tracing with even/odd branches",
    prompt: "What will be the output of the code given below?",
    code: `public class Tester {
    static int compute(int n) {
        if (n <= 1) {
            return 1;
        }
        if (n % 2 == 0) {
            return n + compute(n / 2);
        }
        return 1 + compute(n - 1);
    }
    public static void main(String[] args) {
        System.out.println(compute(6));
    }
}`,
    options: [
      "8",
      "10",
      "9",
      "12"
    ],
    correctIndex: 1,
    explanation:
      "Trace downward then unwind: compute(6) = 6 + compute(3); compute(3) = 1 + compute(2); compute(2) = 2 + compute(1); compute(1) = 1. Unwinding: compute(2) = 3, compute(3) = 4, compute(6) = 6 + 4 = 10.",
    traceHeaders: ["Call frame", "Branch taken", "Expression", "Returned value"],
    traceRows: [
      ["compute(6)", "6 % 2 == 0", "6 + compute(3)", "6 + 4 = 10"],
      ["compute(3)", "odd", "1 + compute(2)", "1 + 3 = 4"],
      ["compute(2)", "2 % 2 == 0", "2 + compute(1)", "2 + 1 = 3"],
      ["compute(1)", "n <= 1 (base)", "return 1", "1"]
    ]
  },
  {
    id: 59,
    level: "Advanced",
    topic: "methods",
    topicLabel: "static method overloading",
    focus: "Overload resolution by parameter type & distinct return types",
    prompt: "What will be the output of the code given below?",
    code: `public class Tester {
    static int calc(int a, int b) {
        return a + b * 2;
    }
    static double calc(double a, int b) {
        return a * b + 1.5;
    }
    public static void main(String[] args) {
        int x = calc(3, 4);
        double y = calc(3.0, 2);
        System.out.println(x + " " + y);
    }
}`,
    options: [
      "11 7.5",
      "11 7.0",
      "14 7.5",
      "Compilation error"
    ],
    correctIndex: 0,
    explanation:
      "calc(3, 4) matches calc(int, int), returning int 3 + 4 * 2 = 11. calc(3.0, 2) matches calc(double, int) because 3.0 is a double literal, returning 3.0 * 2 + 1.5 = 7.5.",
    traceHeaders: ["Call", "Matched overload", "Computation", "Assigned value"],
    traceRows: [
      ["calc(3, 4)", "static int calc(int, int)", "3 + (4 * 2)", "x = 11"],
      ["calc(3.0, 2)", "static double calc(double, int)", "(3.0 * 2) + 1.5", "y = 7.5"]
    ]
  },
  {
    id: 60,
    level: "Advanced",
    topic: "methods",
    topicLabel: "static method · missing line",
    focus: "Find the missing return line in helper called per 2D row",
    prompt: "Which missing line should replace // ____ MISSING LINE ____ so rowScore returns each row's range (max - min) and prints 11?",
    code: `public class Tester {
    static int rowScore(int[] row) {
        int max = row[0], min = row[0];
        for (int val : row) {
            if (val > max) max = val;
            if (val < min) min = val;
        }
        // ____ MISSING LINE ____
    }
    public static void main(String[] args) {
        int[][] grid = {{3, 8, 2}, {9, 4, 6}};
        int total = 0;
        for (int[] r : grid) {
            total += rowScore(r);
        }
        System.out.println(total);
    }
}`,
    options: [
      "return max + min;",
      "System.out.println(max - min);",
      "return max - min;",
      "return row.length;"
    ],
    correctIndex: 2,
    explanation:
      "rowScore has return type int and is accumulated via total += rowScore(r);. Returning max - min yields (8 - 2) = 6 for row 0 and (9 - 4) = 5 for row 1, giving total = 11. Printing without returning causes a compile error.",
    traceHeaders: ["Row", "max", "min", "return max - min", "total (after)"],
    traceRows: [
      ["{3, 8, 2}", "8", "2", "8 - 2 = 6", "6"],
      ["{9, 4, 6}", "9", "4", "9 - 4 = 5", "11"]
    ]
  },
  {
    id: 61,
    level: "Advanced",
    topic: "strings",
    topicLabel: "String immutability · for",
    focus: "Discarded concat vs chained replace inside for loop",
    prompt: "What will be the output of the code given below?",
    code: `public class Tester {
    public static void main(String[] args) {
        String s = "java";
        for (int i = 0; i < 3; i++) {
            s.concat("X");
            if (i % 2 == 0) {
                s = s.replace('a', (char) ('a' + i + 1));
            }
        }
        System.out.println(s + " " + s.length());
    }
}`,
    options: [
      "jbvbXXX 7",
      "jbvb 4",
      "jdvd 4",
      "jbvbX 5"
    ],
    correctIndex: 1,
    explanation:
      "String is immutable, so s.concat(\"X\"); without reassignment is discarded every iteration. At i = 0, s = s.replace('a', 'b') produces \"jbvb\". At i = 1, 1 % 2 == 0 is false. At i = 2, s.replace('a', 'd') finds no 'a' left in \"jbvb\", so s remains \"jbvb\" (length 4).",
    traceHeaders: ["i", "s.concat(\"X\")", "i % 2 == 0", "s (after)"],
    traceRows: [
      ["0", "discarded", "true -> replace 'a' with 'b'", "\"jbvb\""],
      ["1", "discarded", "false", "\"jbvb\""],
      ["2", "discarded", "true -> replace 'a' with 'd' (none)", "\"jbvb\" (len 4)"]
    ]
  },
  {
    id: 62,
    level: "Advanced",
    topic: "strings",
    topicLabel: "String pool · final & ==",
    focus: "Compile-time final concatenation vs new String() vs equals()",
    prompt: "What will be the output of the code given below?",
    code: `public class Tester {
    public static void main(String[] args) {
        String a = "infosys";
        String b = "info" + "sys";
        final String c = "info";
        String d = c + "sys";
        String e = new String("infosys");
        System.out.println((a == b) + " " + (a == d) + " " + (a == e) + " " + a.equals(e));
    }
}`,
    options: [
      "true true true true",
      "true false false true",
      "true true false true",
      "false true false true"
    ],
    correctIndex: 2,
    explanation:
      "\"info\" + \"sys\" and c + \"sys\" (because c is final, a compile-time constant) are both folded at compile time into the pooled literal \"infosys\", so a == b and a == d are both true. new String(\"infosys\") explicitly creates a separate heap object (a == e is false), while a.equals(e) checks content (true).",
    traceHeaders: ["Comparison", "Why", "Result"],
    traceRows: [
      ["a == b", "compile-time constant \"info\" + \"sys\" -> pooled", "true"],
      ["a == d", "final String c + \"sys\" is also folded into pool", "true"],
      ["a == e", "new String(...) allocates separate heap object", "false"],
      ["a.equals(e)", "content comparison matches \"infosys\"", "true"]
    ]
  },
  {
    id: 63,
    level: "Advanced",
    topic: "strings",
    topicLabel: "String · while + indexOf",
    focus: "Overlapping pattern scan with indexOf & lastIndexOf",
    prompt: "What will be the output of the code given below?",
    code: `public class Tester {
    public static void main(String[] args) {
        String str = "ababaab";
        String pat = "aba";
        int idx = 0, count = 0;
        while ((idx = str.indexOf(pat, idx)) != -1) {
            count++;
            idx += 2;
        }
        System.out.println(count + " " + str.lastIndexOf("ba"));
    }
}`,
    options: [
      "1 3",
      "2 3",
      "2 1",
      "2 4"
    ],
    correctIndex: 1,
    explanation:
      "str = \"ababaab\" has \"aba\" at indices 0 and 2. Iteration 1 finds idx = 0 (count = 1, idx = 2); Iteration 2 finds idx = 2 (count = 2, idx = 4); Iteration 3 returns -1 and exits. lastIndexOf(\"ba\") finds the rightmost \"ba\" starting at index 3.",
    traceHeaders: ["Iteration", "indexOf(\"aba\", idx)", "count", "idx (after += 2)"],
    traceRows: [
      ["1", "0", "1", "2"],
      ["2", "2", "2", "4"],
      ["3", "-1 (exit)", "2", "lastIndexOf(\"ba\") = 3"]
    ]
  },
  {
    id: 64,
    level: "Advanced",
    topic: "strings",
    topicLabel: "String · while + substring",
    focus: "Removing matched pairs via indexOf & substring slicing",
    prompt: "What will be the output of the code given below?",
    code: `public class Tester {
    public static void main(String[] args) {
        String s = "abcaab";
        String out = "";
        while (s.length() > 1) {
            char first = s.charAt(0);
            int nextIdx = s.indexOf(first, 1);
            if (nextIdx != -1) {
                out += first;
                s = s.substring(1, nextIdx) + s.substring(nextIdx + 1);
            } else {
                s = s.substring(1);
            }
        }
        System.out.println(out + ":" + s);
    }
}`,
    options: [
      "aba:c",
      "ab:a",
      "aab:c",
      "ab:ca"
    ],
    correctIndex: 1,
    explanation:
      "Iter 1 (s=\"abcaab\"): first='a', nextIdx=3 -> out=\"a\", s=\"bc\"+\"ab\"=\"bcab\". Iter 2 (s=\"bcab\"): first='b', nextIdx=3 -> out=\"ab\", s=\"ca\"+\"\"=\"ca\". Iter 3 (s=\"ca\"): first='c', nextIdx=-1 -> s=\"a\". Loop exits (length 1) and prints ab:a.",
    traceHeaders: ["Iter", "s (before)", "first & nextIdx", "out (after)", "s (after)"],
    traceRows: [
      ["1", "\"abcaab\"", "'a', nextIdx = 3", "\"a\"", "\"bcab\""],
      ["2", "\"bcab\"", "'b', nextIdx = 3", "\"ab\"", "\"ca\""],
      ["3", "\"ca\"", "'c', nextIdx = -1", "\"ab\"", "\"a\" (len 1, exit)"]
    ]
  },
  {
    id: 65,
    level: "Advanced",
    topic: "strings",
    topicLabel: "String · nested while RLE",
    focus: "Run-length encoding with asymmetric concatenation order",
    prompt: "What will be the output of the code given below?",
    code: `public class Tester {
    public static void main(String[] args) {
        String s = "aaabbc";
        String res = "";
        int i = 0;
        while (i < s.length()) {
            char c = s.charAt(i);
            int cnt = 0;
            while (i < s.length() && s.charAt(i) == c) {
                cnt++;
                i++;
            }
            if (cnt > 1) {
                res += c + "" + cnt;
            } else {
                res = cnt + res + c;
            }
        }
        System.out.println(res);
    }
}`,
    options: [
      "a3b2c1",
      "a3b21c",
      "c1a3b2",
      "1a3b2c"
    ],
    correctIndex: 3,
    explanation:
      "Runs with cnt > 1 append c + \"\" + cnt: 'a'x3 -> \"a3\", 'b'x2 -> \"a3b2\". For 'c' (cnt == 1), the else branch executes res = cnt + res + c, prepending 1 and appending 'c' to give \"1a3b2c\".",
    traceHeaders: ["Run char", "cnt", "Branch", "res (after)"],
    traceRows: [
      ["'a'", "3", "cnt > 1 -> res += \"a3\"", "\"a3\""],
      ["'b'", "2", "cnt > 1 -> res += \"b2\"", "\"a3b2\""],
      ["'c'", "1", "else -> 1 + \"a3b2\" + 'c'", "\"1a3b2c\""]
    ]
  },
  {
    id: 66,
    level: "Advanced",
    topic: "strings",
    topicLabel: "String · recursive substring",
    focus: "Recursive substring slicing & character swapping",
    prompt: "What will be the output of the code given below?",
    code: `public class Tester {
    static String twist(String s) {
        if (s.length() <= 1) {
            return s;
        }
        char first = s.charAt(0);
        char last = s.charAt(s.length() - 1);
        return last + twist(s.substring(1, s.length() - 1)) + first;
    }
    public static void main(String[] args) {
        String word = "coding";
        System.out.println(twist(word.substring(1, 5)));
    }
}`,
    options: [
      "gnidoc",
      "nido",
      "doni",
      "idon"
    ],
    correctIndex: 1,
    explanation:
      "word.substring(1, 5) extracts indices 1..4 of \"coding\", which is \"odin\". twist(\"odin\") returns 'n' + twist(\"di\") + 'o'; twist(\"di\") returns 'i' + twist(\"\") + 'd' = \"id\"; combined result = \"nido\".",
    traceHeaders: ["Call", "first, last", "Inner substring", "Returned"],
    traceRows: [
      ["word.substring(1, 5)", "—", "indices 1..4 of \"coding\"", "\"odin\""],
      ["twist(\"odin\")", "'o', 'n'", "\"di\"", "'n' + \"id\" + 'o' = \"nido\""],
      ["twist(\"di\")", "'d', 'i'", "\"\"", "'i' + \"\" + 'd' = \"id\""],
      ["twist(\"\")", "—", "len <= 1 (base)", "\"\""]
    ]
  },
  {
    id: 67,
    level: "Advanced",
    topic: "strings",
    topicLabel: "String · char ASCII & +",
    focus: "char arithmetic casting vs String concatenation precedence",
    prompt: "What will be the output of the code given below?",
    code: `public class Tester {
    public static void main(String[] args) {
        String s = "A1B2";
        String out = "";
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            if (ch >= 'A' && ch <= 'Z') {
                out += (char) (ch + i + 1);
            } else {
                out = out + ch + i;
            }
        }
        System.out.println(out);
    }
}`,
    options: [
      "B2E5",
      "A11B23",
      "B50E54",
      "B11E23"
    ],
    correctIndex: 3,
    explanation:
      "Uppercase letters shift via (char)(ch + i + 1): i=0 ('A'->'B'), i=2 ('B'->'E'). Digits take the else branch where left-to-right String concatenation (out + ch + i) appends character then integer: i=1 -> \"B\" + '1' + 1 = \"B11\"; i=3 -> \"B11E\" + '2' + 3 = \"B11E23\".",
    traceHeaders: ["i", "ch", "Branch", "out (after)"],
    traceRows: [
      ["0", "'A'", "(char)('A' + 0 + 1) = 'B'", "\"B\""],
      ["1", "'1'", "\"B\" + '1' + 1", "\"B11\""],
      ["2", "'B'", "(char)('B' + 2 + 1) = 'E'", "\"B11E\""],
      ["3", "'2'", "\"B11E\" + '2' + 3", "\"B11E23\""]
    ]
  },
  {
    id: 68,
    level: "Advanced",
    topic: "strings",
    topicLabel: "String[] · split + switch",
    focus: "String split, substring, and switch fall-through",
    prompt: "What will be the output of the code given below?",
    code: `public class Tester {
    public static void main(String[] args) {
        String input = "red,blue,green,red";
        String[] parts = input.split(",");
        int score = 0;
        for (int i = 0; i < parts.length; i++) {
            switch (parts[i].substring(0, 2)) {
                case "re":
                    score += i + 2;
                case "bl":
                    score += 1;
                    break;
                default:
                    score -= 2;
            }
        }
        System.out.println(score);
    }
}`,
    options: [
      "8",
      "6",
      "10",
      "4"
    ],
    correctIndex: 0,
    explanation:
      "case \"re\" has no break and falls through into case \"bl\" (+1). i=0 (\"re\"): +(0+2)+1 = 3. i=1 (\"bl\"): +1 = 4. i=2 (\"gr\" -> default): -2 = 2. i=3 (\"re\"): +(3+2)+1 = 8.",
    traceHeaders: ["i", "parts[i]", "substring(0, 2)", "switch effect", "score"],
    traceRows: [
      ["0", "\"red\"", "\"re\"", "case \"re\" (+2) -> case \"bl\" (+1)", "3"],
      ["1", "\"blue\"", "\"bl\"", "case \"bl\" (+1)", "4"],
      ["2", "\"green\"", "\"gr\"", "default (-2)", "2"],
      ["3", "\"red\"", "\"re\"", "case \"re\" (+5) -> case \"bl\" (+1)", "8"]
    ]
  },
  {
    id: 69,
    level: "Advanced",
    topic: "strings",
    topicLabel: "String · trim, upper & concat",
    focus: "Immutable String parameter reassignment, discarded toUpperCase & rotation",
    prompt: "What will be the output of the code given below?",
    code: `public class Tester {
    static String shift(String s) {
        s = s.trim();
        s.toUpperCase();
        if (s.length() > 3) {
            return s.substring(1, 4).concat(s.substring(0, 1));
        }
        return s;
    }
    public static void main(String[] args) {
        String text = "  java  ";
        String res = shift(text);
        System.out.println(text.length() + " " + res + " " + text.trim().equals(res));
    }
}`,
    options: [
      "4 JAVA false",
      "4 avaj false",
      "8 AVAJ false",
      "8 avaj false"
    ],
    correctIndex: 3,
    explanation:
      "String is immutable and passed by reference value: s = s.trim() inside shift only updates local parameter s (text in main keeps its 4 spaces, length 8). s.toUpperCase(); without reassignment is discarded, so substring(1, 4).concat(substring(0, 1)) returns lowercase \"avaj\", and \"java\".equals(\"avaj\") is false.",
    traceHeaders: ["Step", "Value", "Why"],
    traceRows: [
      ["s = s.trim();", "\"java\"", "updates local s only; text stays \"  java  \" (len 8)"],
      ["s.toUpperCase();", "discarded", "no assignment -> s stays \"java\""],
      ["substring(1,4).concat(substring(0,1))", "\"ava\" + \"j\" = \"avaj\"", "returns \"avaj\" to res"],
      ["text.trim().equals(res)", "\"java\".equals(\"avaj\")", "false -> prints 8 avaj false"]
    ]
  },
  {
    id: 70,
    level: "Advanced",
    topic: "strings",
    topicLabel: "String · missing line",
    focus: "Find the missing line — two-pointer alphanumeric palindrome",
    prompt: "Which missing line should replace // ____ MISSING LINE ____ so isAlphaPal ignores non-letters and prints true false?",
    code: `public class Tester {
    static boolean isAlphaPal(String s) {
        int l = 0, r = s.length() - 1;
        while (l < r) {
            char c1 = Character.toLowerCase(s.charAt(l));
            char c2 = Character.toLowerCase(s.charAt(r));
            if (!Character.isLetter(c1)) {
                l++;
            } else if (!Character.isLetter(c2)) {
                r--;
            } else {
                // ____ MISSING LINE ____
                l++;
                r--;
            }
        }
        return true;
    }
    public static void main(String[] args) {
        System.out.println(isAlphaPal("A1b!b2a") + " " + isAlphaPal("A1b!c2a"));
    }
}`,
    options: [
      "if (c1 == c2) return false;",
      "if (c1 != c2) break;",
      "if (c1 != c2) return false;",
      "if (c1 == c2) return true;"
    ],
    correctIndex: 2,
    explanation:
      "Once both c1 and c2 are letters, any mismatch (c1 != c2) means the string is not a palindrome, so we must immediately return false. Using break would fall through to return true; at the end, and returning true on the first match would skip checking inner letters.",
    traceHeaders: ["Input", "Letters compared", "Result with c1 != c2 -> return false"],
    traceRows: [
      ["\"A1b!b2a\"", "('a','a'), ('b','b')", "true"],
      ["\"A1b!c2a\"", "('a','a'), ('b','c') mismatch!", "false"]
    ]
  }
];
