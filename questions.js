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
    options: ["6", "9", "10", "15"],
    correctIndex: 1,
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
    options: ["Nothing is printed", "10", "10 11", "Infinite loop"],
    correctIndex: 1,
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
    options: ["1 2 3", "2 3 4", "1 2 3 4", "2 3"],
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
    options: ["0 1 2 3 4", "4", "5", "Compilation error"],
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
      "Prints 0 1 and enters an infinite loop",
      "Compilation error"
    ],
    correctIndex: 2,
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
    options: ["2 1", "3 -1", "2 0", "3 1"],
    correctIndex: 0,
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
    options: ["4", "6", "10", "16"],
    correctIndex: 2,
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
      "21 31 32",
      "11 22 33",
      "Nothing is printed"
    ],
    correctIndex: 1,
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
    options: ["18", "9", "3", "6"],
    correctIndex: 2,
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
    options: ["7", "10", "12", "14"],
    correctIndex: 1,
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
    options: ["i += 2;", "i -= 2;", "i--;", "i /= 2;"],
    correctIndex: 1,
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
    options: ["fact += i;", "fact = i * i;", "fact *= i;", "fact = fact * 5;"],
    correctIndex: 2,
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
      "rev += digit;",
      "rev = rev * 10 + digit;",
      "rev = digit * 10 + rev;",
      "rev = num * 10 + digit;"
    ],
    correctIndex: 1,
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
    options: ["n %= 10;", "n -= 10;", "n /= 10;", "n--;"],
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
      "if (i == j) continue;",
      "if (i != j) continue;",
      "if (i == j) return;"
    ],
    correctIndex: 1,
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
    options: ["1", "2", "3", "4"],
    correctIndex: 1,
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
    options: ["b = a / b;", "b = a % b;", "b = temp % a;", "b -= a;"],
    correctIndex: 1,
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
    options: ["3 2 1", "3 2 1 0", "2 1 0", "3 2"],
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
    options: ["2", "3", "4", "6"],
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
    options: ["9", "12", "16", "21"],
    correctIndex: 2,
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
    options: ["3", "4", "6", "18"],
    correctIndex: 0,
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
    options: ["3", "6", "12", "24"],
    correctIndex: 1,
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
    options: ["base += 2;", "base *= 2;", "base *= 10;", "base++;"],
    correctIndex: 1,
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
    options: ["3 1", "4 1", "4 0", "5 1"],
    correctIndex: 1,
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
    options: ["4 2 3", "9 3 1", "3 2 3", "4 3 1"],
    correctIndex: 0,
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
    options: ["3 4 9", "3 10 15", "3 7 12", "2 4 9"],
    correctIndex: 0,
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
    options: ["11", "14", "17", "20"],
    correctIndex: 1,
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
      "int col = (i % 2 == 0) ? j : grid[i].length - 1 - j;",
      "int col = (j % 2 == 0) ? i : grid[i].length - 1 - i;",
      "int col = (i % 2 != 0) ? j : grid[i].length - 1 - j;",
      "int col = grid[i].length - 1 - j;"
    ],
    correctIndex: 0,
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
    options: ["3 4", "4 5", "5 1", "ArrayIndexOutOfBoundsException"],
    correctIndex: 1,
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
    options: ["10 6", "-2 4", "1 3", "-2 6"],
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
    options: ["4 2 9", "6 2 0", "4 2 0", "6 4 9"],
    correctIndex: 1,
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
    options: ["18 3 -1", "21 3 0", "16 3 1", "18 2 -1"],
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
    options: ["Sum = 24", "Sum = 37", "Sum = 47", "Sum = 19"],
    correctIndex: 1,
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
    options: ["Score = 9", "Score = 10", "Score = 12", "Score = 8"],
    correctIndex: 1,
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
    options: ["13 18 10 28", "13 18 18 10", "13 18 15 20", "13 18 23 10"],
    correctIndex: 1,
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
      "42 64 86 87 84",
      "42 46 64 68 86",
      "ArrayIndexOutOfBoundsException"
    ],
    correctIndex: 1,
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
    options: ["Total = 16", "Total = 18", "Total = 21", "Total = 24"],
    correctIndex: 1,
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
    options: ["x--;", "x /= 2;", "x -= 2;", "continue;"],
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
  }
];
