const QUESTIONS = [
  {
    "id": 1,
    "level": "Basic",
    "topic": "for",
    "topicLabel": "for loop",
    "focus": "Step increment & loop termination",
    "prompt": "What will be the output of the following Java code?",
    "code": "int sum = 0;\nfor (int i = 1; i <= 5; i += 2) {\n    sum += i;\n}\nSystem.out.println(sum);",
    "options": [
      "6",
      "10",
      "9",
      "15"
    ],
    "correctIndex": 2,
    "explanation": "The loop starts at i = 1 and increments by 2 each iteration (i += 2). It executes for i = 1, 3, and 5. When i becomes 7, the condition (7 <= 5) is false and the loop terminates. Thus, sum = 1 + 3 + 5 = 9.",
    "traceHeaders": [
      "Iteration",
      "i (before check)",
      "i <= 5",
      "sum (after)",
      "i (after update)"
    ],
    "traceRows": [
      [
        "1",
        "1",
        "true",
        "0 + 1 = 1",
        "3"
      ],
      [
        "2",
        "3",
        "true",
        "1 + 3 = 4",
        "5"
      ],
      [
        "3",
        "5",
        "true",
        "4 + 5 = 9",
        "7"
      ],
      [
        "4",
        "7",
        "false (exit)",
        "9",
        "—"
      ]
    ]
  },
  {
    "id": 2,
    "level": "Basic",
    "topic": "do-while",
    "topicLabel": "do-while loop",
    "focus": "Exit-controlled guarantee",
    "prompt": "What will be the output of the following Java code?",
    "code": "int x = 10;\ndo {\n    System.out.print(x + \" \");\n    x++;\n} while (x < 10);",
    "options": [
      "10",
      "Nothing is printed",
      "10 11",
      "Infinite loop"
    ],
    "correctIndex": 0,
    "explanation": "A do-while loop is exit-controlled: the body executes at least once before evaluating the condition. It prints 10, increments x to 11, then checks (11 < 10) which is false, ending the loop.",
    "traceHeaders": [
      "Iteration",
      "x (at start)",
      "Printed",
      "x (after x++)",
      "x < 10"
    ],
    "traceRows": [
      [
        "1",
        "10",
        "10",
        "11",
        "false (exit)"
      ]
    ]
  },
  {
    "id": 3,
    "level": "Basic",
    "topic": "while",
    "topicLabel": "while loop",
    "focus": "Post-increment inside condition",
    "prompt": "What will be the output of the following Java code?",
    "code": "int i = 1;\nwhile (i++ <= 3) {\n    System.out.print(i + \" \");\n}",
    "options": [
      "1 2 3",
      "2 3 4",
      "1 2 3 4",
      "2 3"
    ],
    "correctIndex": 1,
    "explanation": "Post-increment (i++) compares the current value of i against 3 first, and immediately increments i before entering the loop body. So when 1 <= 3 is true, i becomes 2 before printing. This repeats for 2 <= 3 (prints 3) and 3 <= 3 (prints 4).",
    "traceHeaders": [
      "Check #",
      "i (tested)",
      "i++ <= 3",
      "i (inside body)",
      "Printed"
    ],
    "traceRows": [
      [
        "1",
        "1",
        "true",
        "2",
        "2"
      ],
      [
        "2",
        "2",
        "true",
        "3",
        "3"
      ],
      [
        "3",
        "3",
        "true",
        "4",
        "4"
      ],
      [
        "4",
        "4",
        "false (exit)",
        "5",
        "—"
      ]
    ]
  },
  {
    "id": 4,
    "level": "Intermediate",
    "topic": "for",
    "topicLabel": "for loop",
    "focus": "Trailing semicolon trap",
    "prompt": "What will be the output of the following Java code?",
    "code": "int i;\nfor (i = 0; i < 5; i++);\n{\n    System.out.println(i);\n}",
    "options": [
      "0 1 2 3 4",
      "4",
      "5",
      "Compilation error"
    ],
    "correctIndex": 2,
    "explanation": "The semicolon right after the for header terminates the loop with an empty body. The loop runs 5 times until i becomes 5 (failing i < 5). Because i was declared outside the loop, it remains in scope and the standalone block prints 5 once.",
    "traceHeaders": [
      "Step",
      "i",
      "i < 5",
      "Action"
    ],
    "traceRows": [
      [
        "Init",
        "0",
        "true",
        "Empty body; i++ -> 1"
      ],
      [
        "Iter 2..5",
        "1..4",
        "true",
        "Empty body; i++ -> 5"
      ],
      [
        "Check",
        "5",
        "false",
        "Loop exits"
      ],
      [
        "Block",
        "5",
        "—",
        "Prints 5"
      ]
    ]
  },
  {
    "id": 5,
    "level": "Intermediate",
    "topic": "while",
    "topicLabel": "while loop",
    "focus": "continue skipping update statement",
    "prompt": "What happens when the following Java code is executed?",
    "code": "int i = 0;\nwhile (i < 4) {\n    if (i == 2) {\n        continue;\n    }\n    System.out.print(i + \" \");\n    i++;\n}",
    "options": [
      "Prints 0 1 3",
      "Prints 0 1 2 3",
      "Compilation error",
      "Prints 0 1 and enters an infinite loop"
    ],
    "correctIndex": 3,
    "explanation": "For i = 0 and i = 1, it prints 0 1 and increments i. When i becomes 2, (i == 2) is true and continue jumps directly back to while (i < 4), skipping both print and i++. Since i remains 2 forever, the loop never terminates.",
    "traceHeaders": [
      "Iteration",
      "i (at start)",
      "i == 2",
      "Action",
      "i (at end)"
    ],
    "traceRows": [
      [
        "1",
        "0",
        "false",
        "Prints 0, i++",
        "1"
      ],
      [
        "2",
        "1",
        "false",
        "Prints 1, i++",
        "2"
      ],
      [
        "3",
        "2",
        "true",
        "continue (skips print & i++)",
        "2"
      ],
      [
        "4+",
        "2",
        "true",
        "Repeats indefinitely (infinite loop)",
        "2"
      ]
    ]
  },
  {
    "id": 6,
    "level": "Intermediate",
    "topic": "do-while",
    "topicLabel": "do-while loop",
    "focus": "Condition check vs. break statement",
    "prompt": "What will be the output of the following Java code?",
    "code": "int count = 0;\nint num = 5;\ndo {\n    num -= 2;\n    count++;\n    if (num <= 0) {\n        break;\n    }\n} while (num > 1);\nSystem.out.println(count + \" \" + num);",
    "options": [
      "3 1",
      "3 -1",
      "2 0",
      "2 1"
    ],
    "correctIndex": 3,
    "explanation": "In iteration 1, num becomes 3 and count becomes 1 (3 > 1 is true). In iteration 2, num becomes 1 and count becomes 2. Since num <= 0 is false, break is not triggered; then while (1 > 1) evaluates to false and the loop exits cleanly, printing 2 1.",
    "traceHeaders": [
      "Iteration",
      "num (after -=2)",
      "count",
      "num <= 0",
      "num > 1"
    ],
    "traceRows": [
      [
        "1",
        "3",
        "1",
        "false",
        "true (continue)"
      ],
      [
        "2",
        "1",
        "2",
        "false",
        "false (exit)"
      ]
    ]
  },
  {
    "id": 7,
    "level": "Intermediate",
    "topic": "nested",
    "topicLabel": "nested loop",
    "focus": "Triangular pattern iteration count",
    "prompt": "How many times will '*' be printed by the following Java code?",
    "code": "for (int i = 1; i <= 4; i++) {\n    for (int j = 1; j <= i; j++) {\n        System.out.print(\"*\");\n    }\n}",
    "options": [
      "10",
      "6",
      "4",
      "16"
    ],
    "correctIndex": 0,
    "explanation": "The inner loop runs i times for each outer iteration i = 1, 2, 3, 4. Total '*' printed = 1 + 2 + 3 + 4 = 10.",
    "traceHeaders": [
      "Outer i",
      "Inner j values",
      "Stars printed",
      "Cumulative"
    ],
    "traceRows": [
      [
        "1",
        "1",
        "1",
        "1"
      ],
      [
        "2",
        "1, 2",
        "2",
        "3"
      ],
      [
        "3",
        "1, 2, 3",
        "3",
        "6"
      ],
      [
        "4",
        "1, 2, 3, 4",
        "4",
        "10"
      ]
    ]
  },
  {
    "id": 8,
    "level": "Advanced",
    "topic": "nested",
    "topicLabel": "nested loop",
    "focus": "break scope inside nested loops",
    "prompt": "What will be the output of the following Java code?",
    "code": "for (int i = 1; i <= 3; i++) {\n    for (int j = 1; j <= 3; j++) {\n        if (i == j) {\n            break;\n        }\n        System.out.print(i + \"\" + j + \" \");\n    }\n}",
    "options": [
      "12 13 21 23 31 32",
      "11 22 33",
      "21 31 32",
      "Nothing is printed"
    ],
    "correctIndex": 2,
    "explanation": "An unlabeled break exits only the innermost loop. When i = 1, j = 1 hits i == j and breaks immediately. When i = 2, j = 1 prints 21, then j = 2 breaks. When i = 3, j = 1 and j = 2 print 31 32, then j = 3 breaks.",
    "traceHeaders": [
      "i",
      "j",
      "i == j",
      "Action / Output"
    ],
    "traceRows": [
      [
        "1",
        "1",
        "true",
        "break inner loop"
      ],
      [
        "2",
        "1",
        "false",
        "prints 21"
      ],
      [
        "2",
        "2",
        "true",
        "break inner loop"
      ],
      [
        "3",
        "1",
        "false",
        "prints 31"
      ],
      [
        "3",
        "2",
        "false",
        "prints 32"
      ],
      [
        "3",
        "3",
        "true",
        "break inner loop"
      ]
    ]
  },
  {
    "id": 9,
    "level": "Advanced",
    "topic": "nested",
    "topicLabel": "nested loop",
    "focus": "Outer variable not re-initialized",
    "prompt": "What will be the output of the following Java code?",
    "code": "int total = 0;\nint j = 1;\nfor (int i = 1; i <= 3; i++) {\n    while (j <= 2) {\n        total += i * j;\n        j++;\n    }\n}\nSystem.out.println(total);",
    "options": [
      "18",
      "3",
      "9",
      "6"
    ],
    "correctIndex": 1,
    "explanation": "Notice j = 1 is initialized outside the for loop and is never reset. During i = 1, the while loop runs for j = 1 and j = 2 (total = 1*1 + 1*2 = 3) and leaves j = 3. For i = 2 and i = 3, while (3 <= 2) is immediately false.",
    "traceHeaders": [
      "i",
      "j (at start of while)",
      "j <= 2",
      "total (after)"
    ],
    "traceRows": [
      [
        "1",
        "1",
        "true",
        "0 + (1*1) = 1 (j->2)"
      ],
      [
        "1",
        "2",
        "true",
        "1 + (1*2) = 3 (j->3)"
      ],
      [
        "1",
        "3",
        "false",
        "3"
      ],
      [
        "2",
        "3",
        "false (skipped)",
        "3"
      ],
      [
        "3",
        "3",
        "false (skipped)",
        "3"
      ]
    ]
  },
  {
    "id": 10,
    "level": "Advanced",
    "topic": "do-while",
    "topicLabel": "nested + do-while",
    "focus": "continue inside do-while nested in for",
    "prompt": "What will be the output of the following Java code?",
    "code": "int result = 0;\nfor (int i = 1; i <= 3; i++) {\n    int j = i;\n    do {\n        if (j % 2 == 0) {\n            j++;\n            continue;\n        }\n        result += j;\n        j++;\n    } while (j <= 3);\n}\nSystem.out.println(result);",
    "options": [
      "10",
      "7",
      "12",
      "14"
    ],
    "correctIndex": 0,
    "explanation": "In a do-while loop, continue jumps directly to the while condition check. For i = 1: odd values 1 and 3 are added (result = 4). For i = 2: j = 2 is even so it increments to 3 and continues to while (3 <= 3), then adds 3 (result = 7). For i = 3: adds 3 (result = 10).",
    "traceHeaders": [
      "i",
      "j",
      "j % 2 == 0",
      "result (after)",
      "while (j <= 3)"
    ],
    "traceRows": [
      [
        "1",
        "1",
        "false",
        "0 + 1 = 1 (j->2)",
        "2 <= 3 (true)"
      ],
      [
        "1",
        "2",
        "true (continue)",
        "1 (j->3)",
        "3 <= 3 (true)"
      ],
      [
        "1",
        "3",
        "false",
        "1 + 3 = 4 (j->4)",
        "4 <= 3 (false)"
      ],
      [
        "2",
        "2",
        "true (continue)",
        "4 (j->3)",
        "3 <= 3 (true)"
      ],
      [
        "2",
        "3",
        "false",
        "4 + 3 = 7 (j->4)",
        "4 <= 3 (false)"
      ],
      [
        "3",
        "3",
        "false",
        "7 + 3 = 10 (j->4)",
        "4 <= 3 (false)"
      ]
    ]
  },
  {
    "id": 11,
    "level": "Basic",
    "topic": "while",
    "topicLabel": "while loop · missing line",
    "focus": "Find the missing line — reverse step update",
    "prompt": "Which missing line should replace // ____ MISSING LINE ____ so the code prints 10 8 6 4 2?",
    "code": "int i = 10;\nwhile (i >= 2) {\n    System.out.print(i + \" \");\n    // ____ MISSING LINE ____\n}",
    "options": [
      "i -= 2;",
      "i += 2;",
      "i--;",
      "i /= 2;"
    ],
    "correctIndex": 0,
    "explanation": "Starting at i = 10 and stepping down by 2 (i -= 2;) produces 10, 8, 6, 4, 2. When i becomes 0, (0 >= 2) is false and the loop terminates.",
    "traceHeaders": [
      "Iteration",
      "i (before print)",
      "Printed",
      "i (after i -= 2)",
      "i >= 2"
    ],
    "traceRows": [
      [
        "1",
        "10",
        "10",
        "8",
        "true"
      ],
      [
        "2",
        "8",
        "8",
        "6",
        "true"
      ],
      [
        "3",
        "6",
        "6",
        "4",
        "true"
      ],
      [
        "4",
        "4",
        "4",
        "2",
        "true"
      ],
      [
        "5",
        "2",
        "2",
        "0",
        "false (exit)"
      ]
    ]
  },
  {
    "id": 12,
    "level": "Basic",
    "topic": "for",
    "topicLabel": "for loop · missing line",
    "focus": "Find the missing line — factorial accumulator",
    "prompt": "Which missing line should replace // ____ MISSING LINE ____ so the code prints 120 (factorial of 5)?",
    "code": "int fact = 1;\nfor (int i = 1; i <= 5; i++) {\n    // ____ MISSING LINE ____\n}\nSystem.out.println(fact);",
    "options": [
      "fact += i;",
      "fact = i * i;",
      "fact = fact * 5;",
      "fact *= i;"
    ],
    "correctIndex": 3,
    "explanation": "To compute 5! = 1 * 2 * 3 * 4 * 5, fact must be multiplied by the loop counter i on every iteration using fact *= i;. Using fact += i; would instead compute 1 + 15 = 16.",
    "traceHeaders": [
      "Iteration",
      "i",
      "Operation",
      "fact (after)"
    ],
    "traceRows": [
      [
        "1",
        "1",
        "1 * 1",
        "1"
      ],
      [
        "2",
        "2",
        "1 * 2",
        "2"
      ],
      [
        "3",
        "3",
        "2 * 3",
        "6"
      ],
      [
        "4",
        "4",
        "6 * 4",
        "24"
      ],
      [
        "5",
        "5",
        "24 * 5",
        "120"
      ]
    ]
  },
  {
    "id": 13,
    "level": "Intermediate",
    "topic": "while",
    "topicLabel": "while loop · missing line",
    "focus": "Find the missing line — reverse a number",
    "prompt": "Which missing line should replace // ____ MISSING LINE ____ so the code reverses num = 1234 and prints 4321?",
    "code": "int num = 1234;\nint rev = 0;\nwhile (num > 0) {\n    int digit = num % 10;\n    // ____ MISSING LINE ____\n    num /= 10;\n}\nSystem.out.println(rev);",
    "options": [
      "rev = rev * 10 + digit;",
      "rev += digit;",
      "rev = digit * 10 + rev;",
      "rev = num * 10 + digit;"
    ],
    "correctIndex": 0,
    "explanation": "Multiplying rev by 10 shifts previously extracted digits one place to the left before appending the new last digit: rev = rev * 10 + digit;.",
    "traceHeaders": [
      "Iteration",
      "num (start)",
      "digit = num % 10",
      "rev = rev * 10 + digit",
      "num /= 10"
    ],
    "traceRows": [
      [
        "1",
        "1234",
        "4",
        "0 * 10 + 4 = 4",
        "123"
      ],
      [
        "2",
        "123",
        "3",
        "4 * 10 + 3 = 43",
        "12"
      ],
      [
        "3",
        "12",
        "2",
        "43 * 10 + 2 = 432",
        "1"
      ],
      [
        "4",
        "1",
        "1",
        "432 * 10 + 1 = 4321",
        "0 (exit)"
      ]
    ]
  },
  {
    "id": 14,
    "level": "Intermediate",
    "topic": "do-while",
    "topicLabel": "do-while loop · missing line",
    "focus": "Find the missing line — count digits",
    "prompt": "Which missing line should replace // ____ MISSING LINE ____ so the code prints 3 (number of digits in 508)?",
    "code": "int n = 508;\nint digits = 0;\ndo {\n    digits++;\n    // ____ MISSING LINE ____\n} while (n > 0);\nSystem.out.println(digits);",
    "options": [
      "n %= 10;",
      "n -= 10;",
      "n /= 10;",
      "n--;"
    ],
    "correctIndex": 2,
    "explanation": "Integer division n /= 10; removes the rightmost digit on each iteration (508 -> 50 -> 5 -> 0). Using do-while also ensures n = 0 counts as 1 digit.",
    "traceHeaders": [
      "Iteration",
      "digits",
      "n /= 10",
      "n > 0"
    ],
    "traceRows": [
      [
        "1",
        "1",
        "508 / 10 = 50",
        "true"
      ],
      [
        "2",
        "2",
        "50 / 10 = 5",
        "true"
      ],
      [
        "3",
        "3",
        "5 / 10 = 0",
        "false (exit)"
      ]
    ]
  },
  {
    "id": 15,
    "level": "Advanced",
    "topic": "nested",
    "topicLabel": "nested loop · missing line",
    "focus": "Find the missing line — skip diagonal pairs",
    "prompt": "Which missing line should replace // ____ MISSING LINE ____ so the code prints 12 13 21 23 31 32?",
    "code": "for (int i = 1; i <= 3; i++) {\n    for (int j = 1; j <= 3; j++) {\n        // ____ MISSING LINE ____\n        System.out.print(i + \"\" + j + \" \");\n    }\n}",
    "options": [
      "if (i == j) break;",
      "if (i != j) continue;",
      "if (i == j) continue;",
      "if (i == j) return;"
    ],
    "correctIndex": 2,
    "explanation": "Using if (i == j) continue; skips printing only when i equals j (11, 22, 33) and continues the inner loop to remaining j values. In contrast, break (as in Q8) would exit the inner loop early and skip 12 and 13.",
    "traceHeaders": [
      "i",
      "j",
      "i == j",
      "Action / Output"
    ],
    "traceRows": [
      [
        "1",
        "1",
        "true",
        "continue (skips 11)"
      ],
      [
        "1",
        "2, 3",
        "false",
        "prints 12 13"
      ],
      [
        "2",
        "2",
        "true",
        "continue (skips 22)"
      ],
      [
        "2",
        "1, 3",
        "false",
        "prints 21 23"
      ],
      [
        "3",
        "3",
        "true",
        "continue (skips 33)"
      ],
      [
        "3",
        "1, 2",
        "false",
        "prints 31 32"
      ]
    ]
  },
  {
    "id": 16,
    "level": "Intermediate",
    "topic": "for",
    "topicLabel": "for loop",
    "focus": "Multiple loop variables with comma operator",
    "prompt": "What will be the output of the following Java code?",
    "code": "int count = 0;\nfor (int i = 1, j = 10; i < j; i += 2, j -= 3) {\n    count++;\n}\nSystem.out.println(count);",
    "options": [
      "2",
      "1",
      "3",
      "4"
    ],
    "correctIndex": 0,
    "explanation": "A for loop can initialize and update multiple variables separated by commas. Iteration 1: (1 < 10) is true, count = 1, then i = 3, j = 7. Iteration 2: (3 < 7) is true, count = 2, then i = 5, j = 4. Next check (5 < 4) is false, so the loop exits.",
    "traceHeaders": [
      "Check #",
      "i",
      "j",
      "i < j",
      "count (after)"
    ],
    "traceRows": [
      [
        "1",
        "1",
        "10",
        "true",
        "1 (i->3, j->7)"
      ],
      [
        "2",
        "3",
        "7",
        "true",
        "2 (i->5, j->4)"
      ],
      [
        "3",
        "5",
        "4",
        "false (exit)",
        "2"
      ]
    ]
  },
  {
    "id": 17,
    "level": "Intermediate",
    "topic": "while",
    "topicLabel": "while loop · missing line",
    "focus": "Find the missing line — Euclidean GCD",
    "prompt": "Which missing line should replace // ____ MISSING LINE ____ so the code computes and prints 6 (the GCD of 48 and 18)?",
    "code": "int a = 48, b = 18;\nwhile (b != 0) {\n    int temp = b;\n    // ____ MISSING LINE ____\n    a = temp;\n}\nSystem.out.println(a);",
    "options": [
      "b = a % b;",
      "b = a / b;",
      "b = temp % a;",
      "b -= a;"
    ],
    "correctIndex": 0,
    "explanation": "Euclidean algorithm replaces (a, b) with (b, a % b) until b becomes 0. Storing b in temp first allows b = a % b; before assigning a = temp;.",
    "traceHeaders": [
      "Iteration",
      "a (start)",
      "b (start)",
      "b = a % b",
      "a = temp"
    ],
    "traceRows": [
      [
        "1",
        "48",
        "18",
        "48 % 18 = 12",
        "18"
      ],
      [
        "2",
        "18",
        "12",
        "18 % 12 = 6",
        "12"
      ],
      [
        "3",
        "12",
        "6",
        "12 % 6 = 0",
        "6 (exit)"
      ]
    ]
  },
  {
    "id": 18,
    "level": "Intermediate",
    "topic": "do-while",
    "topicLabel": "do-while loop",
    "focus": "Post-decrement inside while condition",
    "prompt": "What will be the output of the following Java code?",
    "code": "int x = 3;\ndo {\n    System.out.print(x + \" \");\n} while (x-- > 0);",
    "options": [
      "3 2 1",
      "3 2 1 0",
      "2 1 0",
      "3 2"
    ],
    "correctIndex": 1,
    "explanation": "Post-decrement (x--) compares the current value of x against 0 first, then decrements x. When x is 1, (1 > 0) is true and x becomes 0, so the loop runs once more and prints 0 before (0 > 0) evaluates to false.",
    "traceHeaders": [
      "Iteration",
      "Printed",
      "Condition tested",
      "x (after x--)"
    ],
    "traceRows": [
      [
        "1",
        "3",
        "3 > 0 (true)",
        "2"
      ],
      [
        "2",
        "2",
        "2 > 0 (true)",
        "1"
      ],
      [
        "3",
        "1",
        "1 > 0 (true)",
        "0"
      ],
      [
        "4",
        "0",
        "0 > 0 (false, exit)",
        "-1"
      ]
    ]
  },
  {
    "id": 19,
    "level": "Intermediate",
    "topic": "nested",
    "topicLabel": "nested loop",
    "focus": "Unique pair iteration with j = i + 1",
    "prompt": "What will be the output of the following Java code?",
    "code": "int count = 0;\nfor (int i = 1; i <= 4; i++) {\n    for (int j = i + 1; j <= 4; j++) {\n        if ((i + j) % 2 == 0) {\n            count++;\n        }\n    }\n}\nSystem.out.println(count);",
    "options": [
      "2",
      "3",
      "4",
      "6"
    ],
    "correctIndex": 0,
    "explanation": "The inner loop checks unordered pairs (i, j) with i < j from {1, 2, 3, 4}: (1,2), (1,3), (1,4), (2,3), (2,4), (3,4). Only (1,3) -> 4 and (2,4) -> 6 have even sums, so count is 2.",
    "traceHeaders": [
      "i",
      "j values checked",
      "Pairs with even (i + j)",
      "count"
    ],
    "traceRows": [
      [
        "1",
        "2, 3, 4",
        "(1, 3)",
        "1"
      ],
      [
        "2",
        "3, 4",
        "(2, 4)",
        "2"
      ],
      [
        "3",
        "4",
        "none",
        "2"
      ],
      [
        "4",
        "— (5 <= 4 false)",
        "none",
        "2"
      ]
    ]
  },
  {
    "id": 20,
    "level": "Intermediate",
    "topic": "for",
    "topicLabel": "for loop",
    "focus": "Modifying loop counter inside loop body",
    "prompt": "What will be the output of the following Java code?",
    "code": "int sum = 0;\nfor (int i = 1; i <= 6; i++) {\n    if (i % 2 == 0) {\n        i++;\n    }\n    sum += i;\n}\nSystem.out.println(sum);",
    "options": [
      "9",
      "16",
      "12",
      "21"
    ],
    "correctIndex": 1,
    "explanation": "When i is even (2, 4, 6), i++ inside the body advances i to 3, 5, and 7 respectively before adding to sum, and the for-header i++ runs afterward. Thus sum adds 1 + 3 + 5 + 7 = 16.",
    "traceHeaders": [
      "i (at check)",
      "i % 2 == 0",
      "i (added to sum)",
      "sum",
      "i (after header i++)"
    ],
    "traceRows": [
      [
        "1",
        "false",
        "1",
        "1",
        "2"
      ],
      [
        "2",
        "true (i++ -> 3)",
        "3",
        "4",
        "4"
      ],
      [
        "4",
        "true (i++ -> 5)",
        "5",
        "9",
        "6"
      ],
      [
        "6",
        "true (i++ -> 7)",
        "7",
        "16",
        "8 (exit)"
      ]
    ]
  },
  {
    "id": 21,
    "level": "Advanced",
    "topic": "nested",
    "topicLabel": "nested loop",
    "focus": "Labeled break exiting outer loop",
    "prompt": "What will be the output of the following Java code?",
    "code": "int total = 0;\nouter:\nfor (int i = 1; i <= 3; i++) {\n    for (int j = 1; j <= 3; j++) {\n        if (i + j == 4) {\n            break outer;\n        }\n        total += j;\n    }\n}\nSystem.out.println(total);",
    "options": [
      "6",
      "4",
      "3",
      "18"
    ],
    "correctIndex": 2,
    "explanation": "When i = 1: j = 1 adds 1 (total = 1), j = 2 adds 2 (total = 3), and j = 3 satisfies (1 + 3 == 4). break outer; immediately exits the outer loop as well, so total stays 3.",
    "traceHeaders": [
      "i",
      "j",
      "i + j == 4",
      "total / Action"
    ],
    "traceRows": [
      [
        "1",
        "1",
        "false (2)",
        "total = 0 + 1 = 1"
      ],
      [
        "1",
        "2",
        "false (3)",
        "total = 1 + 2 = 3"
      ],
      [
        "1",
        "3",
        "true (4)",
        "break outer (exits both loops)"
      ]
    ]
  },
  {
    "id": 22,
    "level": "Advanced",
    "topic": "nested",
    "topicLabel": "nested loop",
    "focus": "Labeled continue skipping to outer iteration",
    "prompt": "What will be the output of the following Java code?",
    "code": "int sum = 0;\nouter:\nfor (int i = 1; i <= 3; i++) {\n    for (int j = 1; j <= 3; j++) {\n        if (j == 2) {\n            continue outer;\n        }\n        sum += i * j;\n    }\n}\nSystem.out.println(sum);",
    "options": [
      "3",
      "24",
      "12",
      "6"
    ],
    "correctIndex": 3,
    "explanation": "For each outer i (1, 2, 3), j = 1 adds i * 1 to sum. When j == 2, continue outer; abandons the rest of the inner loop (including j = 3) and proceeds directly to i++. Thus sum = 1 + 2 + 3 = 6.",
    "traceHeaders": [
      "i",
      "j",
      "j == 2",
      "Action / sum"
    ],
    "traceRows": [
      [
        "1",
        "1",
        "false",
        "sum = 0 + 1 = 1"
      ],
      [
        "1",
        "2",
        "true",
        "continue outer (i -> 2)"
      ],
      [
        "2",
        "1",
        "false",
        "sum = 1 + 2 = 3"
      ],
      [
        "2",
        "2",
        "true",
        "continue outer (i -> 3)"
      ],
      [
        "3",
        "1",
        "false",
        "sum = 3 + 3 = 6"
      ],
      [
        "3",
        "2",
        "true",
        "continue outer (i -> 4, exit)"
      ]
    ]
  },
  {
    "id": 23,
    "level": "Advanced",
    "topic": "while",
    "topicLabel": "while loop · missing line",
    "focus": "Find the missing line — binary to decimal",
    "prompt": "Which missing line should replace // ____ MISSING LINE ____ so the code converts binary 1011 to decimal and prints 11?",
    "code": "int bin = 1011;\nint dec = 0;\nint base = 1;\nwhile (bin > 0) {\n    int last = bin % 10;\n    dec += last * base;\n    // ____ MISSING LINE ____\n    bin /= 10;\n}\nSystem.out.println(dec);",
    "options": [
      "base += 2;",
      "base *= 10;",
      "base *= 2;",
      "base++;"
    ],
    "correctIndex": 2,
    "explanation": "Each binary digit position represents a power of 2 (1, 2, 4, 8, ...). Multiplying base by 2 (base *= 2;) after each digit computes 1*1 + 1*2 + 0*4 + 1*8 = 11.",
    "traceHeaders": [
      "Iteration",
      "bin",
      "last",
      "dec (after)",
      "base (after *= 2)"
    ],
    "traceRows": [
      [
        "1",
        "1011",
        "1",
        "0 + 1*1 = 1",
        "2"
      ],
      [
        "2",
        "101",
        "1",
        "1 + 1*2 = 3",
        "4"
      ],
      [
        "3",
        "10",
        "0",
        "3 + 0*4 = 3",
        "8"
      ],
      [
        "4",
        "1",
        "1",
        "3 + 1*8 = 11",
        "16 (bin=0, exit)"
      ]
    ]
  },
  {
    "id": 24,
    "level": "Advanced",
    "topic": "do-while",
    "topicLabel": "nested + do-while",
    "focus": "Shared state modified by nested while & do-while",
    "prompt": "What will be the output of the following Java code?",
    "code": "int n = 10;\nint steps = 0;\nwhile (n > 1) {\n    do {\n        n -= 3;\n        steps++;\n    } while (n > 5);\n    n += 1;\n}\nSystem.out.println(steps + \" \" + n);",
    "options": [
      "4 1",
      "3 1",
      "4 0",
      "5 1"
    ],
    "correctIndex": 0,
    "explanation": "Outer 1 (n=10): do-while runs twice (10->7->4, steps=2), then n += 1 makes n=5. Outer 2 (n=5): do-while runs once (5->2, steps=3), then n=3. Outer 3 (n=3): do-while runs once (3->0, steps=4), then n=1. Now (1 > 1) is false, printing 4 1.",
    "traceHeaders": [
      "Outer iter",
      "n (start)",
      "Inner do-while (n -= 3)",
      "steps",
      "n (after n += 1)"
    ],
    "traceRows": [
      [
        "1",
        "10",
        "10->7 (>5), 7->4 (<=5)",
        "2",
        "5"
      ],
      [
        "2",
        "5",
        "5->2 (<=5)",
        "3",
        "3"
      ],
      [
        "3",
        "3",
        "3->0 (<=5)",
        "4",
        "1 (exit)"
      ]
    ]
  },
  {
    "id": 25,
    "level": "Advanced",
    "topic": "nested",
    "topicLabel": "nested loop · missing line",
    "focus": "Find the missing line — count primes from 2 to 10",
    "prompt": "Which missing line should replace // ____ MISSING LINE ____ so the code counts prime numbers from 2 to 10 and prints 4?",
    "code": "int primes = 0;\nfor (int n = 2; n <= 10; n++) {\n    boolean isPrime = true;\n    for (int d = 2; d * d <= n; d++) {\n        // ____ MISSING LINE ____\n    }\n    if (isPrime) {\n        primes++;\n    }\n}\nSystem.out.println(primes);",
    "options": [
      "if (n % d == 0) { isPrime = false; break; }",
      "if (n % d != 0) { isPrime = false; break; }",
      "if (n % d == 0) { isPrime = true; continue; }",
      "if (d % n == 0) { isPrime = false; break; }"
    ],
    "correctIndex": 0,
    "explanation": "If any divisor d (where 2 <= d <= sqrt(n)) divides n evenly (n % d == 0), n is composite, so we set isPrime = false and break out of the inner loop. Primes found in [2..10] are 2, 3, 5, 7 (count = 4).",
    "traceHeaders": [
      "n",
      "d checked (d*d <= n)",
      "Divisible (n % d == 0)?",
      "isPrime",
      "primes"
    ],
    "traceRows": [
      [
        "2, 3",
        "none (4 > n)",
        "—",
        "true",
        "2"
      ],
      [
        "4",
        "d = 2",
        "yes (4 % 2 == 0 -> break)",
        "false",
        "2"
      ],
      [
        "5",
        "d = 2",
        "no",
        "true",
        "3"
      ],
      [
        "6",
        "d = 2",
        "yes (break)",
        "false",
        "3"
      ],
      [
        "7",
        "d = 2",
        "no",
        "true",
        "4"
      ],
      [
        "8, 9, 10",
        "d = 2 or 3",
        "yes (break)",
        "false",
        "4"
      ]
    ]
  },
  {
    "id": 26,
    "level": "Intermediate",
    "topic": "arrays",
    "topicLabel": "1D array · while",
    "focus": "Two-pointer compound condition with asymmetric steps",
    "prompt": "What will be the output of the following Java code?",
    "code": "int[] arr = {3, 6, 10, 9, 2, 8, 1, 5};\nint l = 0, r = arr.length - 1, res = 0;\nwhile (l <= r && ((arr[l] + arr[r]) % 2 == 0 || arr[l] < arr[r])) {\n    res += arr[r] - arr[l];\n    l++;\n    r -= 2;\n}\nSystem.out.println(res + \" \" + l + \" \" + r);",
    "options": [
      "4 3 1",
      "9 3 1",
      "3 2 3",
      "4 2 3"
    ],
    "correctIndex": 3,
    "explanation": "At (l=0, r=7): 3+5=8 (even), res = 5-3 = 2, then l=1, r=5. At (l=1, r=5): 6+8=14 (even), res = 2 + (8-6) = 4, then l=2, r=3. At (l=2, r=3): 10+9=19 (odd) and 10 < 9 is false, so the loop exits with res=4, l=2, r=3.",
    "traceHeaders": [
      "Step",
      "l, r",
      "arr[l], arr[r]",
      "(sum even) || (arr[l] < arr[r])",
      "res (after)",
      "next l, r"
    ],
    "traceRows": [
      [
        "1",
        "0, 7",
        "3, 5",
        "8 even -> true",
        "0 + (5 - 3) = 2",
        "1, 5"
      ],
      [
        "2",
        "1, 5",
        "6, 8",
        "14 even -> true",
        "2 + (8 - 6) = 4",
        "2, 3"
      ],
      [
        "3",
        "2, 3",
        "10, 9",
        "19 odd || 10 < 9 -> false (exit)",
        "4",
        "2, 3"
      ]
    ]
  },
  {
    "id": 27,
    "level": "Intermediate",
    "topic": "arrays",
    "topicLabel": "1D array · for",
    "focus": "In-place array mutation with conditional counter skip",
    "prompt": "What will be the output of the following Java code?",
    "code": "int[] a = {1, 2, 3, 4, 5};\nfor (int i = 0; i < a.length - 1; i++) {\n    a[i + 1] = a[i] + a[i + 1];\n    if (a[i + 1] % 2 == 0) {\n        i++;\n    }\n}\nSystem.out.println(a[1] + \" \" + a[3] + \" \" + a[4]);",
    "options": [
      "3 10 15",
      "3 4 9",
      "3 7 12",
      "2 4 9"
    ],
    "correctIndex": 1,
    "explanation": "i=0: a[1] becomes 1+2=3 (odd). i=1: a[2] becomes 3+3=6 (even!), so body i++ plus header i++ jumps i from 1 to 3, skipping i=2 and leaving a[3]=4 unchanged. i=3: a[4] becomes 4+5=9. Output: 3 4 9.",
    "traceHeaders": [
      "i (start)",
      "a[i+1] updated",
      "a[i+1] even?",
      "Array snapshot",
      "next i"
    ],
    "traceRows": [
      [
        "0",
        "a[1] = 1 + 2 = 3",
        "no",
        "[1, 3, 3, 4, 5]",
        "1"
      ],
      [
        "1",
        "a[2] = 3 + 3 = 6",
        "yes (i++ twice)",
        "[1, 3, 6, 4, 5]",
        "3"
      ],
      [
        "3",
        "a[4] = 4 + 5 = 9",
        "no",
        "[1, 3, 6, 4, 9]",
        "4 (exit)"
      ]
    ]
  },
  {
    "id": 28,
    "level": "Intermediate",
    "topic": "2d-arrays",
    "topicLabel": "2D array · nested for",
    "focus": "Upper-triangular reverse column traversal",
    "prompt": "What will be the output of the following Java code?",
    "code": "int[][] m = {\n    {2, 4, 6},\n    {1, 3, 5},\n    {7, 8, 9}\n};\nint sum = 0;\nfor (int r = 0; r < m.length; r++) {\n    for (int c = m[r].length - 1; c >= r; c--) {\n        if (m[r][c] % 2 != 0) {\n            sum += m[r][c];\n        } else {\n            sum -= (r + c);\n        }\n    }\n}\nSystem.out.println(sum);",
    "options": [
      "14",
      "11",
      "17",
      "20"
    ],
    "correctIndex": 0,
    "explanation": "The inner loop visits upper-triangular cells (c >= r) right-to-left: r=0 visits (0,2)=6 (-2), (0,1)=4 (-1 -> -3), (0,0)=2 (-0 -> -3); r=1 visits (1,2)=5 (+5 -> 2), (1,1)=3 (+3 -> 5); r=2 visits (2,2)=9 (+9 -> 14).",
    "traceHeaders": [
      "r",
      "c",
      "m[r][c]",
      "Branch",
      "sum (after)"
    ],
    "traceRows": [
      [
        "0",
        "2",
        "6",
        "even -> -(0+2)",
        "-2"
      ],
      [
        "0",
        "1",
        "4",
        "even -> -(0+1)",
        "-3"
      ],
      [
        "0",
        "0",
        "2",
        "even -> -(0+0)",
        "-3"
      ],
      [
        "1",
        "2",
        "5",
        "odd -> +5",
        "2"
      ],
      [
        "1",
        "1",
        "3",
        "odd -> +3",
        "5"
      ],
      [
        "2",
        "2",
        "9",
        "odd -> +9",
        "14"
      ]
    ]
  },
  {
    "id": 29,
    "level": "Intermediate",
    "topic": "2d-arrays",
    "topicLabel": "2D array · missing line",
    "focus": "Find the missing line — zig-zag snake traversal",
    "prompt": "Which missing line should replace // ____ MISSING LINE ____ so the code prints the 2D array in zig-zag order: 1 2 3 6 5 4 7 8 9?",
    "code": "int[][] grid = {\n    {1, 2, 3},\n    {4, 5, 6},\n    {7, 8, 9}\n};\nfor (int i = 0; i < grid.length; i++) {\n    for (int j = 0; j < grid[i].length; j++) {\n        // ____ MISSING LINE ____\n        System.out.print(grid[i][col] + \" \");\n    }\n}",
    "options": [
      "int col = (i % 2 != 0) ? j : grid[i].length - 1 - j;",
      "int col = (j % 2 == 0) ? i : grid[i].length - 1 - i;",
      "int col = (i % 2 == 0) ? j : grid[i].length - 1 - j;",
      "int col = grid[i].length - 1 - j;"
    ],
    "correctIndex": 2,
    "explanation": "Even-indexed rows (i = 0, 2) must be traversed left-to-right (col = j), while odd-indexed rows (i = 1) must be traversed right-to-left (col = grid[i].length - 1 - j).",
    "traceHeaders": [
      "Row i",
      "i % 2 == 0",
      "col sequence (j = 0,1,2)",
      "Printed"
    ],
    "traceRows": [
      [
        "0",
        "true",
        "0, 1, 2",
        "1 2 3"
      ],
      [
        "1",
        "false",
        "2, 1, 0",
        "6 5 4"
      ],
      [
        "2",
        "true",
        "0, 1, 2",
        "7 8 9"
      ]
    ]
  },
  {
    "id": 30,
    "level": "Advanced",
    "topic": "arrays",
    "topicLabel": "1D array · while",
    "focus": "Indirect array jumping, sentinel marking & short-circuit bounds",
    "prompt": "What will be the output of the following Java code?",
    "code": "int[] jump = {2, 3, 0, 4, 1};\nint idx = 0, steps = 0;\nwhile (idx >= 0 && idx < jump.length && jump[idx] != -1) {\n    int next = jump[idx];\n    jump[idx] = -1;\n    idx = next + (steps % 2);\n    steps++;\n}\nSystem.out.println(steps + \" \" + idx);",
    "options": [
      "3 4",
      "ArrayIndexOutOfBoundsException",
      "5 1",
      "4 5"
    ],
    "correctIndex": 3,
    "explanation": "Step 0 (idx=0): next=2, jump[0]=-1, idx=2+0=2. Step 1 (idx=2): next=0, jump[2]=-1, idx=0+1=1. Step 2 (idx=1): next=3, jump[1]=-1, idx=3+0=3. Step 3 (idx=3): next=4, jump[3]=-1, idx=4+1=5. Now idx < 5 is false, so && short-circuits safely and prints 4 5.",
    "traceHeaders": [
      "steps",
      "idx (start)",
      "next = jump[idx]",
      "steps % 2",
      "new idx"
    ],
    "traceRows": [
      [
        "0",
        "0",
        "2 (jump[0]=-1)",
        "0",
        "2 + 0 = 2"
      ],
      [
        "1",
        "2",
        "0 (jump[2]=-1)",
        "1",
        "0 + 1 = 1"
      ],
      [
        "2",
        "1",
        "3 (jump[1]=-1)",
        "0",
        "3 + 0 = 3"
      ],
      [
        "3",
        "3",
        "4 (jump[3]=-1)",
        "1",
        "4 + 1 = 5 (exit at idx<5)"
      ]
    ]
  },
  {
    "id": 31,
    "level": "Advanced",
    "topic": "arrays",
    "topicLabel": "1D array · do-while",
    "focus": "Coupled condition (index & accumulator) with continue in do-while",
    "prompt": "What will be the output of the following Java code?",
    "code": "int[] arr = {6, 2, 5, 3, 4, 8};\nint i = 0, acc = 0;\ndo {\n    if (arr[i] % 2 == 0) {\n        acc += arr[i];\n        i += 2;\n        continue;\n    }\n    acc -= arr[i];\n    i++;\n} while (i < arr.length && acc >= 0);\nSystem.out.println(acc + \" \" + i);",
    "options": [
      "10 6",
      "-2 4",
      "1 3",
      "-2 6"
    ],
    "correctIndex": 1,
    "explanation": "i=0 (6 even): acc=6, i=2, continue checks (2<6 && 6>=0) -> true. i=2 (5 odd): acc=1, i=3 -> true. i=3 (3 odd): acc=1-3=-2, i=4 -> while checks (4<6 && -2>=0) which is false! Loop stops early at acc=-2, i=4.",
    "traceHeaders": [
      "Iter",
      "i",
      "arr[i]",
      "acc (after)",
      "next i",
      "while (i < 6 && acc >= 0)"
    ],
    "traceRows": [
      [
        "1",
        "0",
        "6 (even)",
        "0 + 6 = 6",
        "2",
        "true"
      ],
      [
        "2",
        "2",
        "5 (odd)",
        "6 - 5 = 1",
        "3",
        "true"
      ],
      [
        "3",
        "3",
        "3 (odd)",
        "1 - 3 = -2",
        "4",
        "false (acc < 0, exit)"
      ]
    ]
  },
  {
    "id": 32,
    "level": "Advanced",
    "topic": "2d-arrays",
    "topicLabel": "2D array · nested for",
    "focus": "In-place arithmetic swap aliasing on main diagonal",
    "prompt": "What will be the output of the following Java code?",
    "code": "int[][] mat = {\n    {1, 2, 3},\n    {4, 5, 6},\n    {7, 8, 9}\n};\nfor (int i = 0; i < 3; i++) {\n    for (int j = i; j < 3; j++) {\n        mat[i][j] = mat[i][j] + mat[j][i];\n        mat[j][i] = mat[i][j] - mat[j][i];\n    }\n}\nSystem.out.println(mat[0][1] + \" \" + mat[1][0] + \" \" + mat[2][2]);",
    "options": [
      "6 2 0",
      "4 2 9",
      "4 2 0",
      "6 4 9"
    ],
    "correctIndex": 0,
    "explanation": "For off-diagonal pairs (i < j), the 2-line update leaves mat[i][j] = old mat[i][j] + old mat[j][i] (so mat[0][1] = 2 + 4 = 6) and sets mat[j][i] = old mat[i][j] (so mat[1][0] = 2). On the diagonal (i == j), mat[i][i] aliases itself, so mat[i][i] - mat[i][i] = 0 (mat[2][2] = 0).",
    "traceHeaders": [
      "(i, j)",
      "mat[i][j] = sum",
      "mat[j][i] = diff",
      "Key cell result"
    ],
    "traceRows": [
      [
        "(0, 0)",
        "mat[0][0] = 1+1 = 2",
        "mat[0][0] = 2-2 = 0",
        "diagonal -> 0"
      ],
      [
        "(0, 1)",
        "mat[0][1] = 2+4 = 6",
        "mat[1][0] = 6-4 = 2",
        "mat[0][1]=6, mat[1][0]=2"
      ],
      [
        "(0, 2)",
        "mat[0][2] = 3+7 = 10",
        "mat[2][0] = 10-7 = 3",
        "mat[0][2]=10, mat[2][0]=3"
      ],
      [
        "(1, 1)",
        "mat[1][1] = 10",
        "mat[1][1] = 0",
        "diagonal -> 0"
      ],
      [
        "(1, 2)",
        "mat[1][2] = 6+8 = 14",
        "mat[2][1] = 14-8 = 6",
        "mat[1][2]=14, mat[2][1]=6"
      ],
      [
        "(2, 2)",
        "mat[2][2] = 18",
        "mat[2][2] = 0",
        "mat[2][2] = 0"
      ]
    ]
  },
  {
    "id": 33,
    "level": "Advanced",
    "topic": "2d-arrays",
    "topicLabel": "2D array · while",
    "focus": "Multi-branch 2D grid walk with 4-bound exit condition",
    "prompt": "What will be the output of the following Java code?",
    "code": "int[][] m = {\n    {1, 2, 3, 4},\n    {5, 6, 7, 8},\n    {9, 10, 11, 12}\n};\nint r = 0, c = 0, sum = 0;\nwhile (r >= 0 && r < m.length && c >= 0 && c < m[0].length) {\n    sum += m[r][c];\n    if (m[r][c] % 3 == 0) {\n        r++;\n        c--;\n    } else if (m[r][c] % 2 == 0) {\n        r++;\n    } else {\n        c++;\n    }\n}\nSystem.out.println(sum + \" \" + r + \" \" + c);",
    "options": [
      "18 3 -1",
      "21 3 0",
      "16 3 1",
      "18 2 -1"
    ],
    "correctIndex": 0,
    "explanation": "(0,0)=1 (else -> c=1, sum=1) -> (0,1)=2 (even -> r=1, sum=3) -> (1,1)=6 (div by 3 -> r=2, c=0, sum=9) -> (2,0)=9 (div by 3 -> r=3, c=-1, sum=18). Next check sees r < 3 is false and exits, printing 18 3 -1.",
    "traceHeaders": [
      "Step",
      "r, c",
      "m[r][c]",
      "sum (after)",
      "Branch & next r, c"
    ],
    "traceRows": [
      [
        "1",
        "0, 0",
        "1",
        "1",
        "else -> c++ (0, 1)"
      ],
      [
        "2",
        "0, 1",
        "2",
        "3",
        "% 2 == 0 -> r++ (1, 1)"
      ],
      [
        "3",
        "1, 1",
        "6",
        "9",
        "% 3 == 0 -> r++, c-- (2, 0)"
      ],
      [
        "4",
        "2, 0",
        "9",
        "18",
        "% 3 == 0 -> r++, c-- (3, -1, exit)"
      ]
    ]
  },
  {
    "id": 34,
    "level": "Intermediate",
    "topic": "nested",
    "topicLabel": "nested for · continue",
    "focus": "Infosys Lex style — inner loop condition with j / 2 & continue",
    "prompt": "What will be the output of the code given below?",
    "code": "public class Tester {\n    public static void main(String[] args) {\n        int sum = 0;\n        for (int i = 1; i <= 7; i += 2) {\n            for (int j = 10; j > i; j -= 3) {\n                if (i >= j / 2) {\n                    continue;\n                } else {\n                    sum += i + j;\n                }\n            }\n        }\n        System.out.println(\"Sum = \" + sum);\n    }\n}",
    "options": [
      "Sum = 24",
      "Sum = 47",
      "Sum = 37",
      "Sum = 19"
    ],
    "correctIndex": 2,
    "explanation": "For i = 1: j = 10, 7, 4 all satisfy 1 < j / 2 (5, 3, 2), adding (1+10) + (1+7) + (1+4) = 24. For i = 3: j = 10 satisfies 3 < 5 -> adds 3+10 = 13 (sum = 37), while j = 7 (3 >= 3) and j = 4 (3 >= 2) execute continue. For i = 5 and i = 7, i >= j / 2 is always true.",
    "traceHeaders": [
      "i",
      "j",
      "j / 2",
      "i >= j / 2",
      "sum (after)"
    ],
    "traceRows": [
      [
        "1",
        "10, 7, 4",
        "5, 3, 2",
        "false (all 3)",
        "11 + 8 + 5 = 24"
      ],
      [
        "3",
        "10",
        "5",
        "false (3 < 5)",
        "24 + 13 = 37"
      ],
      [
        "3",
        "7, 4",
        "3, 2",
        "true (continue)",
        "37"
      ],
      [
        "5, 7",
        "10, 7",
        "5, 3",
        "true (continue)",
        "37"
      ]
    ]
  },
  {
    "id": 35,
    "level": "Intermediate",
    "topic": "for",
    "topicLabel": "for + switch fall-through",
    "focus": "Infosys Lex style — switch without break inside for loop",
    "prompt": "What will be the output of the code given below?",
    "code": "public class Tester {\n    public static void main(String[] args) {\n        int score = 0;\n        for (int i = 1; i <= 5; i++) {\n            switch (i % 3) {\n                case 0:\n                    score += 3;\n                case 1:\n                    score += 1;\n                    break;\n                default:\n                    score += 2;\n            }\n        }\n        System.out.println(\"Score = \" + score);\n    }\n}",
    "options": [
      "Score = 9",
      "Score = 8",
      "Score = 12",
      "Score = 10"
    ],
    "correctIndex": 3,
    "explanation": "Notice case 0 has no break, so when i = 3 (3 % 3 == 0), execution runs case 0 (+3) AND falls through into case 1 (+1), adding 4 total. Across i = 1..5: 1 + 2 + (3+1) + 1 + 2 = 10.",
    "traceHeaders": [
      "i",
      "i % 3",
      "Cases executed",
      "score (after)"
    ],
    "traceRows": [
      [
        "1",
        "1",
        "case 1 (+1, break)",
        "1"
      ],
      [
        "2",
        "2",
        "default (+2)",
        "3"
      ],
      [
        "3",
        "0",
        "case 0 (+3) -> falls to case 1 (+1, break)",
        "7"
      ],
      [
        "4",
        "1",
        "case 1 (+1, break)",
        "8"
      ],
      [
        "5",
        "2",
        "default (+2)",
        "10"
      ]
    ]
  },
  {
    "id": 36,
    "level": "Intermediate",
    "topic": "arrays",
    "topicLabel": "1D array · for-each",
    "focus": "Infosys Lex style — for-each reading ahead into mutated array",
    "prompt": "What will be the output of the code given below?",
    "code": "public class Tester {\n    public static void main(String[] args) {\n        int[] nums = {10, 15, 20, 25};\n        int idx = 0;\n        for (int val : nums) {\n            if (val % 4 == 0) {\n                nums[idx] = val / 2;\n            } else {\n                nums[idx] = val + 3;\n            }\n            idx++;\n            if (idx < nums.length && nums[idx] > 18) {\n                nums[idx] -= 5;\n            }\n        }\n        System.out.println(nums[0] + \" \" + nums[1] + \" \" + nums[2] + \" \" + nums[3]);\n    }\n}",
    "options": [
      "13 18 10 28",
      "13 18 23 10",
      "13 18 15 20",
      "13 18 18 10"
    ],
    "correctIndex": 3,
    "explanation": "for-each reads elements live from nums as idx advances: after idx=1 updates nums[1]=18, the look-ahead subtracts 5 from nums[2] (20 -> 15). Thus the next for-each iteration reads val = 15 (not 20!), updates nums[2] = 18, and subtracts 5 from nums[3] (25 -> 20), which then becomes 20 / 2 = 10.",
    "traceHeaders": [
      "idx",
      "val (read)",
      "nums[idx] updated",
      "Look-ahead on nums[idx+1]",
      "nums snapshot"
    ],
    "traceRows": [
      [
        "0",
        "10",
        "10 + 3 = 13",
        "nums[1]=15 <= 18 (no change)",
        "[13, 15, 20, 25]"
      ],
      [
        "1",
        "15",
        "15 + 3 = 18",
        "nums[2]=20 > 18 -> 15",
        "[13, 18, 15, 25]"
      ],
      [
        "2",
        "15",
        "15 + 3 = 18",
        "nums[3]=25 > 18 -> 20",
        "[13, 18, 18, 20]"
      ],
      [
        "3",
        "20",
        "20 / 2 = 10",
        "idx=4 (out of bounds)",
        "[13, 18, 18, 10]"
      ]
    ]
  },
  {
    "id": 37,
    "level": "Advanced",
    "topic": "arrays",
    "topicLabel": "1D array · for-each + switch",
    "focus": "Infosys Lex style — switch fall-through mutating next array element",
    "prompt": "What will be the output of the code given below?",
    "code": "public class Tester {\n    public static void main(String s[]) {\n        int[] marks = {40, 55, 62, 71, 84};\n        int count = 0;\n        for (int m : marks) {\n            switch (m % 2) {\n                default:\n                    marks[count] = m + 1;\n                case 0:\n                    marks[count] = m + 2;\n                    count++;\n                case 1:\n                    marks[count] = m + 3;\n                    break;\n            }\n        }\n        for (int i = 0; i < marks.length; i++) {\n            System.out.print(marks[i] + \" \");\n        }\n    }\n}",
    "options": [
      "42 58 64 74 86",
      "ArrayIndexOutOfBoundsException",
      "42 46 64 68 86",
      "42 64 86 87 84"
    ],
    "correctIndex": 3,
    "explanation": "Because case 0 lacks a break, every even m overwrites marks[count], increments count, and falls through into case 1 to overwrite the NEXT slot marks[count] = m + 3 (which becomes odd!). The very next for-each step reads that newly overwritten odd value instead of the original element, so count only advances on even steps and ends at 3.",
    "traceHeaders": [
      "Step",
      "m (read)",
      "m % 2",
      "Writes & count",
      "marks snapshot"
    ],
    "traceRows": [
      [
        "0",
        "40",
        "0 (case 0->1)",
        "marks[0]=42, count->1, marks[1]=43",
        "[42, 43, 62, 71, 84]"
      ],
      [
        "1",
        "43",
        "1 (case 1)",
        "marks[1]=46 (count stays 1)",
        "[42, 46, 62, 71, 84]"
      ],
      [
        "2",
        "62",
        "0 (case 0->1)",
        "marks[1]=64, count->2, marks[2]=65",
        "[42, 64, 65, 71, 84]"
      ],
      [
        "3",
        "65",
        "1 (case 1)",
        "marks[2]=68 (count stays 2)",
        "[42, 64, 68, 71, 84]"
      ],
      [
        "4",
        "84",
        "0 (case 0->1)",
        "marks[2]=86, count->3, marks[3]=87",
        "[42, 64, 86, 87, 84]"
      ]
    ]
  },
  {
    "id": 38,
    "level": "Advanced",
    "topic": "2d-arrays",
    "topicLabel": "2D array · switch + label",
    "focus": "Infosys Lex style — 2D for-each with switch fall-through & continue outer",
    "prompt": "What will be the output of the code given below?",
    "code": "public class Tester {\n    public static void main(String[] args) {\n        int[][] data = {\n            {2, 3, 4},\n            {4, 6, 7},\n            {7, 8, 9}\n        };\n        int total = 0;\n        outer:\n        for (int[] row : data) {\n            for (int val : row) {\n                switch (val % 3) {\n                    case 0:\n                        total += val;\n                        continue outer;\n                    case 1:\n                        total -= 2;\n                    case 2:\n                        total += 1;\n                        break;\n                }\n            }\n        }\n        System.out.println(\"Total = \" + total);\n    }\n}",
    "options": [
      "Total = 16",
      "Total = 24",
      "Total = 21",
      "Total = 18"
    ],
    "correctIndex": 3,
    "explanation": "case 1 falls through into case 2 (-2 + 1 = -1), case 2 adds +1, and case 0 adds val then executes continue outer; (abandoning the rest of that row). Row 0: 2 (+1) -> 3 (+3, next row). Row 1: 4 (-2+1) -> 6 (+6, next row). Row 2: 7 (-2+1) -> 8 (+1) -> 9 (+9). Total = 18.",
    "traceHeaders": [
      "Row",
      "val",
      "val % 3",
      "Action",
      "total (after)"
    ],
    "traceRows": [
      [
        "0",
        "2",
        "2",
        "case 2 (+1)",
        "1"
      ],
      [
        "0",
        "3",
        "0",
        "case 0 (+3, continue outer -> skips 4)",
        "4"
      ],
      [
        "1",
        "4",
        "1",
        "case 1 (-2) -> case 2 (+1)",
        "3"
      ],
      [
        "1",
        "6",
        "0",
        "case 0 (+6, continue outer -> skips 7)",
        "9"
      ],
      [
        "2",
        "7",
        "1",
        "case 1 (-2) -> case 2 (+1)",
        "8"
      ],
      [
        "2",
        "8",
        "2",
        "case 2 (+1)",
        "9"
      ],
      [
        "2",
        "9",
        "0",
        "case 0 (+9, continue outer)",
        "18"
      ]
    ]
  },
  {
    "id": 39,
    "level": "Advanced",
    "topic": "arrays",
    "topicLabel": "1D array · while + switch",
    "focus": "Infosys Lex style — missing line inside switch-while reducer",
    "prompt": "Which missing line should replace // ____ MISSING LINE ____ so the code prints 17?",
    "code": "public class Tester {\n    public static void main(String[] args) {\n        int[] arr = {3, 4, 5, 6};\n        int res = 0;\n        for (int x : arr) {\n            while (x > 1) {\n                switch (x % 2) {\n                    case 0:\n                        res += 2;\n                        x /= 2;\n                        break;\n                    case 1:\n                        res += 1;\n                        // ____ MISSING LINE ____\n                        break;\n                }\n            }\n        }\n        System.out.println(res);\n    }\n}",
    "options": [
      "x--;",
      "x /= 2;",
      "x -= 2;",
      "continue;"
    ],
    "correctIndex": 0,
    "explanation": "With x--; in case 1: x=3 -> (3->2->1) adds 1+2=3; x=4 -> (4->2->1) adds 2+2=4; x=5 -> (5->4->2->1) adds 1+2+2=5; x=6 -> (6->3->2->1) adds 2+1+2=5. Total = 3 + 4 + 5 + 5 = 17. (Using x /= 2; or x -= 2; would give 11, and continue; causes an infinite loop on x = 3.)",
    "traceHeaders": [
      "arr element",
      "x trajectory (with x--;)",
      "Points added",
      "Cumulative res"
    ],
    "traceRows": [
      [
        "3",
        "3 (odd:+1) -> 2 (even:+2) -> 1",
        "1 + 2 = 3",
        "3"
      ],
      [
        "4",
        "4 (even:+2) -> 2 (even:+2) -> 1",
        "2 + 2 = 4",
        "7"
      ],
      [
        "5",
        "5 (odd:+1) -> 4 (+2) -> 2 (+2) -> 1",
        "1 + 2 + 2 = 5",
        "12"
      ],
      [
        "6",
        "6 (+2) -> 3 (+1) -> 2 (+2) -> 1",
        "2 + 1 + 2 = 5",
        "17"
      ]
    ]
  },
  {
    "id": 40,
    "level": "Intermediate",
    "topic": "while",
    "topicLabel": "while + switch · continue",
    "focus": "continue inside switch jumps to while loop header",
    "prompt": "What will be the output of the code given below?",
    "code": "public class Tester {\n    public static void main(String[] args) {\n        int i = 0, sum = 0;\n        while (i < 6) {\n            i++;\n            switch (i) {\n                case 2:\n                case 4:\n                    continue;\n                case 5:\n                    sum += 10;\n                    break;\n                default:\n                    sum += i;\n            }\n            sum++;\n        }\n        System.out.println(sum);\n    }\n}",
    "options": [
      "19",
      "30",
      "26",
      "24"
    ],
    "correctIndex": 3,
    "explanation": "Inside a switch enclosed by a loop, break exits only the switch (so sum++ still runs), whereas continue jumps directly to the next iteration of while (skipping sum++). Values added: i=1 (1+1=2), i=2 (skipped), i=3 (3+1=4), i=4 (skipped), i=5 (10+1=11), i=6 (6+1=7). Total = 2 + 4 + 11 + 7 = 24.",
    "traceHeaders": [
      "i (after i++)",
      "switch branch",
      "sum++ runs?",
      "sum (after)"
    ],
    "traceRows": [
      [
        "1",
        "default (+1, break)",
        "yes (+1)",
        "2"
      ],
      [
        "2",
        "case 2 -> continue",
        "no (skipped)",
        "2"
      ],
      [
        "3",
        "default (+3, break)",
        "yes (+1)",
        "6"
      ],
      [
        "4",
        "case 4 -> continue",
        "no (skipped)",
        "6"
      ],
      [
        "5",
        "case 5 (+10, break)",
        "yes (+1)",
        "17"
      ],
      [
        "6",
        "default (+6, break)",
        "yes (+1)",
        "24"
      ]
    ]
  },
  {
    "id": 41,
    "level": "Intermediate",
    "topic": "do-while",
    "topicLabel": "do-while + switch",
    "focus": "switch fall-through & break scope inside do-while",
    "prompt": "What will be the output of the code given below?",
    "code": "public class Tester {\n    public static void main(String[] args) {\n        int x = 1, res = 0;\n        do {\n            switch (x) {\n                case 1:\n                    res += 2;\n                    break;\n                case 2:\n                    res += 4;\n                case 3:\n                    res += 1;\n                    break;\n            }\n            x++;\n        } while (x <= 3);\n        System.out.println(res + \" \" + x);\n    }\n}",
    "options": [
      "2 2",
      "7 4",
      "8 4",
      "7 3"
    ],
    "correctIndex": 2,
    "explanation": "break exits only the switch, never the enclosing do-while loop. x=1: case 1 adds 2 (res=2), x becomes 2. x=2: case 2 adds 4 AND falls through to case 3 adding 1 (res=7), x becomes 3. x=3: case 3 adds 1 (res=8), x becomes 4 and exits.",
    "traceHeaders": [
      "x (start)",
      "switch case",
      "res (after)",
      "x (after x++)"
    ],
    "traceRows": [
      [
        "1",
        "case 1 (+2, break)",
        "2",
        "2 (<= 3)"
      ],
      [
        "2",
        "case 2 (+4) -> falls to case 3 (+1)",
        "7",
        "3 (<= 3)"
      ],
      [
        "3",
        "case 3 (+1, break)",
        "8",
        "4 (> 3, exit)"
      ]
    ]
  },
  {
    "id": 42,
    "level": "Intermediate",
    "topic": "arrays",
    "topicLabel": "1D array · freq + while",
    "focus": "Frequency array build followed by nested while drain",
    "prompt": "What will be the output of the code given below?",
    "code": "public class Tester {\n    public static void main(String[] args) {\n        int[] data = {2, 1, 2, 3, 1, 2};\n        int[] freq = new int[4];\n        for (int v : data) {\n            freq[v]++;\n        }\n        int ans = 0;\n        for (int k = 1; k < freq.length; k++) {\n            while (freq[k] > 1) {\n                ans += k;\n                freq[k]--;\n            }\n        }\n        System.out.println(ans);\n    }\n}",
    "options": [
      "3",
      "5",
      "8",
      "11"
    ],
    "correctIndex": 1,
    "explanation": "freq becomes [0, 2, 3, 1] (1 appears 2x, 2 appears 3x, 3 appears 1x). The second loop adds k while freq[k] > 1: for k=1 it adds 1 once (2->1); for k=2 it adds 2 twice (3->2->1 -> +4); for k=3 the while condition (1 > 1) is false. Total = 1 + 4 = 5.",
    "traceHeaders": [
      "k",
      "Initial freq[k]",
      "while (freq[k] > 1) steps",
      "ans (after)"
    ],
    "traceRows": [
      [
        "1",
        "2",
        "1 iteration: ans += 1 (freq[1]->1)",
        "1"
      ],
      [
        "2",
        "3",
        "2 iterations: ans += 2 + 2 (freq[2]->1)",
        "5"
      ],
      [
        "3",
        "1",
        "0 iterations (1 > 1 false)",
        "5"
      ]
    ]
  },
  {
    "id": 43,
    "level": "Intermediate",
    "topic": "2d-arrays",
    "topicLabel": "2D jagged array · nested for",
    "focus": "Jagged 2D array traversal with parity & threshold filter",
    "prompt": "What will be the output of the code given below?",
    "code": "public class Tester {\n    public static void main(String[] args) {\n        int[][] jagged = {\n            {5, 2, 8},\n            {4, 9},\n            {1, 6, 3, 7}\n        };\n        int total = 0;\n        for (int r = 0; r < jagged.length; r++) {\n            for (int c = 0; c < jagged[r].length; c++) {\n                if ((r + c) % 2 == 1 && jagged[r][c] > 4) {\n                    continue;\n                }\n                total += jagged[r][c];\n            }\n        }\n        System.out.println(total);\n    }\n}",
    "options": [
      "26",
      "45",
      "39",
      "32"
    ],
    "correctIndex": 3,
    "explanation": "Cells skipped when (r + c) is odd AND value > 4: (0,1)=2 (not >4, kept), (1,0)=4 (not >4, kept), (2,1)=6 (odd & >4 -> skipped!), (2,3)=7 (odd & >4 -> skipped!). Sum of all elements is 45; subtracting skipped 6 + 7 = 13 yields 32.",
    "traceHeaders": [
      "r",
      "Row values",
      "Skipped ((r+c) odd && >4)",
      "Row contribution",
      "total"
    ],
    "traceRows": [
      [
        "0",
        "{5, 2, 8}",
        "none ((0,1)=2 <= 4)",
        "5 + 2 + 8 = 15",
        "15"
      ],
      [
        "1",
        "{4, 9}",
        "none ((1,0)=4 <= 4)",
        "4 + 9 = 13",
        "28"
      ],
      [
        "2",
        "{1, 6, 3, 7}",
        "(2,1)=6 and (2,3)=7",
        "1 + 3 = 4",
        "32"
      ]
    ]
  },
  {
    "id": 44,
    "level": "Intermediate",
    "topic": "2d-arrays",
    "topicLabel": "2D array · missing line",
    "focus": "Find the missing line — secondary (anti-)diagonal sum",
    "prompt": "Which missing line should replace // ____ MISSING LINE ____ so the code prints 150 (the secondary diagonal sum 30 + 50 + 70)?",
    "code": "public class Tester {\n    public static void main(String[] args) {\n        int[][] mat = {\n            {10, 20, 30},\n            {40, 50, 60},\n            {70, 80, 90}\n        };\n        int diagSum = 0;\n        for (int i = 0; i < mat.length; i++) {\n            // ____ MISSING LINE ____\n        }\n        System.out.println(diagSum);\n    }\n}",
    "options": [
      "diagSum += mat[i][i];",
      "diagSum += mat[i][mat.length - 1 - i];",
      "diagSum += mat[i][mat.length - i];",
      "diagSum += mat[mat.length - 1 - i][mat.length - 1 - i];"
    ],
    "correctIndex": 1,
    "explanation": "The secondary diagonal pairs row i with column (n - 1 - i): (0,2)=30, (1,1)=50, (2,0)=70, summing to 150. Using mat.length - i would throw ArrayIndexOutOfBoundsException when i = 0.",
    "traceHeaders": [
      "i",
      "Column = mat.length - 1 - i",
      "mat[i][col]",
      "diagSum (after)"
    ],
    "traceRows": [
      [
        "0",
        "3 - 1 - 0 = 2",
        "30",
        "30"
      ],
      [
        "1",
        "3 - 1 - 1 = 1",
        "50",
        "80"
      ],
      [
        "2",
        "3 - 1 - 2 = 0",
        "70",
        "150"
      ]
    ]
  },
  {
    "id": 45,
    "level": "Advanced",
    "topic": "for",
    "topicLabel": "for + switch · labeled break",
    "focus": "Labeled break inside switch exiting enclosing for loop",
    "prompt": "What will be the output of the code given below?",
    "code": "public class Tester {\n    public static void main(String[] args) {\n        int total = 0;\n        loop:\n        for (int i = 1; i <= 5; i++) {\n            switch (i % 3) {\n                case 1:\n                    total += i;\n                    break;\n                case 2:\n                    total += i * 2;\n                    break;\n                case 0:\n                    total += 10;\n                    break loop;\n            }\n        }\n        System.out.println(total);\n    }\n}",
    "options": [
      "25",
      "15",
      "39",
      "19"
    ],
    "correctIndex": 1,
    "explanation": "i=1 (1%3=1): total = 1. i=2 (2%3=2): total = 1 + 4 = 5. i=3 (3%3=0): total = 5 + 10 = 15, then break loop; exits the for loop immediately before i=4 and i=5 ever run!",
    "traceHeaders": [
      "i",
      "i % 3",
      "Branch",
      "total (after)"
    ],
    "traceRows": [
      [
        "1",
        "1",
        "case 1 (+1, break switch)",
        "1"
      ],
      [
        "2",
        "2",
        "case 2 (+2*2=4, break switch)",
        "5"
      ],
      [
        "3",
        "0",
        "case 0 (+10, break loop -> exits for)",
        "15"
      ]
    ]
  },
  {
    "id": 46,
    "level": "Advanced",
    "topic": "arrays",
    "topicLabel": "1D array · for",
    "focus": "Symmetric index folding past array midpoint (double mutation)",
    "prompt": "What will be the output of the code given below?",
    "code": "public class Tester {\n    public static void main(String[] args) {\n        int[] arr = {1, 2, 3, 4, 5};\n        for (int i = 0; i < arr.length; i++) {\n            int j = arr.length - 1 - i;\n            arr[i] = arr[i] + arr[j];\n        }\n        System.out.println(arr[0] + \" \" + arr[2] + \" \" + arr[4]);\n    }\n}",
    "options": [
      "6 6 6",
      "6 6 11",
      "6 3 11",
      "11 6 11"
    ],
    "correctIndex": 1,
    "explanation": "Because the loop runs all the way to arr.length (not arr.length / 2), the first half overwrites arr[0], arr[1], arr[2] BEFORE the second half reads them! At i=0: arr[0]=1+5=6; i=1: arr[1]=2+4=6; i=2: arr[2]=3+3=6; i=3: arr[3]=4+arr[1](6)=10; i=4: arr[4]=5+arr[0](6)=11.",
    "traceHeaders": [
      "i",
      "j = 4 - i",
      "arr[i] + arr[j]",
      "arr snapshot"
    ],
    "traceRows": [
      [
        "0",
        "4",
        "1 + 5 = 6",
        "[6, 2, 3, 4, 5]"
      ],
      [
        "1",
        "3",
        "2 + 4 = 6",
        "[6, 6, 3, 4, 5]"
      ],
      [
        "2",
        "2",
        "3 + 3 = 6",
        "[6, 6, 6, 4, 5]"
      ],
      [
        "3",
        "1",
        "4 + 6 (mutated!) = 10",
        "[6, 6, 6, 10, 5]"
      ],
      [
        "4",
        "0",
        "5 + 6 (mutated!) = 11",
        "[6, 6, 6, 10, 11]"
      ]
    ]
  },
  {
    "id": 47,
    "level": "Advanced",
    "topic": "2d-arrays",
    "topicLabel": "2D array · nested for",
    "focus": "In-place 2D grid propagation depending on top & left neighbors",
    "prompt": "What will be the output of the code given below?",
    "code": "public class Tester {\n    public static void main(String[] args) {\n        int[][] g = {\n            {1, 2, 3},\n            {4, 1, 2},\n            {2, 3, 1}\n        };\n        for (int r = 1; r < g.length; r++) {\n            for (int c = 1; c < g[r].length; c++) {\n                g[r][c] += Math.min(g[r - 1][c], g[r][c - 1]);\n            }\n        }\n        System.out.println(g[1][2] + \" \" + g[2][1] + \" \" + g[2][2]);\n    }\n}",
    "options": [
      "5 4 5",
      "5 5 6",
      "4 5 6",
      "5 5 5"
    ],
    "correctIndex": 1,
    "explanation": "Each cell adds the minimum of its top neighbor and already-updated left neighbor: g[1][1] = 1 + min(2, 4) = 3; g[1][2] = 2 + min(3, 3) = 5; g[2][1] = 3 + min(3, 2) = 5; g[2][2] = 1 + min(5, 5) = 6.",
    "traceHeaders": [
      "(r, c)",
      "g[r][c] old",
      "top g[r-1][c], left g[r][c-1]",
      "g[r][c] new"
    ],
    "traceRows": [
      [
        "(1, 1)",
        "1",
        "min(2, 4) = 2",
        "1 + 2 = 3"
      ],
      [
        "(1, 2)",
        "2",
        "min(3, 3) = 3",
        "2 + 3 = 5"
      ],
      [
        "(2, 1)",
        "3",
        "min(3, 2) = 2",
        "3 + 2 = 5"
      ],
      [
        "(2, 2)",
        "1",
        "min(5, 5) = 5",
        "1 + 5 = 6"
      ]
    ]
  },
  {
    "id": 48,
    "level": "Advanced",
    "topic": "2d-arrays",
    "topicLabel": "2D array · for-each + while",
    "focus": "2D for-each with inner while reduction & conditional break",
    "prompt": "What will be the output of the code given below?",
    "code": "public class Tester {\n    public static void main(String[] args) {\n        int[][] m = {\n            {12, 7, 9},\n            {5, 14, 3},\n            {8, 6, 11}\n        };\n        int score = 0;\n        for (int[] row : m) {\n            for (int val : row) {\n                while (val > 5) {\n                    if (val % 2 == 0) {\n                        val /= 2;\n                        score++;\n                    } else {\n                        val -= 3;\n                        score += 2;\n                        break;\n                    }\n                }\n            }\n        }\n        System.out.println(score);\n    }\n}",
    "options": [
      "13",
      "11",
      "15",
      "17"
    ],
    "correctIndex": 0,
    "explanation": "Even values halve (+1) while >5, whereas odd values >5 add +2 once and immediately break the while loop: 12->6->3 (+2); 7 (+2, break); 9 (+2, break); 5 (skipped); 14->7 (+1, +2 break = +3); 3 (skipped); 8->4 (+1); 6->3 (+1); 11 (+2, break). Total = 2+2+2+0+3+0+1+1+2 = 13.",
    "traceHeaders": [
      "Row",
      "Element traces (> 5)",
      "Score added",
      "Cumulative score"
    ],
    "traceRows": [
      [
        "0",
        "12->6->3 (+2); 7 (break:+2); 9 (break:+2)",
        "6",
        "6"
      ],
      [
        "1",
        "5 (0); 14->7 (+1, break:+2); 3 (0)",
        "3",
        "9"
      ],
      [
        "2",
        "8->4 (+1); 6->3 (+1); 11 (break:+2)",
        "4",
        "13"
      ]
    ]
  },
  {
    "id": 49,
    "level": "Advanced",
    "topic": "arrays",
    "topicLabel": "1D array · while",
    "focus": "Short-circuit OR with post-increment side effect in loop condition",
    "prompt": "What will be the output of the code given below?",
    "code": "public class Tester {\n    public static void main(String[] args) {\n        int[] a = {4, 7, 3, 9, 2, 7};\n        int i = 0, sum = 0;\n        while (i < a.length - 1 && (a[i] % 2 == 0 || a[i++] > 5)) {\n            sum += a[i];\n            i++;\n        }\n        System.out.println(sum + \" \" + i);\n    }\n}",
    "options": [
      "12 3",
      "9 5",
      "20 5",
      "16 5"
    ],
    "correctIndex": 1,
    "explanation": "When a[i] is even, || short-circuits and a[i++] > 5 is NOT evaluated. When a[i] is odd, a[i++] > 5 runs and increments i BEFORE the loop body reads a[i]! i=0 (4 even): sum=4, i=1. i=1 (7 odd, 7>5 true -> i becomes 2!): body adds a[2]=3 (sum=7), i=3. i=3 (9 odd, 9>5 true -> i becomes 4!): body adds a[4]=2 (sum=9), i=5. Loop exits at i < 5 false.",
    "traceHeaders": [
      "i (check start)",
      "a[i] % 2 == 0",
      "RHS a[i++] > 5",
      "Body reads a[i]",
      "sum & next i"
    ],
    "traceRows": [
      [
        "0",
        "4 even (true)",
        "skipped (short-circuit)",
        "a[0] = 4",
        "sum=4, i=1"
      ],
      [
        "1",
        "7 odd (false)",
        "7 > 5 true (i -> 2!)",
        "a[2] = 3",
        "sum=7, i=3"
      ],
      [
        "3",
        "9 odd (false)",
        "9 > 5 true (i -> 4!)",
        "a[4] = 2",
        "sum=9, i=5 (exit)"
      ]
    ]
  },
  {
    "id": 50,
    "level": "Advanced",
    "topic": "2d-arrays",
    "topicLabel": "2D array · missing line",
    "focus": "Find the missing line — symmetric matrix check with labeled break",
    "prompt": "Which missing line should replace // ____ MISSING LINE ____ so the code checks whether m is symmetric and prints false?",
    "code": "public class Tester {\n    public static void main(String[] args) {\n        int[][] m = {\n            {1, 4, 7},\n            {4, 2, 9},\n            {7, 8, 3}\n        };\n        boolean symmetric = true;\n        outer:\n        for (int i = 0; i < m.length; i++) {\n            for (int j = i + 1; j < m.length; j++) {\n                // ____ MISSING LINE ____\n            }\n        }\n        System.out.println(symmetric);\n    }\n}",
    "options": [
      "if (m[i][j] != m[j][i]) { symmetric = false; break outer; }",
      "if (m[i][j] == m[j][i]) { symmetric = false; break outer; }",
      "if (m[i][j] != m[j][i]) { symmetric = true; break; }",
      "if (m[i][j] != m[i][i]) { symmetric = false; break outer; }"
    ],
    "correctIndex": 0,
    "explanation": "A square matrix is symmetric only if m[i][j] == m[j][i] for every upper-triangular pair (j > i). Upon finding any mismatch m[i][j] != m[j][i] (here m[1][2] = 9 != m[2][1] = 8), we set symmetric = false and break outer; immediately.",
    "traceHeaders": [
      "(i, j)",
      "m[i][j] vs m[j][i]",
      "Mismatch?",
      "symmetric / Action"
    ],
    "traceRows": [
      [
        "(0, 1)",
        "m[0][1]=4 vs m[1][0]=4",
        "no",
        "true"
      ],
      [
        "(0, 2)",
        "m[0][2]=7 vs m[2][0]=7",
        "no",
        "true"
      ],
      [
        "(1, 2)",
        "m[1][2]=9 vs m[2][1]=8",
        "yes!",
        "false -> break outer"
      ]
    ]
  },
  {
    "id": 51,
    "level": "Intermediate",
    "topic": "methods",
    "topicLabel": "static method · pass-by-value",
    "focus": "Primitive pass-by-value vs discarded return value",
    "prompt": "What will be the output of the code given below?",
    "code": "public class Tester {\n    static int modify(int x) {\n        x = x * 2 + 3;\n        return x;\n    }\n    public static void main(String[] args) {\n        int a = 4;\n        modify(a);\n        int b = modify(a);\n        System.out.println(a + \" \" + b);\n    }\n}",
    "options": [
      "11 11",
      "4 25",
      "11 25",
      "4 11"
    ],
    "correctIndex": 3,
    "explanation": "Java passes primitive arguments by value: modifying parameter x inside modify(a) does not change variable a in main (a stays 4). The first call modify(a); ignores the returned 11, and the second call assigns b = modify(4) = 11.",
    "traceHeaders": [
      "Statement",
      "a in main",
      "x in modify",
      "Returned",
      "b in main"
    ],
    "traceRows": [
      [
        "int a = 4;",
        "4",
        "—",
        "—",
        "—"
      ],
      [
        "modify(a);",
        "4",
        "4 -> 11",
        "11 (discarded)",
        "—"
      ],
      [
        "int b = modify(a);",
        "4",
        "4 -> 11",
        "11",
        "11"
      ]
    ]
  },
  {
    "id": 52,
    "level": "Intermediate",
    "topic": "methods",
    "topicLabel": "static method · early return",
    "focus": "Early return inside loop & unmatched fallback return",
    "prompt": "What will be the output of the code given below?",
    "code": "public class Tester {\n    static int findFirst(int[] arr, int target) {\n        for (int i = 0; i < arr.length; i++) {\n            if (arr[i] % target == 0) {\n                return i * 10 + arr[i];\n            }\n        }\n        return -1;\n    }\n    public static void main(String[] args) {\n        int[] nums = {5, 11, 14, 21, 28};\n        System.out.println(findFirst(nums, 7) + \" \" + findFirst(nums, 9));\n    }\n}",
    "options": [
      "24 -1",
      "34 -1",
      "68 -1",
      "34 0"
    ],
    "correctIndex": 1,
    "explanation": "findFirst(nums, 7) exits the method immediately via return when i = 2 (14 % 7 == 0), returning 2 * 10 + 14 = 34 without checking 21 or 28. findFirst(nums, 9) finishes the loop with no match and hits return -1;.",
    "traceHeaders": [
      "Call",
      "Iterations checked",
      "Condition match",
      "Return value"
    ],
    "traceRows": [
      [
        "findFirst(nums, 7)",
        "i=0 (5), i=1 (11), i=2 (14)",
        "14 % 7 == 0 at i=2",
        "2 * 10 + 14 = 34"
      ],
      [
        "findFirst(nums, 9)",
        "i=0..4 (5, 11, 14, 21, 28)",
        "none",
        "-1"
      ]
    ]
  },
  {
    "id": 53,
    "level": "Intermediate",
    "topic": "methods",
    "topicLabel": "static boolean method",
    "focus": "Boolean return helper invoked inside for loop condition",
    "prompt": "What will be the output of the code given below?",
    "code": "public class Tester {\n    static boolean isValid(int n) {\n        return (n % 2 == 0 && n % 3 != 0) || n > 10;\n    }\n    public static void main(String[] args) {\n        int sum = 0;\n        for (int i = 2; i <= 12; i += 2) {\n            if (isValid(i)) {\n                sum += i;\n            }\n        }\n        System.out.println(sum);\n    }\n}",
    "options": [
      "24",
      "30",
      "42",
      "36"
    ],
    "correctIndex": 3,
    "explanation": "For i = 2, 4, 8, 10, (n % 2 == 0 && n % 3 != 0) is true. For i = 6, both clauses are false (6 % 3 == 0 and 6 <= 10). For i = 12, the right-hand clause (12 > 10) makes isValid(12) true! Sum = 2 + 4 + 8 + 10 + 12 = 36.",
    "traceHeaders": [
      "i",
      "n % 2 == 0 && n % 3 != 0",
      "n > 10",
      "isValid(i)",
      "sum (after)"
    ],
    "traceRows": [
      [
        "2",
        "true",
        "false",
        "true",
        "2"
      ],
      [
        "4",
        "true",
        "false",
        "true",
        "6"
      ],
      [
        "6",
        "false (6 % 3 == 0)",
        "false",
        "false",
        "6"
      ],
      [
        "8",
        "true",
        "false",
        "true",
        "14"
      ],
      [
        "10",
        "true",
        "false",
        "true",
        "24"
      ],
      [
        "12",
        "false (12 % 3 == 0)",
        "true (12 > 10)",
        "true",
        "36"
      ]
    ]
  },
  {
    "id": 54,
    "level": "Intermediate",
    "topic": "methods",
    "topicLabel": "static int[] return type",
    "focus": "Returning a new int[] array without mutating caller array",
    "prompt": "What will be the output of the code given below?",
    "code": "public class Tester {\n    static int[] transform(int[] src) {\n        int[] out = new int[src.length];\n        for (int i = 0; i < src.length; i++) {\n            out[i] = src[i] + (i * 2);\n        }\n        return out;\n    }\n    public static void main(String[] args) {\n        int[] a = {3, 5, 7};\n        int[] b = transform(a);\n        System.out.println(a[2] + \" \" + b[1] + \" \" + b[2]);\n    }\n}",
    "options": [
      "11 7 11",
      "7 5 7",
      "7 7 11",
      "11 5 11"
    ],
    "correctIndex": 2,
    "explanation": "transform allocates and populates a separate array out = [3+0, 5+2, 7+4] = [3, 7, 11] and returns its reference to b. The original array a remains unchanged ([3, 5, 7]), so a[2]=7, b[1]=7, b[2]=11.",
    "traceHeaders": [
      "i",
      "src[i]",
      "out[i] = src[i] + i*2",
      "a vs b"
    ],
    "traceRows": [
      [
        "0",
        "3",
        "3 + 0 = 3",
        "a[0]=3, b[0]=3"
      ],
      [
        "1",
        "5",
        "5 + 2 = 7",
        "a[1]=5, b[1]=7"
      ],
      [
        "2",
        "7",
        "7 + 4 = 11",
        "a[2]=7, b[2]=11"
      ]
    ]
  },
  {
    "id": 55,
    "level": "Intermediate",
    "topic": "methods",
    "topicLabel": "static method · missing line",
    "focus": "Find the missing line — matching return type",
    "prompt": "Which missing method header should replace // ____ MISSING LINE ____ so the code compiles cleanly and prints 4.5?",
    "code": "public class Tester {\n    // ____ MISSING LINE ____\n        int sum = 0;\n        for (int x : arr) {\n            if (x > 0) sum += x;\n        }\n        return sum / 2.0;\n    }\n    public static void main(String[] args) {\n        int[] vals = {3, -2, 4, 2};\n        System.out.println(halfPositiveSum(vals));\n    }\n}",
    "options": [
      "static int halfPositiveSum(int[] arr) {",
      "static boolean halfPositiveSum(int[] arr) {",
      "static double halfPositiveSum(int[] arr) {",
      "static void halfPositiveSum(int[] arr) {"
    ],
    "correctIndex": 2,
    "explanation": "Because sum / 2.0 evaluates to a double (9 / 2.0 = 4.5), the method return type must be double. Using int causes a lossy conversion compile error, boolean mismatches the double expression, and void cannot return a value.",
    "traceHeaders": [
      "Header candidate",
      "Matches return sum / 2.0?",
      "Outcome"
    ],
    "traceRows": [
      [
        "static int ...",
        "no (double -> int lossy)",
        "Compile error"
      ],
      [
        "static double ...",
        "yes (double)",
        "Prints 4.5"
      ],
      [
        "static boolean ...",
        "no (double -> boolean incompatible)",
        "Compile error"
      ],
      [
        "static void ...",
        "no (void cannot return value)",
        "Compile error"
      ]
    ]
  },
  {
    "id": 56,
    "level": "Advanced",
    "topic": "methods",
    "topicLabel": "static void · array references",
    "focus": "Mutating caller array vs reassigning local reference parameters",
    "prompt": "What will be the output of the code given below?",
    "code": "public class Tester {\n    static void process(int[] x, int[] y) {\n        x[1] += 10;\n        x = y;\n        x[0] += 5;\n        y = new int[]{100, 200};\n    }\n    public static void main(String[] args) {\n        int[] a = {1, 2};\n        int[] b = {3, 4};\n        process(a, b);\n        System.out.println(a[0] + \" \" + a[1] + \" \" + b[0]);\n    }\n}",
    "options": [
      "1 12 3",
      "8 4 100",
      "1 12 8",
      "1 2 100"
    ],
    "correctIndex": 2,
    "explanation": "Java passes object references by value. x[1] += 10 mutates a[1] to 12. Reassigning x = y only repoints local parameter x to b's array (a still points to {1, 12}). Then x[0] += 5 mutates b[0] to 8. Finally y = new int[]{100, 200} only repoints local y (b stays {8, 4}).",
    "traceHeaders": [
      "Line in process",
      "x points to",
      "y points to",
      "a & b in main"
    ],
    "traceRows": [
      [
        "start",
        "a ({1, 2})",
        "b ({3, 4})",
        "a={1, 2}, b={3, 4}"
      ],
      [
        "x[1] += 10;",
        "a ({1, 12})",
        "b ({3, 4})",
        "a={1, 12}, b={3, 4}"
      ],
      [
        "x = y;",
        "b ({3, 4})",
        "b ({3, 4})",
        "a={1, 12}, b={3, 4}"
      ],
      [
        "x[0] += 5;",
        "b ({8, 4})",
        "b ({8, 4})",
        "a={1, 12}, b={8, 4}"
      ],
      [
        "y = new int[]{100, 200};",
        "b ({8, 4})",
        "new {100, 200}",
        "a={1, 12}, b={8, 4}"
      ]
    ]
  },
  {
    "id": 57,
    "level": "Advanced",
    "topic": "methods",
    "topicLabel": "static method · chained calls",
    "focus": "Chained local-variable method calls & pass-by-value",
    "prompt": "What will be the output of the code given below?",
    "code": "public class Tester {\n    static int step(int x, int n) {\n        x += n;\n        return x * 2;\n    }\n    static int combine(int p, int q) {\n        return p + q * 3;\n    }\n    public static void main(String[] args) {\n        int base = 2;\n        int ans = combine(step(base, 3), step(base, 1));\n        System.out.println(ans + \" \" + base);\n    }\n}",
    "options": [
      "48 2",
      "28 5",
      "28 2",
      "22 2"
    ],
    "correctIndex": 2,
    "explanation": "Each call to step receives a copy of local variable base = 2 (so base in main never changes). step(2, 3) returns (2 + 3) * 2 = 10 -> p, and step(2, 1) returns (2 + 1) * 2 = 6 -> q. combine(10, 6) computes 10 + 6 * 3 = 28.",
    "traceHeaders": [
      "Evaluation step",
      "Local parameters",
      "Returned",
      "base in main"
    ],
    "traceRows": [
      [
        "1st arg: step(base, 3)",
        "x=2 -> 5, n=3",
        "5 * 2 = 10 (p)",
        "2"
      ],
      [
        "2nd arg: step(base, 1)",
        "x=2 -> 3, n=1",
        "3 * 2 = 6 (q)",
        "2"
      ],
      [
        "combine(10, 6)",
        "p=10, q=6",
        "10 + 6 * 3 = 28",
        "2"
      ]
    ]
  },
  {
    "id": 58,
    "level": "Advanced",
    "topic": "methods",
    "topicLabel": "static recursive method",
    "focus": "Recursive call stack tracing with even/odd branches",
    "prompt": "What will be the output of the code given below?",
    "code": "public class Tester {\n    static int compute(int n) {\n        if (n <= 1) {\n            return 1;\n        }\n        if (n % 2 == 0) {\n            return n + compute(n / 2);\n        }\n        return 1 + compute(n - 1);\n    }\n    public static void main(String[] args) {\n        System.out.println(compute(6));\n    }\n}",
    "options": [
      "8",
      "10",
      "9",
      "12"
    ],
    "correctIndex": 1,
    "explanation": "Trace downward then unwind: compute(6) = 6 + compute(3); compute(3) = 1 + compute(2); compute(2) = 2 + compute(1); compute(1) = 1. Unwinding: compute(2) = 3, compute(3) = 4, compute(6) = 6 + 4 = 10.",
    "traceHeaders": [
      "Call frame",
      "Branch taken",
      "Expression",
      "Returned value"
    ],
    "traceRows": [
      [
        "compute(6)",
        "6 % 2 == 0",
        "6 + compute(3)",
        "6 + 4 = 10"
      ],
      [
        "compute(3)",
        "odd",
        "1 + compute(2)",
        "1 + 3 = 4"
      ],
      [
        "compute(2)",
        "2 % 2 == 0",
        "2 + compute(1)",
        "2 + 1 = 3"
      ],
      [
        "compute(1)",
        "n <= 1 (base)",
        "return 1",
        "1"
      ]
    ]
  },
  {
    "id": 59,
    "level": "Advanced",
    "topic": "methods",
    "topicLabel": "static method overloading",
    "focus": "Overload resolution by parameter type & distinct return types",
    "prompt": "What will be the output of the code given below?",
    "code": "public class Tester {\n    static int calc(int a, int b) {\n        return a + b * 2;\n    }\n    static double calc(double a, int b) {\n        return a * b + 1.5;\n    }\n    public static void main(String[] args) {\n        int x = calc(3, 4);\n        double y = calc(3.0, 2);\n        System.out.println(x + \" \" + y);\n    }\n}",
    "options": [
      "11 7.5",
      "11 7.0",
      "14 7.5",
      "Compilation error"
    ],
    "correctIndex": 0,
    "explanation": "calc(3, 4) matches calc(int, int), returning int 3 + 4 * 2 = 11. calc(3.0, 2) matches calc(double, int) because 3.0 is a double literal, returning 3.0 * 2 + 1.5 = 7.5.",
    "traceHeaders": [
      "Call",
      "Matched overload",
      "Computation",
      "Assigned value"
    ],
    "traceRows": [
      [
        "calc(3, 4)",
        "static int calc(int, int)",
        "3 + (4 * 2)",
        "x = 11"
      ],
      [
        "calc(3.0, 2)",
        "static double calc(double, int)",
        "(3.0 * 2) + 1.5",
        "y = 7.5"
      ]
    ]
  },
  {
    "id": 60,
    "level": "Advanced",
    "topic": "methods",
    "topicLabel": "static method · missing line",
    "focus": "Find the missing return line in helper called per 2D row",
    "prompt": "Which missing line should replace // ____ MISSING LINE ____ so rowScore returns each row's range (max - min) and prints 11?",
    "code": "public class Tester {\n    static int rowScore(int[] row) {\n        int max = row[0], min = row[0];\n        for (int val : row) {\n            if (val > max) max = val;\n            if (val < min) min = val;\n        }\n        // ____ MISSING LINE ____\n    }\n    public static void main(String[] args) {\n        int[][] grid = {{3, 8, 2}, {9, 4, 6}};\n        int total = 0;\n        for (int[] r : grid) {\n            total += rowScore(r);\n        }\n        System.out.println(total);\n    }\n}",
    "options": [
      "return max + min;",
      "System.out.println(max - min);",
      "return max - min;",
      "return row.length;"
    ],
    "correctIndex": 2,
    "explanation": "rowScore has return type int and is accumulated via total += rowScore(r);. Returning max - min yields (8 - 2) = 6 for row 0 and (9 - 4) = 5 for row 1, giving total = 11. Printing without returning causes a compile error.",
    "traceHeaders": [
      "Row",
      "max",
      "min",
      "return max - min",
      "total (after)"
    ],
    "traceRows": [
      [
        "{3, 8, 2}",
        "8",
        "2",
        "8 - 2 = 6",
        "6"
      ],
      [
        "{9, 4, 6}",
        "9",
        "4",
        "9 - 4 = 5",
        "11"
      ]
    ]
  },
  {
    "id": 61,
    "level": "Advanced",
    "topic": "strings",
    "topicLabel": "String immutability · for",
    "focus": "Discarded concat vs chained replace inside for loop",
    "prompt": "What will be the output of the code given below?",
    "code": "public class Tester {\n    public static void main(String[] args) {\n        String s = \"java\";\n        for (int i = 0; i < 3; i++) {\n            s.concat(\"X\");\n            if (i % 2 == 0) {\n                s = s.replace('a', (char) ('a' + i + 1));\n            }\n        }\n        System.out.println(s + \" \" + s.length());\n    }\n}",
    "options": [
      "jbvbXXX 7",
      "jbvb 4",
      "jdvd 4",
      "jbvbX 5"
    ],
    "correctIndex": 1,
    "explanation": "String is immutable, so s.concat(\"X\"); without reassignment is discarded every iteration. At i = 0, s = s.replace('a', 'b') produces \"jbvb\". At i = 1, 1 % 2 == 0 is false. At i = 2, s.replace('a', 'd') finds no 'a' left in \"jbvb\", so s remains \"jbvb\" (length 4).",
    "traceHeaders": [
      "i",
      "s.concat(\"X\")",
      "i % 2 == 0",
      "s (after)"
    ],
    "traceRows": [
      [
        "0",
        "discarded",
        "true -> replace 'a' with 'b'",
        "\"jbvb\""
      ],
      [
        "1",
        "discarded",
        "false",
        "\"jbvb\""
      ],
      [
        "2",
        "discarded",
        "true -> replace 'a' with 'd' (none)",
        "\"jbvb\" (len 4)"
      ]
    ]
  },
  {
    "id": 62,
    "level": "Advanced",
    "topic": "strings",
    "topicLabel": "String pool · == vs equals",
    "focus": "Compile-time concatenation vs runtime + vs new String()",
    "prompt": "What will be the output of the code given below?",
    "code": "public class Tester {\n    public static void main(String[] args) {\n        String a = \"infosys\";\n        String b = \"info\" + \"sys\";\n        String c = \"info\";\n        String d = c + \"sys\";\n        String e = new String(\"infosys\");\n        System.out.println((a == b) + \" \" + (a == d) + \" \" + (d == e) + \" \" + d.equals(e));\n    }\n}",
    "options": [
      "true true false true",
      "true true true true",
      "true false false true",
      "false false false true"
    ],
    "correctIndex": 2,
    "explanation": "\"info\" + \"sys\" is folded at compile time into the pooled literal \"infosys\", so a == b is true. Because c is a regular local variable, c + \"sys\" creates a new String object at runtime (a == d is false), and new String(\"infosys\") creates another separate object (d == e is false), while d.equals(e) compares character content (true).",
    "traceHeaders": [
      "Comparison",
      "Why",
      "Result"
    ],
    "traceRows": [
      [
        "a == b",
        "both point to compile-time pooled \"infosys\"",
        "true"
      ],
      [
        "a == d",
        "c + \"sys\" creates new heap String at runtime",
        "false"
      ],
      [
        "d == e",
        "d and new String(...) are distinct heap objects",
        "false"
      ],
      [
        "d.equals(e)",
        "content comparison matches \"infosys\"",
        "true"
      ]
    ]
  },
  {
    "id": 63,
    "level": "Advanced",
    "topic": "strings",
    "topicLabel": "String · while + indexOf",
    "focus": "Overlapping pattern scan with indexOf & lastIndexOf",
    "prompt": "What will be the output of the code given below?",
    "code": "public class Tester {\n    public static void main(String[] args) {\n        String str = \"ababaab\";\n        String pat = \"aba\";\n        int idx = 0, count = 0;\n        while ((idx = str.indexOf(pat, idx)) != -1) {\n            count++;\n            idx += 2;\n        }\n        System.out.println(count + \" \" + str.lastIndexOf(\"ba\"));\n    }\n}",
    "options": [
      "1 3",
      "2 3",
      "2 1",
      "2 4"
    ],
    "correctIndex": 1,
    "explanation": "str = \"ababaab\" has \"aba\" at indices 0 and 2. Iteration 1 finds idx = 0 (count = 1, idx = 2); Iteration 2 finds idx = 2 (count = 2, idx = 4); Iteration 3 returns -1 and exits. lastIndexOf(\"ba\") finds the rightmost \"ba\" starting at index 3.",
    "traceHeaders": [
      "Iteration",
      "indexOf(\"aba\", idx)",
      "count",
      "idx (after += 2)"
    ],
    "traceRows": [
      [
        "1",
        "0",
        "1",
        "2"
      ],
      [
        "2",
        "2",
        "2",
        "4"
      ],
      [
        "3",
        "-1 (exit)",
        "2",
        "lastIndexOf(\"ba\") = 3"
      ]
    ]
  },
  {
    "id": 64,
    "level": "Advanced",
    "topic": "strings",
    "topicLabel": "String · while + substring",
    "focus": "Removing matched pairs via indexOf & substring slicing",
    "prompt": "What will be the output of the code given below?",
    "code": "public class Tester {\n    public static void main(String[] args) {\n        String s = \"abcaab\";\n        String out = \"\";\n        while (s.length() > 1) {\n            char first = s.charAt(0);\n            int nextIdx = s.indexOf(first, 1);\n            if (nextIdx != -1) {\n                out += first;\n                s = s.substring(1, nextIdx) + s.substring(nextIdx + 1);\n            } else {\n                s = s.substring(1);\n            }\n        }\n        System.out.println(out + \":\" + s);\n    }\n}",
    "options": [
      "aba:c",
      "ab:a",
      "aab:c",
      "ab:ca"
    ],
    "correctIndex": 1,
    "explanation": "Iter 1 (s=\"abcaab\"): first='a', nextIdx=3 -> out=\"a\", s=\"bc\"+\"ab\"=\"bcab\". Iter 2 (s=\"bcab\"): first='b', nextIdx=3 -> out=\"ab\", s=\"ca\"+\"\"=\"ca\". Iter 3 (s=\"ca\"): first='c', nextIdx=-1 -> s=\"a\". Loop exits (length 1) and prints ab:a.",
    "traceHeaders": [
      "Iter",
      "s (before)",
      "first & nextIdx",
      "out (after)",
      "s (after)"
    ],
    "traceRows": [
      [
        "1",
        "\"abcaab\"",
        "'a', nextIdx = 3",
        "\"a\"",
        "\"bcab\""
      ],
      [
        "2",
        "\"bcab\"",
        "'b', nextIdx = 3",
        "\"ab\"",
        "\"ca\""
      ],
      [
        "3",
        "\"ca\"",
        "'c', nextIdx = -1",
        "\"ab\"",
        "\"a\" (len 1, exit)"
      ]
    ]
  },
  {
    "id": 65,
    "level": "Advanced",
    "topic": "strings",
    "topicLabel": "String · nested while RLE",
    "focus": "Run-length encoding with asymmetric concatenation order",
    "prompt": "What will be the output of the code given below?",
    "code": "public class Tester {\n    public static void main(String[] args) {\n        String s = \"aaabbc\";\n        String res = \"\";\n        int i = 0;\n        while (i < s.length()) {\n            char c = s.charAt(i);\n            int cnt = 0;\n            while (i < s.length() && s.charAt(i) == c) {\n                cnt++;\n                i++;\n            }\n            if (cnt > 1) {\n                res += c + \"\" + cnt;\n            } else {\n                res = cnt + res + c;\n            }\n        }\n        System.out.println(res);\n    }\n}",
    "options": [
      "a3b2c1",
      "a3b21c",
      "c1a3b2",
      "1a3b2c"
    ],
    "correctIndex": 3,
    "explanation": "Runs with cnt > 1 append c + \"\" + cnt: 'a'x3 -> \"a3\", 'b'x2 -> \"a3b2\". For 'c' (cnt == 1), the else branch executes res = cnt + res + c, prepending 1 and appending 'c' to give \"1a3b2c\".",
    "traceHeaders": [
      "Run char",
      "cnt",
      "Branch",
      "res (after)"
    ],
    "traceRows": [
      [
        "'a'",
        "3",
        "cnt > 1 -> res += \"a3\"",
        "\"a3\""
      ],
      [
        "'b'",
        "2",
        "cnt > 1 -> res += \"b2\"",
        "\"a3b2\""
      ],
      [
        "'c'",
        "1",
        "else -> 1 + \"a3b2\" + 'c'",
        "\"1a3b2c\""
      ]
    ]
  },
  {
    "id": 66,
    "level": "Advanced",
    "topic": "strings",
    "topicLabel": "String · recursive substring",
    "focus": "Recursive substring slicing & character swapping",
    "prompt": "What will be the output of the code given below?",
    "code": "public class Tester {\n    static String twist(String s) {\n        if (s.length() <= 1) {\n            return s;\n        }\n        char first = s.charAt(0);\n        char last = s.charAt(s.length() - 1);\n        return last + twist(s.substring(1, s.length() - 1)) + first;\n    }\n    public static void main(String[] args) {\n        String word = \"coding\";\n        System.out.println(twist(word.substring(1, 5)));\n    }\n}",
    "options": [
      "gnidoc",
      "nido",
      "doni",
      "idon"
    ],
    "correctIndex": 1,
    "explanation": "word.substring(1, 5) extracts indices 1..4 of \"coding\", which is \"odin\". twist(\"odin\") returns 'n' + twist(\"di\") + 'o'; twist(\"di\") returns 'i' + twist(\"\") + 'd' = \"id\"; combined result = \"nido\".",
    "traceHeaders": [
      "Call",
      "first, last",
      "Inner substring",
      "Returned"
    ],
    "traceRows": [
      [
        "word.substring(1, 5)",
        "—",
        "indices 1..4 of \"coding\"",
        "\"odin\""
      ],
      [
        "twist(\"odin\")",
        "'o', 'n'",
        "\"di\"",
        "'n' + \"id\" + 'o' = \"nido\""
      ],
      [
        "twist(\"di\")",
        "'d', 'i'",
        "\"\"",
        "'i' + \"\" + 'd' = \"id\""
      ],
      [
        "twist(\"\")",
        "—",
        "len <= 1 (base)",
        "\"\""
      ]
    ]
  },
  {
    "id": 67,
    "level": "Advanced",
    "topic": "strings",
    "topicLabel": "String · char ASCII & +",
    "focus": "char arithmetic casting vs String concatenation precedence",
    "prompt": "What will be the output of the code given below?",
    "code": "public class Tester {\n    public static void main(String[] args) {\n        String s = \"A1B2\";\n        String out = \"\";\n        for (int i = 0; i < s.length(); i++) {\n            char ch = s.charAt(i);\n            if (ch >= 'A' && ch <= 'Z') {\n                out += (char) (ch + i + 1);\n            } else {\n                out = out + ch + i;\n            }\n        }\n        System.out.println(out);\n    }\n}",
    "options": [
      "B2E5",
      "A11B23",
      "B50E54",
      "B11E23"
    ],
    "correctIndex": 3,
    "explanation": "Uppercase letters shift via (char)(ch + i + 1): i=0 ('A'->'B'), i=2 ('B'->'E'). Digits take the else branch where left-to-right String concatenation (out + ch + i) appends character then integer: i=1 -> \"B\" + '1' + 1 = \"B11\"; i=3 -> \"B11E\" + '2' + 3 = \"B11E23\".",
    "traceHeaders": [
      "i",
      "ch",
      "Branch",
      "out (after)"
    ],
    "traceRows": [
      [
        "0",
        "'A'",
        "(char)('A' + 0 + 1) = 'B'",
        "\"B\""
      ],
      [
        "1",
        "'1'",
        "\"B\" + '1' + 1",
        "\"B11\""
      ],
      [
        "2",
        "'B'",
        "(char)('B' + 2 + 1) = 'E'",
        "\"B11E\""
      ],
      [
        "3",
        "'2'",
        "\"B11E\" + '2' + 3",
        "\"B11E23\""
      ]
    ]
  },
  {
    "id": 68,
    "level": "Advanced",
    "topic": "strings",
    "topicLabel": "String[] · split + switch",
    "focus": "String split, substring, and switch fall-through",
    "prompt": "What will be the output of the code given below?",
    "code": "public class Tester {\n    public static void main(String[] args) {\n        String input = \"red,blue,green,red\";\n        String[] parts = input.split(\",\");\n        int score = 0;\n        for (int i = 0; i < parts.length; i++) {\n            switch (parts[i].substring(0, 2)) {\n                case \"re\":\n                    score += i + 2;\n                case \"bl\":\n                    score += 1;\n                    break;\n                default:\n                    score -= 2;\n            }\n        }\n        System.out.println(score);\n    }\n}",
    "options": [
      "8",
      "6",
      "10",
      "4"
    ],
    "correctIndex": 0,
    "explanation": "case \"re\" has no break and falls through into case \"bl\" (+1). i=0 (\"re\"): +(0+2)+1 = 3. i=1 (\"bl\"): +1 = 4. i=2 (\"gr\" -> default): -2 = 2. i=3 (\"re\"): +(3+2)+1 = 8.",
    "traceHeaders": [
      "i",
      "parts[i]",
      "substring(0, 2)",
      "switch effect",
      "score"
    ],
    "traceRows": [
      [
        "0",
        "\"red\"",
        "\"re\"",
        "case \"re\" (+2) -> case \"bl\" (+1)",
        "3"
      ],
      [
        "1",
        "\"blue\"",
        "\"bl\"",
        "case \"bl\" (+1)",
        "4"
      ],
      [
        "2",
        "\"green\"",
        "\"gr\"",
        "default (-2)",
        "2"
      ],
      [
        "3",
        "\"red\"",
        "\"re\"",
        "case \"re\" (+5) -> case \"bl\" (+1)",
        "8"
      ]
    ]
  },
  {
    "id": 69,
    "level": "Advanced",
    "topic": "strings",
    "topicLabel": "String · trim, upper & concat",
    "focus": "Immutable String parameter reassignment, discarded toUpperCase & rotation",
    "prompt": "What will be the output of the code given below?",
    "code": "public class Tester {\n    static String shift(String s) {\n        s = s.trim();\n        s.toUpperCase();\n        if (s.length() > 3) {\n            return s.substring(1, 4).concat(s.substring(0, 1));\n        }\n        return s;\n    }\n    public static void main(String[] args) {\n        String text = \"  java  \";\n        String res = shift(text);\n        System.out.println(text.length() + \" \" + res + \" \" + text.trim().equals(res));\n    }\n}",
    "options": [
      "4 JAVA false",
      "4 avaj false",
      "8 AVAJ false",
      "8 avaj false"
    ],
    "correctIndex": 3,
    "explanation": "String is immutable and passed by reference value: s = s.trim() inside shift only updates local parameter s (text in main keeps its 4 spaces, length 8). s.toUpperCase(); without reassignment is discarded, so substring(1, 4).concat(substring(0, 1)) returns lowercase \"avaj\", and \"java\".equals(\"avaj\") is false.",
    "traceHeaders": [
      "Step",
      "Value",
      "Why"
    ],
    "traceRows": [
      [
        "s = s.trim();",
        "\"java\"",
        "updates local s only; text stays \"  java  \" (len 8)"
      ],
      [
        "s.toUpperCase();",
        "discarded",
        "no assignment -> s stays \"java\""
      ],
      [
        "substring(1,4).concat(substring(0,1))",
        "\"ava\" + \"j\" = \"avaj\"",
        "returns \"avaj\" to res"
      ],
      [
        "text.trim().equals(res)",
        "\"java\".equals(\"avaj\")",
        "false -> prints 8 avaj false"
      ]
    ]
  },
  {
    "id": 70,
    "level": "Advanced",
    "topic": "strings",
    "topicLabel": "String · missing line",
    "focus": "Find the missing line — two-pointer alphanumeric palindrome",
    "prompt": "Which missing line should replace // ____ MISSING LINE ____ so isAlphaPal ignores non-letters and prints true false?",
    "code": "public class Tester {\n    static boolean isAlphaPal(String s) {\n        int l = 0, r = s.length() - 1;\n        while (l < r) {\n            char c1 = Character.toLowerCase(s.charAt(l));\n            char c2 = Character.toLowerCase(s.charAt(r));\n            if (!Character.isLetter(c1)) {\n                l++;\n            } else if (!Character.isLetter(c2)) {\n                r--;\n            } else {\n                // ____ MISSING LINE ____\n                l++;\n                r--;\n            }\n        }\n        return true;\n    }\n    public static void main(String[] args) {\n        System.out.println(isAlphaPal(\"A1b!b2a\") + \" \" + isAlphaPal(\"A1b!c2a\"));\n    }\n}",
    "options": [
      "if (c1 == c2) return false;",
      "if (c1 != c2) break;",
      "if (c1 != c2) return false;",
      "if (c1 == c2) return true;"
    ],
    "correctIndex": 2,
    "explanation": "Once both c1 and c2 are letters, any mismatch (c1 != c2) means the string is not a palindrome, so we must immediately return false. Using break would fall through to return true; at the end, and returning true on the first match would skip checking inner letters.",
    "traceHeaders": [
      "Input",
      "Letters compared",
      "Result with c1 != c2 -> return false"
    ],
    "traceRows": [
      [
        "\"A1b!b2a\"",
        "('a','a'), ('b','b')",
        "true"
      ],
      [
        "\"A1b!c2a\"",
        "('a','a'), ('b','c') mismatch!",
        "false"
      ]
    ]
  },
  {
    "id": 71,
    "level": "Intermediate",
    "topic": "collections",
    "topicLabel": "ArrayList · Index",
    "focus": "ArrayList add(idx, val), set(), get(), remove(idx) & loop mutation",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Test1 {\n    public static void main(String[] args) {\n        ArrayList<Integer> a = new ArrayList<>();\n        a.add(10);\n        a.add(20);\n        a.add(30);\n        a.add(40);\n\n        a.add(2, 99);\n        a.set(1, a.get(3));\n        a.remove(2);\n        a.add(a.get(0) + a.get(2));\n\n        for (int i = 0; i < a.size(); i++) {\n            if (i % 2 == 0) {\n                a.set(i, a.get(i) + 5);\n            }\n        }\n\n        System.out.println(a);\n    }\n}",
    "options": [
      "[15, 40, 35, 40, 45]",
      "[15, 30, 35, 40, 45]",
      "[15, 40, 45, 50]",
      "[10, 30, 35, 40, 45]"
    ],
    "correctIndex": 1,
    "explanation": "After adding 10, 20, 30, 40, inserting 99 at index 2 gives [10, 20, 99, 30, 40]. Index 3 holds 30, so a.set(1, a.get(3)) yields [10, 30, 99, 30, 40]. Removing index 2 leaves [10, 30, 30, 40], then appending a.get(0) + a.get(2) (10 + 30 = 40) makes it [10, 30, 30, 40, 40]. The loop adds 5 at even indices 0, 2, 4 -> [15, 30, 35, 40, 45].",
    "traceHeaders": [
      "Operation",
      "ArrayList a (after)"
    ],
    "traceRows": [
      [
        "add(10..40), add(2, 99)",
        "[10, 20, 99, 30, 40]"
      ],
      [
        "set(1, a.get(3)) -> set(1, 30)",
        "[10, 30, 99, 30, 40]"
      ],
      [
        "remove(2) -> removes 99",
        "[10, 30, 30, 40]"
      ],
      [
        "add(10 + 30)",
        "[10, 30, 30, 40, 40]"
      ],
      [
        "i = 0, 2, 4: +5 at even indices",
        "[15, 30, 35, 40, 45]"
      ]
    ]
  },
  {
    "id": 72,
    "level": "Intermediate",
    "topic": "collections",
    "topicLabel": "LinkedList · Deque",
    "focus": "LinkedList addFirst, addLast, push, offer, peek & pollLast",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Test2 {\n    public static void main(String[] args) {\n        LinkedList<Integer> q = new LinkedList<>();\n        q.add(10);\n        q.add(20);\n        q.addFirst(5);\n        q.addLast(30);\n\n        q.removeFirst();\n        q.add(1, 15);\n\n        q.push(2);\n        q.offer(40);\n\n        System.out.println(q.peek());\n        System.out.println(q.pollLast());\n        System.out.println(q);\n    }\n}",
    "options": [
      "10 / 40 / [10, 15, 20, 30]",
      "2 / 30 / [2, 10, 15, 20, 40]",
      "2 / 40 / [2, 10, 15, 20, 30]",
      "5 / 40 / [5, 10, 15, 20, 30]"
    ],
    "correctIndex": 2,
    "explanation": "After add/addFirst/addLast, q is [5, 10, 20, 30]. removeFirst() drops 5 -> [10, 20, 30]; add(1, 15) -> [10, 15, 20, 30]; push(2) inserts at front and offer(40) appends at tail -> [2, 10, 15, 20, 30, 40]. peek() prints 2 without removing, pollLast() removes and prints 40, leaving [2, 10, 15, 20, 30].",
    "traceHeaders": [
      "Operation",
      "Return / Output",
      "LinkedList q (after)"
    ],
    "traceRows": [
      [
        "add(10,20), addFirst(5), addLast(30)",
        "—",
        "[5, 10, 20, 30]"
      ],
      [
        "removeFirst(), add(1, 15)",
        "5 removed",
        "[10, 15, 20, 30]"
      ],
      [
        "push(2), offer(40)",
        "—",
        "[2, 10, 15, 20, 30, 40]"
      ],
      [
        "q.peek(), q.pollLast()",
        "2, then 40",
        "[2, 10, 15, 20, 30]"
      ]
    ]
  },
  {
    "id": 73,
    "level": "Intermediate",
    "topic": "collections",
    "topicLabel": "HashSet · Duplicates",
    "focus": "HashSet boolean return values for add(), remove() & contains()",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Test3 {\n    public static void main(String[] args) {\n        HashSet<Integer> s = new HashSet<>();\n        s.add(10);\n        s.add(20);\n        s.add(30);\n        s.add(10);\n\n        boolean x = s.remove(20);\n        boolean y = s.add(30);\n        boolean z = s.add(40);\n\n        System.out.println(s.size());\n        System.out.println(x + \" \" + y + \" \" + z);\n        System.out.println(s.contains(20));\n    }\n}",
    "options": [
      "4 / true true true / false",
      "3 / false false true / true",
      "2 / true false false / false",
      "3 / true false true / false"
    ],
    "correctIndex": 3,
    "explanation": "The duplicate s.add(10) is ignored, so s holds {10, 20, 30}. s.remove(20) finds and removes 20 (x = true). s.add(30) fails because 30 is already present (y = false). s.add(40) inserts 40 (z = true). Final set {10, 30, 40} has size 3 and does not contain 20.",
    "traceHeaders": [
      "Statement",
      "Return value",
      "Set contents"
    ],
    "traceRows": [
      [
        "add(10, 20, 30, 10)",
        "dup 10 ignored",
        "{10, 20, 30}"
      ],
      [
        "x = s.remove(20)",
        "true",
        "{10, 30}"
      ],
      [
        "y = s.add(30)",
        "false (already exists)",
        "{10, 30}"
      ],
      [
        "z = s.add(40)",
        "true",
        "{10, 30, 40} (size 3)"
      ]
    ]
  },
  {
    "id": 74,
    "level": "Intermediate",
    "topic": "collections",
    "topicLabel": "HashMap · Keys",
    "focus": "HashMap put replacement, remove, getOrDefault & containsValue",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Test4 {\n    public static void main(String[] args) {\n        HashMap<Integer, String> map = new HashMap<>();\n        map.put(1, \"Java\");\n        map.put(2, \"Python\");\n        map.put(3, \"C++\");\n\n        map.put(2, \"Spring\");\n        map.remove(3);\n        map.put(4, map.get(1) + \" Boot\");\n\n        System.out.println(map.size());\n        System.out.println(map.get(2));\n        System.out.println(map.getOrDefault(3, \"Missing\"));\n        System.out.println(map.containsValue(\"Java Boot\"));\n    }\n}",
    "options": [
      "3 / Spring / Missing / true",
      "4 / Python / C++ / false",
      "3 / Python / Missing / true",
      "2 / Spring / Missing / false"
    ],
    "correctIndex": 0,
    "explanation": "put(2, \"Spring\") overwrites key 2's value. remove(3) deletes key 3, so getOrDefault(3, \"Missing\") returns \"Missing\". put(4, \"Java Boot\") adds key 4, giving size 3 and containsValue(\"Java Boot\") == true.",
    "traceHeaders": [
      "Operation",
      "Map entries",
      "Note"
    ],
    "traceRows": [
      [
        "put(1,2,3)",
        "{1=Java, 2=Python, 3=C++}",
        "size 3"
      ],
      [
        "put(2, \"Spring\"), remove(3)",
        "{1=Java, 2=Spring}",
        "key 2 updated; key 3 removed"
      ],
      [
        "put(4, map.get(1) + \" Boot\")",
        "{1=Java, 2=Spring, 4=Java Boot}",
        "size 3"
      ],
      [
        "Prints",
        "3 / Spring / Missing / true",
        "key 3 absent -> \"Missing\""
      ]
    ]
  },
  {
    "id": 75,
    "level": "Intermediate",
    "topic": "collections",
    "topicLabel": "ArrayDeque · Stack/Queue",
    "focus": "ArrayDeque mixing offer, offerFirst, push, pop, poll & peekLast",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Test5 {\n    public static void main(String[] args) {\n        ArrayDeque<Integer> d = new ArrayDeque<>();\n        d.offer(10);\n        d.offer(20);\n        d.offerFirst(5);\n        d.push(2);\n        d.offerLast(30);\n\n        int a = d.pop();\n        int b = d.poll();\n        d.addFirst(a + b);\n\n        System.out.println(d);\n        System.out.println(d.peekLast());\n    }\n}",
    "options": [
      "[2, 5, 10, 20, 30] / 30",
      "[7, 20, 30] / 20",
      "[7, 10, 20, 30] / 30",
      "[5, 10, 20, 30] / 30"
    ],
    "correctIndex": 2,
    "explanation": "After offer(10), offer(20), offerFirst(5), push(2), and offerLast(30), the deque is [2, 5, 10, 20, 30]. Both pop() and poll() remove from the front: a = 2, b = 5. addFirst(2 + 5) inserts 7 at the front, resulting in [7, 10, 20, 30] with peekLast() == 30.",
    "traceHeaders": [
      "Operation",
      "Extracted",
      "ArrayDeque d (after)"
    ],
    "traceRows": [
      [
        "offer(10,20), offerFirst(5), push(2), offerLast(30)",
        "—",
        "[2, 5, 10, 20, 30]"
      ],
      [
        "a = d.pop()",
        "a = 2",
        "[5, 10, 20, 30]"
      ],
      [
        "b = d.poll()",
        "b = 5",
        "[10, 20, 30]"
      ],
      [
        "d.addFirst(a + b)",
        "7 at front",
        "[7, 10, 20, 30], peekLast = 30"
      ]
    ]
  },
  {
    "id": 76,
    "level": "Intermediate",
    "topic": "collections",
    "topicLabel": "ArrayList · Iterator",
    "focus": "Safe element removal using Iterator.remove() and boundary add()",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Test6 {\n    public static void main(String[] args) {\n        ArrayList<Integer> a = new ArrayList<>();\n        a.add(3);\n        a.add(6);\n        a.add(9);\n        a.add(12);\n\n        Iterator<Integer> it = a.iterator();\n        while (it.hasNext()) {\n            int n = it.next();\n            if (n % 2 == 0) {\n                it.remove();\n            }\n        }\n\n        a.add(0, 100);\n        a.add(a.size(), 200);\n\n        System.out.println(a);\n    }\n}",
    "options": [
      "[3, 6, 9, 12, 100, 200]",
      "[100, 3, 9, 200]",
      "[100, 3, 6, 9, 12, 200]",
      "[100, 6, 12, 200]"
    ],
    "correctIndex": 1,
    "explanation": "Iterator.remove() safely removes even values 6 and 12 without ConcurrentModificationException, leaving [3, 9]. Then add(0, 100) inserts at index 0 -> [100, 3, 9], and add(a.size(), 200) appends at index 3 -> [100, 3, 9, 200].",
    "traceHeaders": [
      "Step",
      "Condition",
      "ArrayList a (after)"
    ],
    "traceRows": [
      [
        "Initial list",
        "—",
        "[3, 6, 9, 12]"
      ],
      [
        "Iterator loop",
        "n % 2 == 0 removes 6, 12",
        "[3, 9]"
      ],
      [
        "a.add(0, 100)",
        "insert at head",
        "[100, 3, 9]"
      ],
      [
        "a.add(a.size(), 200)",
        "append at index 3",
        "[100, 3, 9, 200]"
      ]
    ]
  },
  {
    "id": 77,
    "level": "Intermediate",
    "topic": "collections",
    "topicLabel": "HashMap · EntrySet",
    "focus": "HashMap replace() & live value mutation with Map.Entry.setValue()",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Test7 {\n    public static void main(String[] args) {\n        HashMap<String, Integer> m = new HashMap<>();\n        m.put(\"A\", 10);\n        m.put(\"B\", 20);\n        m.put(\"C\", 30);\n\n        m.replace(\"B\", 50);\n\n        int sum = 0;\n        for (Map.Entry<String, Integer> e : m.entrySet()) {\n            if (e.getKey().equals(\"A\")) {\n                e.setValue(100);\n            }\n            sum = sum + e.getValue();\n        }\n\n        System.out.println(m.get(\"A\"));\n        System.out.println(sum);\n        System.out.println(m.size());\n    }\n}",
    "options": [
      "10 / 60 / 3",
      "100 / 160 / 3",
      "100 / 180 / 2",
      "100 / 180 / 3"
    ],
    "correctIndex": 3,
    "explanation": "m.replace(\"B\", 50) updates B from 20 to 50. During entrySet() iteration, e.setValue(100) mutates A's value in the map before reading e.getValue(). Summing all 3 entries gives 100 + 50 + 30 = 180.",
    "traceHeaders": [
      "Step",
      "Entry values (A, B, C)",
      "sum"
    ],
    "traceRows": [
      [
        "Initial put",
        "A=10, B=20, C=30",
        "0"
      ],
      [
        "m.replace(\"B\", 50)",
        "A=10, B=50, C=30",
        "0"
      ],
      [
        "entrySet loop (e.setValue(100) on A)",
        "A=100, B=50, C=30",
        "100 + 50 + 30 = 180"
      ],
      [
        "Prints",
        "m.get(\"A\")=100, sum=180, size=3",
        "100 / 180 / 3"
      ]
    ]
  },
  {
    "id": 78,
    "level": "Intermediate",
    "topic": "collections",
    "topicLabel": "LinkedList · References",
    "focus": "LinkedList removeFirst, addLast, indexed add, get & set",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Test8 {\n    public static void main(String[] args) {\n        LinkedList<String> l = new LinkedList<>();\n        l.add(\"Red\");\n        l.add(\"Blue\");\n        l.add(\"Green\");\n\n        String x = l.removeFirst();\n        l.addLast(x);\n        l.add(1, \"Yellow\");\n\n        String y = l.get(2);\n        l.set(0, y);\n\n        System.out.println(l);\n        System.out.println(x);\n        System.out.println(y);\n    }\n}",
    "options": [
      "[Green, Yellow, Green, Red] / Red / Green",
      "[Blue, Yellow, Green, Red] / Red / Green",
      "[Green, Yellow, Blue, Red] / Red / Blue",
      "[Blue, Yellow, Red, Green] / Red / Green"
    ],
    "correctIndex": 0,
    "explanation": "removeFirst() sets x = \"Red\" leaving [Blue, Green]; addLast(x) makes it [Blue, Green, Red]. add(1, \"Yellow\") produces [Blue, Yellow, Green, Red]. Index 2 is \"Green\" (y = \"Green\"), and l.set(0, y) overwrites index 0 with \"Green\" -> [Green, Yellow, Green, Red].",
    "traceHeaders": [
      "Operation",
      "x / y",
      "LinkedList l (after)"
    ],
    "traceRows": [
      [
        "add(\"Red\", \"Blue\", \"Green\")",
        "—",
        "[Red, Blue, Green]"
      ],
      [
        "x = removeFirst(), addLast(x)",
        "x = \"Red\"",
        "[Blue, Green, Red]"
      ],
      [
        "add(1, \"Yellow\")",
        "x = \"Red\"",
        "[Blue, Yellow, Green, Red]"
      ],
      [
        "y = get(2), set(0, y)",
        "y = \"Green\"",
        "[Green, Yellow, Green, Red]"
      ]
    ]
  },
  {
    "id": 79,
    "level": "Intermediate",
    "topic": "collections",
    "topicLabel": "HashSet · retainAll",
    "focus": "HashSet retainAll() intersection followed by add() & remove()",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Test9 {\n    public static void main(String[] args) {\n        HashSet<Integer> a = new HashSet<>();\n        HashSet<Integer> b = new HashSet<>();\n\n        a.add(10);\n        a.add(20);\n        a.add(30);\n        a.add(40);\n\n        b.add(20);\n        b.add(40);\n        b.add(50);\n\n        a.retainAll(b);\n        a.add(60);\n        a.remove(20);\n\n        System.out.println(a.size());\n        System.out.println(a.contains(40));\n        System.out.println(a.contains(60));\n        System.out.println(a.contains(20));\n    }\n}",
    "options": [
      "3 / true / true / true",
      "2 / false / true / false",
      "2 / true / true / false",
      "1 / true / false / false"
    ],
    "correctIndex": 2,
    "explanation": "a.retainAll(b) keeps only elements present in both sets: {20, 40}. Adding 60 gives {20, 40, 60}, and removing 20 leaves {40, 60}. Therefore size is 2, contains(40) is true, contains(60) is true, and contains(20) is false.",
    "traceHeaders": [
      "Operation",
      "Set a (after)",
      "Set b"
    ],
    "traceRows": [
      [
        "Initial adds",
        "{10, 20, 30, 40}",
        "{20, 40, 50}"
      ],
      [
        "a.retainAll(b)",
        "{20, 40}",
        "{20, 40, 50}"
      ],
      [
        "a.add(60)",
        "{20, 40, 60}",
        "{20, 40, 50}"
      ],
      [
        "a.remove(20)",
        "{40, 60} (size 2)",
        "{20, 40, 50}"
      ]
    ]
  },
  {
    "id": 80,
    "level": "Intermediate",
    "topic": "collections",
    "topicLabel": "HashMap · Mixed",
    "focus": "HashMap put, remove, replace & summing m.values()",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Test10 {\n    public static void main(String[] args) {\n        HashMap<Integer, Integer> m = new HashMap<>();\n        m.put(1, 10);\n        m.put(2, 20);\n        m.put(3, 30);\n\n        int x = m.get(1);\n        m.put(2, x + m.get(3));\n\n        m.remove(1);\n        m.put(4, m.get(2) - m.get(3));\n        m.replace(3, 100);\n\n        int total = 0;\n        for (Integer value : m.values()) {\n            total += value;\n        }\n\n        System.out.println(m.size());\n        System.out.println(m.get(4));\n        System.out.println(total);\n    }\n}",
    "options": [
      "4 / 10 / 150",
      "3 / 10 / 150",
      "3 / 20 / 140",
      "2 / 10 / 140"
    ],
    "correctIndex": 1,
    "explanation": "x = m.get(1) = 10, so m.put(2, 10 + 30) sets key 2 -> 40. Key 1 is removed. Key 4 gets m.get(2) - m.get(3) = 40 - 30 = 10. Key 3 is replaced with 100. The remaining entries {2=40, 3=100, 4=10} have size 3 and sum to 150.",
    "traceHeaders": [
      "Step",
      "Map entries",
      "Note"
    ],
    "traceRows": [
      [
        "Initial put",
        "{1=10, 2=20, 3=30}",
        "—"
      ],
      [
        "m.put(2, 10 + 30), m.remove(1)",
        "{2=40, 3=30}",
        "x = 10"
      ],
      [
        "m.put(4, 40 - 30), m.replace(3, 100)",
        "{2=40, 3=100, 4=10}",
        "size = 3, m.get(4) = 10"
      ],
      [
        "Sum m.values()",
        "{2=40, 3=100, 4=10}",
        "40 + 100 + 10 = 150"
      ]
    ]
  },
  {
    "id": 81,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "Collections · Mixed",
    "focus": "ArrayList, LinkedList copy, HashSet deduplication & Integer.valueOf removal",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Mix01 {\n    public static void main(String[] args) {\n        ArrayList<Integer> a = new ArrayList<>();\n        a.add(4); a.add(7); a.add(2); a.add(9);\n\n        LinkedList<Integer> l = new LinkedList<>(a);\n        l.addFirst(l.removeLast());\n        l.add(2, 5);\n\n        HashSet<Integer> s = new HashSet<>(l);\n        s.remove(7);\n\n        int total = 0;\n        for (int n : s) total += n;\n\n        a.set(1, total);\n        a.remove(Integer.valueOf(2));\n\n        System.out.println(l);\n        System.out.println(a);\n        System.out.println(s.size() + \":\" + total);\n    }\n}",
    "options": [
      "[9, 4, 5, 7, 2] | [4, 27, 9] | 4:27",
      "[4, 7, 2, 9, 5] | [4, 20, 9] | 4:20",
      "[9, 4, 5, 7, 2] | [4, 23, 9] | 4:23",
      "[9, 4, 5, 7, 2] | [4, 20, 9] | 4:20"
    ],
    "correctIndex": 3,
    "explanation": "l copies [4, 7, 2, 9], moves tail 9 to front -> [9, 4, 7, 2], then inserts 5 at index 2 -> [9, 4, 5, 7, 2]. Set s copies l and removes 7, leaving {9, 4, 5, 2} (size 4, sum = 20). On a, a.set(1, 20) makes [4, 20, 2, 9], and a.remove(Integer.valueOf(2)) removes value 2 -> [4, 20, 9].",
    "traceHeaders": [
      "Structure",
      "Operations",
      "Final State"
    ],
    "traceRows": [
      [
        "LinkedList l",
        "copy [4,7,2,9], move 9 to front, add(2,5)",
        "[9, 4, 5, 7, 2]"
      ],
      [
        "HashSet s",
        "copy l, remove(7)",
        "{2, 4, 5, 9}, size=4, total=20"
      ],
      [
        "ArrayList a",
        "set(1, 20), remove(Integer.valueOf(2))",
        "[4, 20, 9]"
      ]
    ]
  },
  {
    "id": 82,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "ArrayDeque · HashMap",
    "focus": "Deque poll(), concatenation with Map lookup, addLast() & push(removeLast())",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Mix02 {\n    public static void main(String[] args) {\n        ArrayDeque<String> d = new ArrayDeque<>();\n        HashMap<String, Integer> m = new HashMap<>();\n\n        d.offer(\"A\"); d.offer(\"B\"); d.offerFirst(\"Z\");\n        m.put(\"A\", 3); m.put(\"B\", 6); m.put(\"Z\", 2);\n\n        String x = d.poll();\n        d.addLast(x + m.get(x));\n        d.push(d.removeLast());\n\n        System.out.println(d);\n        System.out.println(d.size() + m.get(\"A\"));\n    }\n}",
    "options": [
      "[Z2, A, B] | 6",
      "[A3, A, B] | 6",
      "[Z, A, B, Z2] | 5",
      "[Z2, B, A] | 4"
    ],
    "correctIndex": 0,
    "explanation": "d starts as [Z, A, B]. poll() removes front element x = \"Z\", leaving [A, B]. d.addLast(\"Z\" + m.get(\"Z\")) appends \"Z2\" -> [A, B, Z2]. push(d.removeLast()) pops \"Z2\" from the tail and pushes it to the head -> [Z2, A, B]. d.size() + m.get(\"A\") = 3 + 3 = 6.",
    "traceHeaders": [
      "Step",
      "x",
      "ArrayDeque d (after)"
    ],
    "traceRows": [
      [
        "offer A, B; offerFirst Z",
        "—",
        "[Z, A, B]"
      ],
      [
        "x = d.poll()",
        "\"Z\"",
        "[A, B]"
      ],
      [
        "d.addLast(x + m.get(\"Z\"))",
        "\"Z2\"",
        "[A, B, Z2]"
      ],
      [
        "d.push(d.removeLast())",
        "\"Z2\" moved to front",
        "[Z2, A, B]; 3 + 3 = 6"
      ]
    ]
  },
  {
    "id": 83,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "HashSet · ArrayList",
    "focus": "HashSet retainAll() intersection paired with ArrayList shifting & set()",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Mix03 {\n    public static void main(String[] args) {\n        HashSet<Integer> x = new HashSet<>();\n        HashSet<Integer> y = new HashSet<>();\n        x.add(2); x.add(4); x.add(6); x.add(8);\n        y.add(1); y.add(2); y.add(6); y.add(9);\n\n        x.retainAll(y);\n        ArrayList<Integer> a = new ArrayList<>();\n        a.add(2); a.add(6);\n        a.add(0, 10);\n        a.set(2, a.get(1) + a.get(0));\n\n        System.out.println(a);\n        System.out.println(x.contains(4) + \" \" + x.size());\n    }\n}",
    "options": [
      "[10, 2, 6] | false 2",
      "[10, 2, 12] | false 2",
      "[10, 12, 6] | true 3",
      "[2, 6, 10] | false 2"
    ],
    "correctIndex": 1,
    "explanation": "x.retainAll(y) keeps {2, 6}, so x.contains(4) is false and x.size() is 2. ArrayList a begins as [2, 6], inserts 10 at index 0 -> [10, 2, 6], then sets index 2 to a.get(1) + a.get(0) (2 + 10 = 12) -> [10, 2, 12].",
    "traceHeaders": [
      "Step",
      "HashSet x",
      "ArrayList a"
    ],
    "traceRows": [
      [
        "x.retainAll(y)",
        "{2, 6}",
        "—"
      ],
      [
        "a.add(2); a.add(6); a.add(0, 10)",
        "{2, 6}",
        "[10, 2, 6]"
      ],
      [
        "a.set(2, a.get(1) + a.get(0))",
        "{2, 6}",
        "[10, 2, 12]"
      ],
      [
        "Prints",
        "false 2",
        "[10, 2, 12]"
      ]
    ]
  },
  {
    "id": 84,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "HashMap · LinkedList",
    "focus": "Map key replacement before reading into LinkedList & tail-to-head rotation",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Mix04 {\n    public static void main(String[] args) {\n        HashMap<Integer, String> m = new HashMap<>();\n        m.put(1, \"red\"); m.put(2, \"blue\"); m.put(3, \"green\");\n        m.put(2, \"gold\");\n\n        LinkedList<String> q = new LinkedList<>();\n        q.add(m.get(1)); q.add(m.get(2)); q.add(m.get(3));\n        q.addFirst(q.removeLast());\n\n        System.out.println(q);\n        System.out.println(m.size() + \":\" + m.containsValue(\"blue\"));\n    }\n}",
    "options": [
      "[red, gold, green] | 3:true",
      "[green, red, gold] | 2:false",
      "[green, red, gold] | 3:false",
      "[gold, red, green] | 3:false"
    ],
    "correctIndex": 2,
    "explanation": "m.put(2, \"gold\") replaces \"blue\" with \"gold\", so \"blue\" is no longer in m (containsValue(\"blue\") == false, size == 3). q receives [red, gold, green] and addFirst(removeLast()) moves \"green\" to the front -> [green, red, gold].",
    "traceHeaders": [
      "Step",
      "Map m",
      "LinkedList q"
    ],
    "traceRows": [
      [
        "put(1,2,3) & overwrite key 2",
        "{1=red, 2=gold, 3=green}",
        "—"
      ],
      [
        "q.add(m.get(1), m.get(2), m.get(3))",
        "size=3, no \"blue\"",
        "[red, gold, green]"
      ],
      [
        "q.addFirst(q.removeLast())",
        "3:false",
        "[green, red, gold]"
      ]
    ]
  },
  {
    "id": 85,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "Iterator · ArrayDeque",
    "focus": "Filtering ArrayList with Iterator, copying to ArrayDeque & polling both ends",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Mix05 {\n    public static void main(String[] args) {\n        ArrayList<Integer> a = new ArrayList<>();\n        a.add(1); a.add(2); a.add(3); a.add(4); a.add(5);\n\n        Iterator<Integer> it = a.iterator();\n        while (it.hasNext()) {\n            int n = it.next();\n            if (n % 2 == 0) it.remove();\n        }\n\n        ArrayDeque<Integer> d = new ArrayDeque<>(a);\n        d.addFirst(8);\n        d.addLast(9);\n\n        System.out.println(a);\n        System.out.println(d.poll() + d.pollLast());\n        System.out.println(d);\n    }\n}",
    "options": [
      "[1, 3, 5] | 14 | [1, 3, 5]",
      "[1, 2, 3, 4, 5] | 17 | [8, 1, 3, 5]",
      "[1, 3, 5] | 18 | [1, 3, 5]",
      "[1, 3, 5] | 17 | [1, 3, 5]"
    ],
    "correctIndex": 3,
    "explanation": "Iterator removes 2 and 4 from a, leaving [1, 3, 5]. ArrayDeque d copies [1, 3, 5], then addFirst(8) and addLast(9) make [8, 1, 3, 5, 9]. d.poll() + d.pollLast() removes and adds 8 + 9 = 17, leaving d as [1, 3, 5].",
    "traceHeaders": [
      "Step",
      "ArrayList a",
      "ArrayDeque d"
    ],
    "traceRows": [
      [
        "Iterator removes evens",
        "[1, 3, 5]",
        "—"
      ],
      [
        "new ArrayDeque<>(a), addFirst(8), addLast(9)",
        "[1, 3, 5]",
        "[8, 1, 3, 5, 9]"
      ],
      [
        "d.poll() + d.pollLast() -> 8 + 9 = 17",
        "[1, 3, 5]",
        "[1, 3, 5]"
      ]
    ]
  },
  {
    "id": 86,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "HashMap · Collections.sort",
    "focus": "Sorting Map keySet into ArrayList & updating map values inside loop",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Mix06 {\n    public static void main(String[] args) {\n        HashMap<String, Integer> m = new HashMap<>();\n        m.put(\"x\", 2); m.put(\"y\", 4); m.put(\"z\", 6);\n\n        ArrayList<String> keys = new ArrayList<>(m.keySet());\n        Collections.sort(keys);\n\n        int result = 0;\n        for (String k : keys) {\n            int v = m.get(k);\n            if (v % 4 == 0) {\n                m.put(k, v + 3);\n            }\n            result += m.get(k);\n        }\n\n        System.out.println(keys);\n        System.out.println(m.get(\"y\") + \":\" + result);\n    }\n}",
    "options": [
      "[x, y, z] | 7:15",
      "[x, y, z] | 7:18",
      "[x, y, z] | 4:12",
      "[z, y, x] | 7:18"
    ],
    "correctIndex": 0,
    "explanation": "Sorting keySet yields [x, y, z]. Loop steps: k=\"x\" (v=2, unchanged -> result=2); k=\"y\" (v=4, divisible by 4 -> m.put(\"y\", 7), result=2+7=9); k=\"z\" (v=6, unchanged -> result=9+6=15). Prints [x, y, z] and 7:15.",
    "traceHeaders": [
      "k",
      "v (before)",
      "v % 4 == 0?",
      "result (after)"
    ],
    "traceRows": [
      [
        "\"x\"",
        "2",
        "false",
        "2"
      ],
      [
        "\"y\"",
        "4",
        "true -> m[\"y\"] = 7",
        "2 + 7 = 9"
      ],
      [
        "\"z\"",
        "6",
        "false",
        "9 + 6 = 15"
      ]
    ]
  },
  {
    "id": 87,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "LinkedList · HashSet",
    "focus": "Removing LinkedList elements contained in HashSet & prepending sum",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Mix07 {\n    public static void main(String[] args) {\n        LinkedList<Integer> l = new LinkedList<>();\n        l.add(5); l.add(10); l.add(15); l.add(20);\n\n        HashSet<Integer> s = new HashSet<>();\n        s.add(10); s.add(20); s.add(30);\n\n        int removed = 0;\n        Iterator<Integer> it = l.iterator();\n        while (it.hasNext()) {\n            int n = it.next();\n            if (s.contains(n)) {\n                it.remove();\n                removed += n;\n            }\n        }\n\n        l.addFirst(removed);\n        System.out.println(l);\n        System.out.println(s.size() + \":\" + removed);\n    }\n}",
    "options": [
      "[10, 5, 15, 20] | 3:30",
      "[30, 5, 15, 20] | 2:10",
      "[30, 5, 15] | 3:30",
      "[15, 5, 30] | 3:30"
    ],
    "correctIndex": 2,
    "explanation": "While iterating l = [5, 10, 15, 20], elements 10 and 20 match HashSet s = {10, 20, 30}, so they are removed and summed into removed = 30. Prepending 30 via addFirst(removed) yields [30, 5, 15]. Set s is untouched (size 3).",
    "traceHeaders": [
      "n",
      "s.contains(n)?",
      "removed",
      "LinkedList l"
    ],
    "traceRows": [
      [
        "5, 15",
        "false (kept)",
        "0",
        "[5, 15]"
      ],
      [
        "10, 20",
        "true -> it.remove()",
        "10 + 20 = 30",
        "[5, 15]"
      ],
      [
        "l.addFirst(30)",
        "—",
        "30",
        "[30, 5, 15], s.size()=3"
      ]
    ]
  },
  {
    "id": 88,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "ArrayDeque · HashMap",
    "focus": "Draining ArrayDeque into a HashMap frequency map using getOrDefault",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Mix08 {\n    public static void main(String[] args) {\n        ArrayDeque<String> d = new ArrayDeque<>();\n        d.add(\"cat\"); d.add(\"dog\"); d.add(\"cat\"); d.add(\"fox\");\n\n        HashMap<String, Integer> count = new HashMap<>();\n        while (!d.isEmpty()) {\n            String v = d.removeFirst();\n            count.put(v, count.getOrDefault(v, 0) + 1);\n        }\n\n        System.out.println(count.size());\n        System.out.println(count.get(\"cat\") + count.get(\"dog\"));\n        System.out.println(count.containsKey(\"wolf\"));\n    }\n}",
    "options": [
      "4 / 2 / false",
      "3 / 3 / false",
      "3 / 2 / true",
      "2 / 3 / false"
    ],
    "correctIndex": 1,
    "explanation": "Processing all 4 strings yields frequencies {cat=2, dog=1, fox=1}. So count.size() is 3, count.get(\"cat\") + count.get(\"dog\") is 2 + 1 = 3, and \"wolf\" is not in the map (false).",
    "traceHeaders": [
      "Popped v",
      "count.getOrDefault(v,0)+1",
      "Map count"
    ],
    "traceRows": [
      [
        "\"cat\"",
        "1",
        "{cat=1}"
      ],
      [
        "\"dog\"",
        "1",
        "{cat=1, dog=1}"
      ],
      [
        "\"cat\"",
        "2",
        "{cat=2, dog=1}"
      ],
      [
        "\"fox\"",
        "1",
        "{cat=2, dog=1, fox=1}"
      ]
    ]
  },
  {
    "id": 89,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "ArrayList · HashMap",
    "focus": "ArrayList index shift on remove(1) vs re-inserting key 1 into HashMap",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Mix09 {\n    public static void main(String[] args) {\n        ArrayList<String> a = new ArrayList<>();\n        a.add(\"P\"); a.add(\"Q\"); a.add(\"R\"); a.add(\"S\");\n\n        HashMap<Integer, String> m = new HashMap<>();\n        for (int i = 0; i < a.size(); i++) m.put(i, a.get(i));\n\n        a.remove(1);\n        m.remove(1);\n        m.put(1, a.get(1));\n\n        System.out.println(a);\n        System.out.println(m.get(1) + \":\" + m.size());\n    }\n}",
    "options": [
      "[P, R, S] | R:3",
      "[P, R, S] | Q:3",
      "[P, Q, S] | S:3",
      "[P, R, S] | R:4"
    ],
    "correctIndex": 3,
    "explanation": "m initially holds {0=P, 1=Q, 2=R, 3=S}. a.remove(1) removes \"Q\" and shifts elements left so a becomes [P, R, S] (now a.get(1) is \"R\"). m.remove(1) removes key 1 (size 3), and m.put(1, a.get(1)) inserts key 1 -> \"R\" back into m, restoring all 4 keys {0=P, 1=R, 2=R, 3=S} -> R:4.",
    "traceHeaders": [
      "Operation",
      "ArrayList a",
      "HashMap m"
    ],
    "traceRows": [
      [
        "Initial build",
        "[P, Q, R, S]",
        "{0=P, 1=Q, 2=R, 3=S}"
      ],
      [
        "a.remove(1); m.remove(1)",
        "[P, R, S]",
        "{0=P, 2=R, 3=S} (size 3)"
      ],
      [
        "m.put(1, a.get(1))",
        "[P, R, S]",
        "{0=P, 1=R, 2=R, 3=S} (size 4)"
      ]
    ]
  },
  {
    "id": 90,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "HashSet · ArrayDeque",
    "focus": "Independent HashSet vs ArrayDeque mutation & removeFirst() + removeLast()",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Mix10 {\n    public static void main(String[] args) {\n        HashSet<Integer> s = new HashSet<>();\n        s.add(3); s.add(6); s.add(9); s.add(12);\n\n        ArrayList<Integer> ordered = new ArrayList<>();\n        ordered.add(3); ordered.add(6); ordered.add(9); ordered.add(12);\n\n        ArrayDeque<Integer> d = new ArrayDeque<>(ordered);\n        d.remove(6);\n        d.offerFirst(15);\n\n        int first = d.removeFirst();\n        int last = d.removeLast();\n\n        System.out.println(first + last);\n        System.out.println(d.size());\n        System.out.println(s.contains(6));\n    }\n}",
    "options": [
      "27 / 2 / true",
      "24 / 2 / true",
      "24 / 3 / false",
      "15 / 2 / true"
    ],
    "correctIndex": 0,
    "explanation": "d copies ordered [3, 6, 9, 12], removes 6 -> [3, 9, 12], and offerFirst(15) -> [15, 3, 9, 12]. removeFirst() returns 15 and removeLast() returns 12 (15 + 12 = 27), leaving [3, 9] (size 2). HashSet s was never modified, so s.contains(6) is true.",
    "traceHeaders": [
      "Step",
      "Values",
      "ArrayDeque d"
    ],
    "traceRows": [
      [
        "new ArrayDeque<>(ordered)",
        "ordered=[3,6,9,12]",
        "[3, 6, 9, 12]"
      ],
      [
        "d.remove(6); d.offerFirst(15)",
        "—",
        "[15, 3, 9, 12]"
      ],
      [
        "first=removeFirst(), last=removeLast()",
        "15 + 12 = 27",
        "[3, 9] (size 2), s.contains(6)=true"
      ]
    ]
  },
  {
    "id": 91,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "LinkedList · HashMap",
    "focus": "Two lists, HashMap population, replace() & subset sum lookup",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Mix11 {\n    public static void main(String[] args) {\n        ArrayList<Integer> a = new ArrayList<>();\n        a.add(2); a.add(4); a.add(6);\n\n        LinkedList<Integer> b = new LinkedList<>(a);\n        b.addFirst(1);\n        b.addLast(8);\n\n        HashMap<Integer, Integer> m = new HashMap<>();\n        for (int n : b) m.put(n, n * 2);\n\n        m.replace(4, 99);\n        int sum = 0;\n        for (int n : a) sum += m.get(n);\n\n        System.out.println(b);\n        System.out.println(sum);\n    }\n}",
    "options": [
      "[2, 4, 6, 1, 8] / 24",
      "[1, 2, 4, 6, 8] / 115",
      "[1, 2, 4, 6, 8] / 24",
      "[1, 2, 4, 6, 8] / 105"
    ],
    "correctIndex": 1,
    "explanation": "b copies [2, 4, 6] then adds 1 at front and 8 at tail -> [1, 2, 4, 6, 8]. Map m stores {1=2, 2=4, 4=8, 6=12, 8=16}, then replace(4, 99) changes key 4 to 99. Summing m.get(n) over a ([2, 4, 6]) gives 4 + 99 + 12 = 115.",
    "traceHeaders": [
      "Structure",
      "Contents",
      "Sum over a"
    ],
    "traceRows": [
      [
        "LinkedList b",
        "[1, 2, 4, 6, 8]",
        "—"
      ],
      [
        "Map m + replace(4, 99)",
        "{1=2, 2=4, 4=99, 6=12, 8=16}",
        "—"
      ],
      [
        "for (int n : a) sum += m.get(n)",
        "a = [2, 4, 6]",
        "4 + 99 + 12 = 115"
      ]
    ]
  },
  {
    "id": 92,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "ArrayDeque · ArrayList",
    "focus": "ArrayDeque push/offer/pop/peek interleaved with ArrayList set/add",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Mix12 {\n    public static void main(String[] args) {\n        ArrayList<Integer> a = new ArrayList<>();\n        a.add(10); a.add(20); a.add(30);\n\n        ArrayDeque<Integer> d = new ArrayDeque<>(a);\n        d.push(d.removeLast());\n        d.offer(40);\n\n        int x = d.pop();\n        a.set(1, x);\n        a.add(d.peek());\n\n        System.out.println(d);\n        System.out.println(a);\n    }\n}",
    "options": [
      "[30, 10, 20, 40] | [10, 20, 30]",
      "[10, 20, 30, 40] | [10, 30, 10]",
      "[10, 20, 40] | [10, 30, 30, 10]",
      "[30, 10, 20, 40] | [10, 30, 20]"
    ],
    "correctIndex": 2,
    "explanation": "d copies [10, 20, 30], removeLast() pops 30 and push(30) places it at the front -> [30, 10, 20], then offer(40) -> [30, 10, 20, 40]. d.pop() removes and returns x = 30, leaving d as [10, 20, 40]. On 3-element list a, a.set(1, 30) gives [10, 30, 30], and a.add(d.peek()) appends 10 -> [10, 30, 30, 10].",
    "traceHeaders": [
      "Operation",
      "ArrayDeque d",
      "ArrayList a"
    ],
    "traceRows": [
      [
        "Initial copy & push(removeLast())",
        "[30, 10, 20]",
        "[10, 20, 30]"
      ],
      [
        "d.offer(40); x = d.pop()",
        "[10, 20, 40] (x=30)",
        "[10, 20, 30]"
      ],
      [
        "a.set(1, x); a.add(d.peek())",
        "[10, 20, 40]",
        "[10, 30, 30, 10]"
      ]
    ]
  },
  {
    "id": 93,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "HashMap · HashSet",
    "focus": "Set difference via s.removeAll(m.keySet()) before m.put()",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Mix13 {\n    public static void main(String[] args) {\n        HashMap<Integer, String> m = new HashMap<>();\n        m.put(1, \"one\"); m.put(2, \"two\"); m.put(3, \"three\");\n\n        HashSet<Integer> s = new HashSet<>();\n        s.add(2); s.add(3); s.add(4);\n\n        s.removeAll(m.keySet());\n        m.put(4, \"four\");\n\n        System.out.println(s.size());\n        System.out.println(s.contains(4));\n        System.out.println(m.size());\n    }\n}",
    "options": [
      "1 / true / 4",
      "0 / false / 3",
      "1 / false / 4",
      "2 / true / 4"
    ],
    "correctIndex": 0,
    "explanation": "m.keySet() is {1, 2, 3}. s.removeAll(m.keySet()) removes 2 and 3 from s, leaving {4} (size 1, contains 4 == true). Afterward, m.put(4, \"four\") adds a 4th key to m (m.size() == 4) without affecting s.",
    "traceHeaders": [
      "Step",
      "HashSet s",
      "HashMap m keys"
    ],
    "traceRows": [
      [
        "Initial",
        "{2, 3, 4}",
        "{1, 2, 3}"
      ],
      [
        "s.removeAll(m.keySet())",
        "{4} (size 1)",
        "{1, 2, 3}"
      ],
      [
        "m.put(4, \"four\")",
        "{4} (contains 4: true)",
        "{1, 2, 3, 4} (size 4)"
      ]
    ]
  },
  {
    "id": 94,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "LinkedList · HashMap",
    "focus": "LinkedList poll, add, removeLast combined with HashMap lookup",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Mix14 {\n    public static void main(String[] args) {\n        LinkedList<String> l = new LinkedList<>();\n        l.add(\"aa\"); l.add(\"bb\"); l.add(\"cc\");\n\n        HashMap<String, Integer> m = new HashMap<>();\n        m.put(\"aa\", 2); m.put(\"bb\", 5); m.put(\"cc\", 7);\n\n        String p = l.poll();\n        l.add(p);\n        String q = l.removeLast();\n\n        System.out.println(l);\n        System.out.println(m.get(p) + m.get(q));\n    }\n}",
    "options": [
      "[bb, cc] / 9",
      "[aa, bb] / 9",
      "[cc, bb] / 7",
      "[bb, cc] / 4"
    ],
    "correctIndex": 3,
    "explanation": "l.poll() removes \"aa\" (p = \"aa\"), l.add(\"aa\") appends it to the end -> [bb, cc, aa], and l.removeLast() immediately pops \"aa\" back off (q = \"aa\"). So l is [bb, cc] and m.get(\"aa\") + m.get(\"aa\") = 2 + 2 = 4.",
    "traceHeaders": [
      "Operation",
      "Variables",
      "LinkedList l (after)"
    ],
    "traceRows": [
      [
        "Initial list",
        "—",
        "[aa, bb, cc]"
      ],
      [
        "p = l.poll(); l.add(p)",
        "p = \"aa\"",
        "[bb, cc, aa]"
      ],
      [
        "q = l.removeLast()",
        "q = \"aa\"",
        "[bb, cc]; m.get(p)+m.get(q)=4"
      ]
    ]
  },
  {
    "id": 95,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "ArrayList · HashSet",
    "focus": "Safe reverse-index loop removal from ArrayList filtered by HashSet",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Mix15 {\n    public static void main(String[] args) {\n        ArrayList<Integer> a = new ArrayList<>();\n        a.add(2); a.add(3); a.add(4); a.add(5); a.add(6);\n\n        HashSet<Integer> s = new HashSet<>();\n        s.add(3); s.add(6); s.add(9);\n\n        int count = 0;\n        for (int i = a.size() - 1; i >= 0; i--) {\n            if (s.contains(a.get(i))) {\n                a.remove(i);\n                count++;\n            }\n        }\n\n        a.add(count);\n        System.out.println(a);\n    }\n}",
    "options": [
      "[2, 3, 4, 5, 6, 2]",
      "[2, 4, 5, 2]",
      "[2, 4, 5, 1]",
      "[3, 6, 2]"
    ],
    "correctIndex": 1,
    "explanation": "Iterating backwards from i = 4 down to 0 prevents index-skipping bugs on remove(i). Both 6 (at i=4) and 3 (at i=1) are in s = {3, 6, 9}, so both are removed and count becomes 2. Appending count yields [2, 4, 5, 2].",
    "traceHeaders": [
      "i",
      "a.get(i)",
      "In s?",
      "count",
      "a (after)"
    ],
    "traceRows": [
      [
        "4",
        "6",
        "yes -> remove(4)",
        "1",
        "[2, 3, 4, 5]"
      ],
      [
        "3, 2",
        "5, 4",
        "no",
        "1",
        "[2, 3, 4, 5]"
      ],
      [
        "1",
        "3",
        "yes -> remove(1)",
        "2",
        "[2, 4, 5]"
      ],
      [
        "0",
        "2",
        "no -> then add(2)",
        "2",
        "[2, 4, 5, 2]"
      ]
    ]
  },
  {
    "id": 96,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "ArrayDeque · HashMap",
    "focus": "Deque head-to-tail rotation & Map update using new d.peek()",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Mix16 {\n    public static void main(String[] args) {\n        ArrayDeque<Integer> d = new ArrayDeque<>();\n        d.add(1); d.add(2); d.add(3); d.add(4);\n\n        int v = d.removeFirst();\n        d.addLast(v);\n\n        HashMap<Integer, Integer> m = new HashMap<>();\n        m.put(1, 10); m.put(2, 20); m.put(3, 30); m.put(4, 40);\n\n        m.put(v, m.get(v) + d.peek());\n        System.out.println(d);\n        System.out.println(m.get(1));\n    }\n}",
    "options": [
      "[1, 2, 3, 4] / 11",
      "[2, 3, 4, 1] / 11",
      "[2, 3, 4, 1] / 12",
      "[2, 3, 4, 1] / 13"
    ],
    "correctIndex": 2,
    "explanation": "removeFirst() sets v = 1 and addLast(1) rotates d to [2, 3, 4, 1], so d.peek() is now 2. Therefore m.put(1, m.get(1) + 2) updates key 1 to 10 + 2 = 12.",
    "traceHeaders": [
      "Step",
      "v / d.peek()",
      "State"
    ],
    "traceRows": [
      [
        "d.add(1,2,3,4)",
        "—",
        "d = [1, 2, 3, 4]"
      ],
      [
        "v = removeFirst(); addLast(v)",
        "v = 1, peek = 2",
        "d = [2, 3, 4, 1]"
      ],
      [
        "m.put(1, m.get(1) + d.peek())",
        "10 + 2 = 12",
        "m.get(1) = 12"
      ]
    ]
  },
  {
    "id": 97,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "Nested Collections",
    "focus": "Reference aliasing in ArrayList<LinkedList<Integer>> vs copied HashSet",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Mix17 {\n    public static void main(String[] args) {\n        ArrayList<LinkedList<Integer>> groups = new ArrayList<>();\n\n        LinkedList<Integer> x = new LinkedList<>();\n        x.add(1); x.add(2);\n        LinkedList<Integer> y = new LinkedList<>();\n        y.add(3); y.add(4); y.add(5);\n\n        groups.add(x);\n        groups.add(y);\n\n        HashSet<Integer> all = new HashSet<>();\n        for (LinkedList<Integer> g : groups) all.addAll(g);\n\n        groups.get(0).removeLast();\n        all.add(6);\n\n        System.out.println(groups.get(0).size() + groups.get(1).size());\n        System.out.println(all.size());\n    }\n}",
    "options": [
      "4 / 6",
      "5 / 5",
      "4 / 5",
      "3 / 6"
    ],
    "correctIndex": 0,
    "explanation": "all copies {1, 2, 3, 4, 5}, then all.add(6) grows its size to 6. Calling groups.get(0).removeLast() removes 2 from x (leaving size 1), which does not affect all. Total group sizes: 1 + 3 = 4.",
    "traceHeaders": [
      "Action",
      "groups[0], groups[1]",
      "HashSet all"
    ],
    "traceRows": [
      [
        "Initial groups & addAll",
        "[1,2], [3,4,5]",
        "{1, 2, 3, 4, 5}"
      ],
      [
        "groups.get(0).removeLast()",
        "[1], [3,4,5] -> 1 + 3 = 4",
        "{1, 2, 3, 4, 5}"
      ],
      [
        "all.add(6)",
        "size sum = 4",
        "{1, 2, 3, 4, 5, 6} -> size 6"
      ]
    ]
  },
  {
    "id": 98,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "HashMap · Collections.sort",
    "focus": "Copying Map values into a mutable sorted ArrayList without modifying Map",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Mix18 {\n    public static void main(String[] args) {\n        HashMap<String, Integer> m = new HashMap<>();\n        m.put(\"a\", 8); m.put(\"b\", 3); m.put(\"c\", 5);\n\n        ArrayList<Integer> values = new ArrayList<>(m.values());\n        Collections.sort(values);\n\n        values.set(0, values.get(0) + values.get(2));\n        values.remove(1);\n\n        System.out.println(values);\n        System.out.println(m.size());\n    }\n}",
    "options": [
      "[13, 8] / 3",
      "[3, 5, 8] / 3",
      "[13, 5] / 2",
      "[11, 8] / 3"
    ],
    "correctIndex": 3,
    "explanation": "Sorting m.values() puts [3, 5, 8] into values. values.set(0, 3 + 8) updates index 0 to 11 -> [11, 5, 8]. values.remove(1) removes index 1 (5) -> [11, 8]. Map m is separate and retains all 3 entries.",
    "traceHeaders": [
      "Step",
      "ArrayList values",
      "m.size()"
    ],
    "traceRows": [
      [
        "new ArrayList<>(m.values()) + sort",
        "[3, 5, 8]",
        "3"
      ],
      [
        "values.set(0, values.get(0) + values.get(2))",
        "[11, 5, 8]",
        "3"
      ],
      [
        "values.remove(1)",
        "[11, 8]",
        "3"
      ]
    ]
  },
  {
    "id": 99,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "LinkedList · HashMap",
    "focus": "Recording 1-based positions in HashMap before Iterator.remove()",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Mix19 {\n    public static void main(String[] args) {\n        LinkedList<String> l = new LinkedList<>();\n        l.add(\"A\"); l.add(\"BB\"); l.add(\"CCC\"); l.add(\"DDDD\");\n\n        HashMap<Integer, String> m = new HashMap<>();\n        Iterator<String> it = l.iterator();\n        int i = 1;\n        while (it.hasNext()) {\n            String v = it.next();\n            m.put(i++, v);\n            if (v.length() == 2) it.remove();\n        }\n\n        System.out.println(l);\n        System.out.println(m.get(2) + \":\" + m.size());\n    }\n}",
    "options": [
      "[A, CCC, DDDD] / CCC:3",
      "[A, CCC, DDDD] / BB:4",
      "[A, BB, CCC, DDDD] / BB:4",
      "[BB, DDDD] / BB:2"
    ],
    "correctIndex": 1,
    "explanation": "Each visited string is stored in m BEFORE the length check: m={1=A, 2=BB, 3=CCC, 4=DDDD}. Removing \"BB\" via it.remove() modifies only LinkedList l -> [A, CCC, DDDD], leaving m.get(2) as \"BB\" and m.size() as 4.",
    "traceHeaders": [
      "i",
      "v",
      "m.put(i, v)",
      "v.length()==2?"
    ],
    "traceRows": [
      [
        "1",
        "\"A\"",
        "{1=A}",
        "false (kept)"
      ],
      [
        "2",
        "\"BB\"",
        "{1=A, 2=BB}",
        "true (removed from l)"
      ],
      [
        "3",
        "\"CCC\"",
        "{1=A, 2=BB, 3=CCC}",
        "false (kept)"
      ],
      [
        "4",
        "\"DDDD\"",
        "{1=A, 2=BB, 3=CCC, 4=DDDD}",
        "false (kept)"
      ]
    ]
  },
  {
    "id": 100,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "Collections · Mixed",
    "focus": "HashMap values -> HashSet -> ArrayDeque with Integer.valueOf(10) removal",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Mix20 {\n    public static void main(String[] args) {\n        HashMap<Integer, Integer> m = new HashMap<>();\n        m.put(1, 5); m.put(2, 10); m.put(3, 15);\n\n        HashSet<Integer> s = new HashSet<>();\n        s.add(m.get(1)); s.add(m.get(2)); s.add(m.get(3));\n\n        ArrayDeque<Integer> d = new ArrayDeque<>(s);\n        d.addFirst(20);\n        d.remove(Integer.valueOf(10));\n\n        int sum = 0;\n        for (int n : d) sum += n;\n\n        System.out.println(s.size());\n        System.out.println(d.contains(10));\n        System.out.println(sum);\n    }\n}",
    "options": [
      "2 / false / 40",
      "3 / true / 50",
      "3 / false / 40",
      "3 / false / 50"
    ],
    "correctIndex": 2,
    "explanation": "s receives {5, 10, 15} (size 3) and never changes. d copies s, prepends 20 -> {20, 5, 10, 15}, and removes value 10 -> {20, 5, 15}. Therefore d.contains(10) is false and sum = 20 + 5 + 15 = 40.",
    "traceHeaders": [
      "Structure",
      "Operations",
      "Final State / Output"
    ],
    "traceRows": [
      [
        "HashMap m",
        "put(1->5, 2->10, 3->15)",
        "{1=5, 2=10, 3=15}"
      ],
      [
        "HashSet s",
        "add m.get(1), m.get(2), m.get(3)",
        "{5, 10, 15} (size 3)"
      ],
      [
        "ArrayDeque d",
        "copy s, addFirst(20), remove(10)",
        "{20, 5, 15} -> false, sum=40"
      ]
    ]
  },
  {
    "id": 101,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "ArrayList · Nested Loops",
    "focus": "Nested index loops (j = i) summing first values when pair sum % 4 == 0",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Jmb01 {\n    public static void main(String[] args) {\n        ArrayList<Integer> a = new ArrayList<>();\n        for (int i = 1; i <= 4; i++) a.add(i * 2);\n\n        int total = 0;\n        for (int i = 0; i < a.size(); i++) {\n            for (int j = i; j < a.size(); j++) {\n                if ((a.get(i) + a.get(j)) % 4 == 0)\n                    total += a.get(i);\n            }\n        }\n        System.out.println(total);\n        System.out.println(a.size());\n    }\n}",
    "options": [
      "26 and 4",
      "20 and 4",
      "22 and 4",
      "24 and 4"
    ],
    "correctIndex": 0,
    "explanation": "List a is [2, 4, 6, 8]. Matching index pairs with j >= i and (a[i]+a[j]) % 4 == 0 are (2,2), (2,6), (4,4), (4,8), (6,6), and (8,8). Adding their first elements yields 2 + 2 + 4 + 4 + 6 + 8 = 26, and size stays 4. Time complexity: O(n²) because ArrayList.get(index) is O(1); extra space is O(1).",
    "traceHeaders": [
      "i (a[i])",
      "Matching j (a[j]) with sum % 4 == 0",
      "Added",
      "total"
    ],
    "traceRows": [
      [
        "0 (2)",
        "j=0 (2+2=4), j=2 (2+6=8)",
        "+2 + 2",
        "4"
      ],
      [
        "1 (4)",
        "j=1 (4+4=8), j=3 (4+8=12)",
        "+4 + 4",
        "12"
      ],
      [
        "2 (6)",
        "j=2 (6+6=12)",
        "+6",
        "18"
      ],
      [
        "3 (8)",
        "j=3 (8+8=16)",
        "+8",
        "26 (size=4)"
      ]
    ]
  },
  {
    "id": 102,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "LinkedList · Indexed Loops",
    "focus": "Triangular nested traversal & O(n³) LinkedList.get(index) complexity",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Jmb02 {\n    public static void main(String[] args) {\n        LinkedList<Integer> q = new LinkedList<>();\n        q.add(3); q.add(6); q.add(9); q.add(12);\n\n        int count = 0;\n        for (int i = 0; i < q.size(); i++) {\n            for (int j = 0; j <= i; j++) {\n                if ((q.get(i) - q.get(j)) % 3 == 0)\n                    count++;\n            }\n        }\n        System.out.println(count);\n    }\n}",
    "options": [
      "6",
      "10",
      "16",
      "4"
    ],
    "correctIndex": 1,
    "explanation": "Every element (3, 6, 9, 12) is a multiple of 3, so every pair difference is also divisible by 3. For i = 0..3 with j <= i, matches per row are 1 + 2 + 3 + 4 = 10. Time complexity: O(n³) worst case because there are O(n²) pairs and LinkedList.get(index) is O(n).",
    "traceHeaders": [
      "i",
      "q.get(i)",
      "Valid j range (0..i)",
      "Matches added",
      "count"
    ],
    "traceRows": [
      [
        "0",
        "3",
        "j = 0",
        "1",
        "1"
      ],
      [
        "1",
        "6",
        "j = 0, 1",
        "2",
        "3"
      ],
      [
        "2",
        "9",
        "j = 0, 1, 2",
        "3",
        "6"
      ],
      [
        "3",
        "12",
        "j = 0..3",
        "4",
        "10"
      ]
    ]
  },
  {
    "id": 103,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "ArrayDeque · Nested Loops",
    "focus": "Nested enhanced-for loops over ArrayDeque & non-destructive peekFirst()",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Jmb03 {\n    public static void main(String[] args) {\n        ArrayDeque<Integer> d = new ArrayDeque<>();\n        d.add(2); d.add(4); d.add(6); d.add(8);\n\n        int result = 0;\n        for (int x : d) {\n            for (int y : d) {\n                if (x < y) result += y / 2;\n            }\n        }\n        System.out.println(result);\n        System.out.println(d.peekFirst());\n    }\n}",
    "options": [
      "18 and 2",
      "20 and 4",
      "20 and 2",
      "24 and 2"
    ],
    "correctIndex": 2,
    "explanation": "Counting pairs with x < y: y=4 (1 pair: x=2 -> +2), y=6 (2 pairs: x=2,4 -> +3+3=6), y=8 (3 pairs: x=2,4,6 -> +4+4+4=12). Total = 2 + 6 + 12 = 20. peekFirst() inspects 2 without removing it. Time complexity: O(n²); extra space O(1).",
    "traceHeaders": [
      "x",
      "y values where x < y",
      "Added (y / 2)",
      "result"
    ],
    "traceRows": [
      [
        "2",
        "4, 6, 8",
        "2 + 3 + 4 = 9",
        "9"
      ],
      [
        "4",
        "6, 8",
        "3 + 4 = 7",
        "16"
      ],
      [
        "6",
        "8",
        "4",
        "20"
      ],
      [
        "8",
        "none",
        "0 (peekFirst=2)",
        "20 and 2"
      ]
    ]
  },
  {
    "id": 104,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "HashSet · Pair Counting",
    "focus": "Duplicate ignoring in HashSet & order-independent ordered pair count",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Jmb04 {\n    public static void main(String[] args) {\n        HashSet<Integer> s = new HashSet<>();\n        s.add(2); s.add(4); s.add(6); s.add(8); s.add(4);\n\n        int pairs = 0;\n        for (int x : s) {\n            for (int y : s) {\n                if (x + y == 10) pairs++;\n            }\n        }\n        System.out.println(s.size());\n        System.out.println(pairs);\n    }\n}",
    "options": [
      "4 and 2",
      "5 and 4",
      "4 and 6",
      "4 and 4"
    ],
    "correctIndex": 3,
    "explanation": "Duplicate 4 is ignored, leaving 4 elements {2, 4, 6, 8}. Across both loops, ordered pairs (x, y) summing to 10 are (2,8), (4,6), (6,4), and (8,2) -> 4 pairs. Time complexity: O(n²) average; extra space O(1).",
    "traceHeaders": [
      "Set elements",
      "Ordered pairs summing to 10",
      "size & pairs"
    ],
    "traceRows": [
      [
        "{2, 4, 6, 8}",
        "(2,8), (4,6), (6,4), (8,2)",
        "4 and 4"
      ]
    ]
  },
  {
    "id": 105,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "HashMap · EntrySet Pairs",
    "focus": "Nested entrySet() loops counting value pairs summing to 6",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Jmb05 {\n    public static void main(String[] args) {\n        HashMap<Integer, Integer> m = new HashMap<>();\n        m.put(1, 2); m.put(2, 3); m.put(3, 4);\n\n        int hits = 0;\n        for (Map.Entry<Integer, Integer> e1 : m.entrySet()) {\n            for (Map.Entry<Integer, Integer> e2 : m.entrySet()) {\n                if (e1.getValue() + e2.getValue() == 6)\n                    hits++;\n            }\n        }\n        System.out.println(m.size());\n        System.out.println(hits);\n    }\n}",
    "options": [
      "3 and 1",
      "3 and 3",
      "2 and 3",
      "3 and 4"
    ],
    "correctIndex": 1,
    "explanation": "The 3 map entries have values 2, 3, and 4. Ordered pairs (v1, v2) with v1 + v2 == 6 are (2,4), (3,3), and (4,2), so hits = 3 and m.size() = 3. Time complexity: O(n²) average.",
    "traceHeaders": [
      "e1.getValue()",
      "Matching e2.getValue()",
      "hits"
    ],
    "traceRows": [
      [
        "2 (key 1)",
        "4 (key 3)",
        "1"
      ],
      [
        "3 (key 2)",
        "3 (key 2)",
        "2"
      ],
      [
        "4 (key 3)",
        "2 (key 1)",
        "3 (size=3)"
      ]
    ]
  },
  {
    "id": 106,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "ArrayList · Shift Loop",
    "focus": "Removing index 1 and appending inside loop (shifting cost analysis)",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Jmb06 {\n    public static void main(String[] args) {\n        ArrayList<Integer> a = new ArrayList<>();\n        a.add(5); a.add(10); a.add(15); a.add(20);\n\n        for (int i = 0; i < 2; i++) {\n            int v = a.remove(1);\n            a.add(v + i);\n        }\n        System.out.println(a);\n    }\n}",
    "options": [
      "[5, 15, 10, 16]",
      "[5, 20, 10, 15]",
      "[5, 20, 10, 16]",
      "[5, 10, 20, 16]"
    ],
    "correctIndex": 2,
    "explanation": "Pass i=0 removes index 1 (v=10) -> [5, 15, 20] and appends 10+0=10 -> [5, 15, 20, 10]. Pass i=1 removes index 1 (v=15) -> [5, 20, 10] and appends 15+1=16 -> [5, 20, 10, 16]. Time complexity: each remove(1) shifts O(n) elements; repeating n times is O(n²).",
    "traceHeaders": [
      "i",
      "v = a.remove(1)",
      "a.add(v + i)",
      "ArrayList a"
    ],
    "traceRows": [
      [
        "0",
        "10",
        "add(10)",
        "[5, 15, 20, 10]"
      ],
      [
        "1",
        "15",
        "add(16)",
        "[5, 20, 10, 16]"
      ]
    ]
  },
  {
    "id": 107,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "LinkedList · Iterator Loops",
    "focus": "Enhanced-for (iterator) nested traversal avoids LinkedList O(n³) pitfall",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Jmb07 {\n    public static void main(String[] args) {\n        LinkedList<Integer> l = new LinkedList<>();\n        l.add(1); l.add(2); l.add(3); l.add(4);\n\n        int sum = 0;\n        for (Integer x : l) {\n            for (Integer y : l) {\n                if (x < y) sum += x;\n            }\n        }\n        System.out.println(sum);\n    }\n}",
    "options": [
      "12",
      "14",
      "16",
      "10"
    ],
    "correctIndex": 3,
    "explanation": "x=1 has 3 larger items (2,3,4 -> +3), x=2 has 2 larger items (3,4 -> +4), x=3 has 1 larger item (4 -> +3). Sum = 3 + 4 + 3 = 10. Time complexity: enhanced-for uses iterators (O(n) per pass), so nested loops take O(n²), not O(n³).",
    "traceHeaders": [
      "x",
      "Larger y count",
      "Contribution",
      "sum"
    ],
    "traceRows": [
      [
        "1",
        "3 (2, 3, 4)",
        "1 × 3 = 3",
        "3"
      ],
      [
        "2",
        "2 (3, 4)",
        "2 × 2 = 4",
        "7"
      ],
      [
        "3",
        "1 (4)",
        "3 × 1 = 3",
        "10"
      ],
      [
        "4",
        "0",
        "0",
        "10"
      ]
    ]
  },
  {
    "id": 108,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "ArrayDeque · Rotate & Scale",
    "focus": "Rotating front elements via pollFirst() and offerLast(first * 10)",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Jmb08 {\n    public static void main(String[] args) {\n        ArrayDeque<Integer> d = new ArrayDeque<>();\n        for (int i = 1; i <= 5; i++) d.offer(i);\n\n        for (int i = 0; i < 2; i++) {\n            int first = d.pollFirst();\n            d.offerLast(first * 10);\n        }\n        int value = d.peekFirst();\n        System.out.println(d);\n        System.out.println(value);\n    }\n}",
    "options": [
      "[3, 4, 5, 10, 20] and 3",
      "[3, 4, 5, 20, 10] and 3",
      "[5, 4, 3, 10, 20] and 5",
      "[3, 4, 5, 10, 20] and 5"
    ],
    "correctIndex": 0,
    "explanation": "Deque starts as [1, 2, 3, 4, 5]. Pass 0 removes 1 and appends 10 -> [2, 3, 4, 5, 10]. Pass 1 removes 2 and appends 20 -> [3, 4, 5, 10, 20]. peekFirst() returns 3. Time complexity: O(1) per deque end operation; O(n) overall for filling n items.",
    "traceHeaders": [
      "i",
      "pollFirst()",
      "offerLast(first*10)",
      "ArrayDeque d"
    ],
    "traceRows": [
      [
        "init",
        "—",
        "—",
        "[1, 2, 3, 4, 5]"
      ],
      [
        "0",
        "1",
        "10",
        "[2, 3, 4, 5, 10]"
      ],
      [
        "1",
        "2",
        "20",
        "[3, 4, 5, 10, 20], peekFirst=3"
      ]
    ]
  },
  {
    "id": 109,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "HashSet · Lookup Pairs",
    "focus": "O(1) HashSet.contains(i + j) inside nested 4×4 loop",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Jmb09 {\n    public static void main(String[] args) {\n        HashSet<Integer> s = new HashSet<>();\n        s.add(1); s.add(2); s.add(3); s.add(4);\n\n        int c = 0;\n        for (int i = 1; i <= 4; i++) {\n            for (int j = 1; j <= 4; j++) {\n                if (s.contains(i + j)) c++;\n            }\n        }\n        System.out.println(c);\n    }\n}",
    "options": [
      "8",
      "10",
      "6",
      "12"
    ],
    "correctIndex": 2,
    "explanation": "With i, j in 1..4, sums i + j in s = {1, 2, 3, 4} are 2 (1+1 -> 1 pair), 3 (1+2, 2+1 -> 2 pairs), and 4 (1+3, 2+2, 3+1 -> 3 pairs). Total c = 1 + 2 + 3 = 6. Time complexity: O(n²) average since HashSet.contains is O(1) average.",
    "traceHeaders": [
      "i",
      "j values where i+j <= 4",
      "Matches added",
      "c"
    ],
    "traceRows": [
      [
        "1",
        "1, 2, 3",
        "3",
        "3"
      ],
      [
        "2",
        "1, 2",
        "2",
        "5"
      ],
      [
        "3",
        "1",
        "1",
        "6"
      ],
      [
        "4",
        "none",
        "0",
        "6"
      ]
    ]
  },
  {
    "id": 110,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "HashMap · Triangular Loop",
    "focus": "Triangular nested loop (j = i..size) summing HashMap values",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Jmb10 {\n    public static void main(String[] args) {\n        HashMap<Integer, Integer> m = new HashMap<>();\n        m.put(1, 3); m.put(2, 5); m.put(3, 7); m.put(4, 9);\n\n        int total = 0;\n        for (int i = 1; i <= m.size(); i++) {\n            for (int j = i; j <= m.size(); j++) {\n                total += m.get(i) + m.get(j);\n            }\n        }\n        System.out.println(total);\n    }\n}",
    "options": [
      "72",
      "96",
      "108",
      "120"
    ],
    "correctIndex": 3,
    "explanation": "Each of the 10 pairs (i <= j) adds m.get(i) + m.get(j): row i=1 adds 6+8+10+12=36; i=2 adds 10+12+14=36; i=3 adds 14+16=30; i=4 adds 18. Total = 36 + 36 + 30 + 18 = 120. Time complexity: n(n+1)/2 iterations × O(1) get = O(n²) average.",
    "traceHeaders": [
      "i (m[i])",
      "j range",
      "Pair sums added",
      "total"
    ],
    "traceRows": [
      [
        "1 (3)",
        "1..4",
        "6 + 8 + 10 + 12 = 36",
        "36"
      ],
      [
        "2 (5)",
        "2..4",
        "10 + 12 + 14 = 36",
        "72"
      ],
      [
        "3 (7)",
        "3..4",
        "14 + 16 = 30",
        "102"
      ],
      [
        "4 (9)",
        "4..4",
        "18",
        "120"
      ]
    ]
  },
  {
    "id": 111,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "ArrayList · Equal Pairs",
    "focus": "Counting equal index pairs (i < j) with a.get(i).equals(a.get(j))",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Jmb11 {\n    public static void main(String[] args) {\n        ArrayList<Integer> a = new ArrayList<>();\n        a.add(2); a.add(2); a.add(3); a.add(4); a.add(4);\n\n        int duplicates = 0;\n        for (int i = 0; i < a.size(); i++) {\n            for (int j = i + 1; j < a.size(); j++) {\n                if (a.get(i).equals(a.get(j))) duplicates++;\n            }\n        }\n        System.out.println(duplicates);\n    }\n}",
    "options": [
      "2",
      "1",
      "3",
      "4"
    ],
    "correctIndex": 0,
    "explanation": "Comparing all distinct index pairs (i < j) in [2, 2, 3, 4, 4]: indices (0, 1) match (both 2) and indices (3, 4) match (both 4). Total equal pairs = 2. Time complexity: O(n²) with O(1) extra space.",
    "traceHeaders": [
      "Pair (i, j)",
      "Values",
      "Equal?"
    ],
    "traceRows": [
      [
        "(0, 1)",
        "2, 2",
        "true -> duplicates = 1"
      ],
      [
        "(3, 4)",
        "4, 4",
        "true -> duplicates = 2"
      ]
    ]
  },
  {
    "id": 112,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "LinkedList · Indexed Pairs",
    "focus": "Nested indexed get() comparisons on LinkedList & O(n³) time complexity",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Jmb12 {\n    public static void main(String[] args) {\n        LinkedList<Integer> l = new LinkedList<>();\n        l.add(2); l.add(4); l.add(6); l.add(8);\n\n        int sum = 0;\n        for (int i = 0; i < l.size(); i++) {\n            for (int j = 0; j < l.size(); j++) {\n                if (i != j && l.get(i) < l.get(j))\n                    sum += l.get(i);\n            }\n        }\n        System.out.println(sum);\n    }\n}",
    "options": [
      "24",
      "20",
      "28",
      "30"
    ],
    "correctIndex": 1,
    "explanation": "In [2, 4, 6, 8]: 2 < three values (+6), 4 < two values (+8), 6 < one value (+6), 8 < none. Total sum = 6 + 8 + 6 = 20. Time complexity: O(n²) pairs × O(n) per LinkedList.get() = O(n³) worst case.",
    "traceHeaders": [
      "i (l[i])",
      "Count of l[j] > l[i]",
      "Added",
      "sum"
    ],
    "traceRows": [
      [
        "0 (2)",
        "3 (4, 6, 8)",
        "2 × 3 = 6",
        "6"
      ],
      [
        "1 (4)",
        "2 (6, 8)",
        "4 × 2 = 8",
        "14"
      ],
      [
        "2 (6)",
        "1 (8)",
        "6 × 1 = 6",
        "20"
      ],
      [
        "3 (8)",
        "0",
        "0",
        "20"
      ]
    ]
  },
  {
    "id": 113,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "ArrayDeque · Parity Pairs",
    "focus": "Counting ordered pairs in ArrayDeque with even sum (same parity)",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Jmb13 {\n    public static void main(String[] args) {\n        ArrayDeque<Integer> d = new ArrayDeque<>();\n        d.add(1); d.add(2); d.add(3); d.add(4);\n\n        int count = 0;\n        for (int x : d) {\n            for (int y : d) {\n                if ((x + y) % 2 == 0) count++;\n            }\n        }\n        System.out.println(count);\n    }\n}",
    "options": [
      "4",
      "6",
      "10",
      "8"
    ],
    "correctIndex": 3,
    "explanation": "(x + y) is even whenever x and y have the same parity. There are 2 odd elements (1, 3 -> 2×2=4 pairs) and 2 even elements (2, 4 -> 2×2=4 pairs), so count = 8. Time complexity: O(n²); extra space O(1).",
    "traceHeaders": [
      "x",
      "Matching y (even x+y)",
      "count"
    ],
    "traceRows": [
      [
        "1, 3 (odds)",
        "1, 3 (2 each -> 4)",
        "4"
      ],
      [
        "2, 4 (evens)",
        "2, 4 (2 each -> 4)",
        "8"
      ]
    ]
  },
  {
    "id": 114,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "HashSet · Remove & Sum",
    "focus": "Removing evens from HashSet then summing remaining odds",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Jmb14 {\n    public static void main(String[] args) {\n        HashSet<Integer> s = new HashSet<>();\n        for (int i = 1; i <= 6; i++) s.add(i);\n\n        int removed = 0;\n        for (int i = 2; i <= 6; i += 2) {\n            if (s.remove(i)) removed++;\n        }\n        for (int x : s) {\n            if (x % 2 != 0) removed += x;\n        }\n        System.out.println(s.size());\n        System.out.println(removed);\n    }\n}",
    "options": [
      "3 and 12",
      "3 and 9",
      "4 and 12",
      "3 and 15"
    ],
    "correctIndex": 0,
    "explanation": "First loop removes 2, 4, and 6 -> removed becomes 3, leaving s = {1, 3, 5} (size 3). Second loop adds remaining odd values (1 + 3 + 5 = 9) into removed -> 3 + 9 = 12. Time complexity: O(n) average.",
    "traceHeaders": [
      "Phase",
      "Set s",
      "removed"
    ],
    "traceRows": [
      [
        "add 1..6",
        "{1, 2, 3, 4, 5, 6}",
        "0"
      ],
      [
        "remove 2, 4, 6",
        "{1, 3, 5} (size 3)",
        "3"
      ],
      [
        "add remaining odds (1+3+5)",
        "{1, 3, 5}",
        "3 + 9 = 12"
      ]
    ]
  },
  {
    "id": 115,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "HashMap · Frequency Map",
    "focus": "Building frequency map with containsKey & computing weighted key*freq sum",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Jmb15 {\n    public static void main(String[] args) {\n        HashMap<Integer, Integer> m = new HashMap<>();\n        int[] data = {1, 2, 1, 3, 2, 1};\n\n        for (int x : data) {\n            if (m.containsKey(x))\n                m.put(x, m.get(x) + 1);\n            else\n                m.put(x, 1);\n        }\n\n        int score = 0;\n        for (Integer k : m.keySet()) {\n            score += k * m.get(k);\n        }\n        System.out.println(m.size());\n        System.out.println(score);\n    }\n}",
    "options": [
      "3 and 11",
      "3 and 10",
      "3 and 12",
      "4 and 11"
    ],
    "correctIndex": 1,
    "explanation": "Frequencies are 1->3, 2->2, 3->1, so m.size() is 3. Note that summing k * count(k) over distinct keys equals the sum of the array: 1*3 + 2*2 + 3*1 = 10. Time complexity: O(n) average time and O(k) space.",
    "traceHeaders": [
      "Key k",
      "m.get(k) (freq)",
      "k * freq",
      "score"
    ],
    "traceRows": [
      [
        "1",
        "3",
        "3",
        "3"
      ],
      [
        "2",
        "2",
        "4",
        "7"
      ],
      [
        "3",
        "1",
        "3",
        "10 (size=3)"
      ]
    ]
  },
  {
    "id": 116,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "ArrayList · Dynamic Size",
    "focus": "Appending to ArrayList while loop condition re-reads a.size()",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Jmb16 {\n    public static void main(String[] args) {\n        ArrayList<Integer> a = new ArrayList<>();\n        a.add(1); a.add(2); a.add(3);\n\n        for (int i = 0; i < a.size(); i++) {\n            if (a.get(i) % 2 == 1)\n                a.add(a.get(i) * 10);\n        }\n        System.out.println(a);\n    }\n}",
    "options": [
      "[1, 2, 3, 10, 30, 100]",
      "[1, 2, 3, 10]",
      "[1, 2, 3, 10, 30]",
      "Infinite loop"
    ],
    "correctIndex": 2,
    "explanation": "At i=0 (1 is odd), appends 10 -> [1, 2, 3, 10]. At i=1 (2 is even), no append. At i=2 (3 is odd), appends 30 -> [1, 2, 3, 10, 30]. At i=3 and i=4, 10 and 30 are even so no more appends occur and loop exits cleanly. Time complexity: O(n).",
    "traceHeaders": [
      "i",
      "a.get(i)",
      "Odd? Action",
      "ArrayList a"
    ],
    "traceRows": [
      [
        "0",
        "1",
        "yes -> add(10)",
        "[1, 2, 3, 10]"
      ],
      [
        "1",
        "2",
        "no",
        "[1, 2, 3, 10]"
      ],
      [
        "2",
        "3",
        "yes -> add(30)",
        "[1, 2, 3, 10, 30]"
      ],
      [
        "3, 4",
        "10, 30",
        "no (both even)",
        "[1, 2, 3, 10, 30]"
      ]
    ]
  },
  {
    "id": 117,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "LinkedList · Conditional Ends",
    "focus": "Removing from front & conditionally putting at head vs tail",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Jmb17 {\n    public static void main(String[] args) {\n        LinkedList<Integer> l = new LinkedList<>();\n        l.add(1); l.add(2); l.add(3); l.add(4); l.add(5);\n\n        for (int i = 0; i < 3; i++) {\n            int x = l.removeFirst();\n            if (x % 2 == 1) l.addLast(x * 2);\n            else l.addFirst(x);\n        }\n        System.out.println(l);\n    }\n}",
    "options": [
      "[2, 3, 4, 5, 2]",
      "[2, 4, 5, 2, 6]",
      "[4, 5, 2, 6, 2]",
      "[1, 2, 3, 4, 5]"
    ],
    "correctIndex": 0,
    "explanation": "Pass i=0 removes 1 (odd) -> addLast(2) makes [2, 3, 4, 5, 2]. Pass i=1 removes 2 (even) -> addFirst(2) keeps it [2, 3, 4, 5, 2]. Pass i=2 does the same! Final list: [2, 3, 4, 5, 2]. Time complexity: O(1) for 3 fixed passes (O(n) for n passes).",
    "traceHeaders": [
      "i",
      "x = removeFirst()",
      "Branch",
      "LinkedList l"
    ],
    "traceRows": [
      [
        "0",
        "1",
        "odd -> addLast(2)",
        "[2, 3, 4, 5, 2]"
      ],
      [
        "1",
        "2",
        "even -> addFirst(2)",
        "[2, 3, 4, 5, 2]"
      ],
      [
        "2",
        "2",
        "even -> addFirst(2)",
        "[2, 3, 4, 5, 2]"
      ]
    ]
  },
  {
    "id": 118,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "HashMap · Nested Values",
    "focus": "Nested m.values() iteration summing positive differences (y - x)",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Jmb18 {\n    public static void main(String[] args) {\n        HashMap<Integer, Integer> m = new HashMap<>();\n        m.put(1, 1); m.put(2, 2); m.put(3, 3);\n\n        int c = 0;\n        for (int x : m.values()) {\n            for (int y : m.values()) {\n                if (x < y) c += y - x;\n            }\n        }\n        System.out.println(c);\n    }\n}",
    "options": [
      "6",
      "4",
      "8",
      "10"
    ],
    "correctIndex": 1,
    "explanation": "Values are 1, 2, 3 (order-independent). Ordered pairs with x < y are (1, 2) -> +1, (1, 3) -> +2, and (2, 3) -> +1. Total c = 1 + 2 + 1 = 4. Time complexity: O(n²) average; extra space O(1).",
    "traceHeaders": [
      "Pair (x, y) with x < y",
      "y - x",
      "c"
    ],
    "traceRows": [
      [
        "(1, 2)",
        "1",
        "1"
      ],
      [
        "(1, 3)",
        "2",
        "3"
      ],
      [
        "(2, 3)",
        "1",
        "4"
      ]
    ]
  },
  {
    "id": 119,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "Collections · All Five",
    "focus": "Chaining ArrayList -> LinkedList -> ArrayDeque -> HashSet -> HashMap",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Jmb19 {\n    public static void main(String[] args) {\n        ArrayList<Integer> a = new ArrayList<>();\n        a.add(2); a.add(4); a.add(6);\n\n        LinkedList<Integer> l = new LinkedList<>();\n        l.addAll(a);\n        l.removeFirst();\n        l.addLast(8);\n\n        ArrayDeque<Integer> d = new ArrayDeque<>();\n        d.addAll(l);\n        d.push(2);\n\n        HashSet<Integer> s = new HashSet<>(d);\n\n        HashMap<Integer, Integer> m = new HashMap<>();\n        for (int x : s) m.put(x, x * 2);\n\n        int total = 0;\n        for (int x : d) {\n            if (m.containsKey(x)) total += m.get(x);\n        }\n        System.out.println(s.size());\n        System.out.println(total);\n    }\n}",
    "options": [
      "4 and 44",
      "3 and 40",
      "4 and 40",
      "4 and 36"
    ],
    "correctIndex": 2,
    "explanation": "a=[2,4,6] -> l removes 2, adds 8 -> [4,6,8] -> d copies l and pushes 2 -> [2,4,6,8]. Set s has 4 items {2,4,6,8}; Map m stores {2=4, 4=8, 6=12, 8=16}. Summing m.get(x) across d gives 4 + 8 + 12 + 16 = 40. Time complexity: O(n) average and O(n) space.",
    "traceHeaders": [
      "Collection",
      "State"
    ],
    "traceRows": [
      [
        "ArrayList a -> LinkedList l",
        "a=[2,4,6] -> l=[4,6,8]"
      ],
      [
        "ArrayDeque d -> HashSet s",
        "d=[2,4,6,8] -> s={2,4,6,8} (size 4)"
      ],
      [
        "HashMap m & total",
        "m={2=4,4=8,6=12,8=16} -> total=40"
      ]
    ]
  },
  {
    "id": 120,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "ArrayList · Stride Loop",
    "focus": "Counting iterations of outer i++ and inner j += 2 nested loops",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Jmb20 {\n    public static void main(String[] args) {\n        ArrayList<Integer> a = new ArrayList<>();\n        for (int i = 1; i <= 5; i++) a.add(i);\n\n        int checks = 0;\n        for (int i = 0; i < a.size(); i++) {\n            for (int j = 0; j < a.size(); j += 2) {\n                checks++;\n            }\n        }\n        System.out.println(checks);\n    }\n}",
    "options": [
      "10",
      "12",
      "25",
      "15"
    ],
    "correctIndex": 3,
    "explanation": "a.size() is 5. Outer loop runs 5 times (i = 0..4). Inner loop steps j += 2, visiting indices 0, 2, 4 (3 iterations per outer pass). Total checks = 5 × 3 = 15. Time complexity: O(n) × O(n/2) = O(n²); extra space O(1).",
    "traceHeaders": [
      "Outer i",
      "Inner j values",
      "Count per pass",
      "checks"
    ],
    "traceRows": [
      [
        "0",
        "0, 2, 4",
        "3",
        "3"
      ],
      [
        "1",
        "0, 2, 4",
        "3",
        "6"
      ],
      [
        "2, 3, 4",
        "0, 2, 4 (×3)",
        "9",
        "15"
      ]
    ]
  },
  {
    "id": 121,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "ArrayList · Index Shift",
    "focus": "Inserting into ArrayList during forward loop & skipping shifted element",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Exp01 {\n    public static void main(String[] args) {\n        ArrayList<Integer> a = new ArrayList<>();\n        a.add(2); a.add(4); a.add(6);\n\n        for (int i = 0; i < a.size(); i++) {\n            if (i == 1) {\n                a.add(i, a.get(i - 1) + a.get(i));\n            } else if (a.get(i) % 2 == 0) {\n                a.set(i, a.get(i) / 2);\n            }\n        }\n        System.out.println(a);\n    }\n}",
    "options": [
      "[1, 4, 2, 3]",
      "[1, 5, 2, 3]",
      "[2, 5, 2, 3]",
      "[1, 5, 4, 3]"
    ],
    "correctIndex": 1,
    "explanation": "i=0: 2 is even -> set(0, 1) -> [1, 4, 6]. i=1: inserts a.get(0)+a.get(1) = 1+4 = 5 at index 1 -> [1, 5, 4, 6], shifting 4 to index 2! Then i=2 visits 4 -> set(2, 2) -> [1, 5, 2, 6]; i=3 visits 6 -> set(3, 3) -> [1, 5, 2, 3].",
    "traceHeaders": [
      "i",
      "Action",
      "ArrayList a (after)"
    ],
    "traceRows": [
      [
        "0",
        "set(0, 2/2)",
        "[1, 4, 6]"
      ],
      [
        "1",
        "add(1, 1 + 4 = 5)",
        "[1, 5, 4, 6]"
      ],
      [
        "2",
        "set(2, 4/2)",
        "[1, 5, 2, 6]"
      ],
      [
        "3",
        "set(3, 6/2)",
        "[1, 5, 2, 3]"
      ]
    ]
  },
  {
    "id": 122,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "LinkedList · ListIterator",
    "focus": "ListIterator(1) traversal with set(), add(), next(), remove(), addFirst & removeLast",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Exp02 {\n    public static void main(String[] args) {\n        LinkedList<Integer> l = new LinkedList<>();\n        l.add(4); l.add(8); l.add(12); l.add(16);\n\n        ListIterator<Integer> it = l.listIterator(1);\n        int x = it.next();\n        it.set(x + 2);\n        it.add(11);\n        int y = it.next();\n        if (y % 2 == 0) it.remove();\n\n        l.addFirst(2);\n        l.removeLast();\n        System.out.println(l);\n        System.out.println(x + y);\n    }\n}",
    "options": [
      "[2, 4, 10, 11, 16] and 20",
      "[2, 4, 10, 11, 12] and 20",
      "[2, 4, 10, 11] and 20",
      "[2, 4, 10, 11] and 19"
    ],
    "correctIndex": 2,
    "explanation": "listIterator(1) starts before 8. x = it.next() = 8; set(10) updates 8->10; it.add(11) inserts 11 before 12 -> [4, 10, 11, 12, 16]. Next y = it.next() = 12 (even), so it.remove() drops 12 -> [4, 10, 11, 16]. addFirst(2) and removeLast() leave [2, 4, 10, 11], and x + y = 8 + 12 = 20.",
    "traceHeaders": [
      "Operation",
      "x / y",
      "LinkedList l"
    ],
    "traceRows": [
      [
        "x = it.next(); set(x+2); add(11)",
        "x = 8",
        "[4, 10, 11, 12, 16]"
      ],
      [
        "y = it.next(); if even remove()",
        "y = 12",
        "[4, 10, 11, 16]"
      ],
      [
        "addFirst(2); removeLast()",
        "x+y = 20",
        "[2, 4, 10, 11]"
      ]
    ]
  },
  {
    "id": 123,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "ArrayDeque · Stack/Queue",
    "focus": "Interleaving offer, push, pollLast, pop, offerFirst, peek & removeLast",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Exp03 {\n    public static void main(String[] args) {\n        ArrayDeque<Integer> d = new ArrayDeque<>();\n        d.offer(1); d.offer(2); d.offer(3);\n        d.push(0);\n\n        int a = d.pollLast();\n        int b = d.pop();\n        d.offerFirst(a + b);\n        d.offer(4);\n\n        int x = d.peek();\n        int y = d.removeLast();\n        System.out.println(d);\n        System.out.println(x + y);\n    }\n}",
    "options": [
      "[1, 2, 3] and 7",
      "[3, 1, 2] and 13",
      "[1, 2, 4] and 5",
      "[3, 1, 2] and 7"
    ],
    "correctIndex": 3,
    "explanation": "d becomes [0, 1, 2, 3]. pollLast() removes a = 3 and pop() removes b = 0 -> [1, 2]. offerFirst(3) and offer(4) give [3, 1, 2, 4]. peek() sets x = 3, removeLast() pops y = 4 -> [3, 1, 2] and x + y = 7.",
    "traceHeaders": [
      "Step",
      "Extracted",
      "ArrayDeque d"
    ],
    "traceRows": [
      [
        "offer 1,2,3; push 0",
        "—",
        "[0, 1, 2, 3]"
      ],
      [
        "a = pollLast(); b = pop()",
        "a=3, b=0",
        "[1, 2]"
      ],
      [
        "offerFirst(3); offer(4)",
        "—",
        "[3, 1, 2, 4]"
      ],
      [
        "x = peek(); y = removeLast()",
        "x=3, y=4 (sum 7)",
        "[3, 1, 2]"
      ]
    ]
  },
  {
    "id": 124,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "HashSet · retainAll",
    "focus": "Set<Integer> retainAll(), duplicate add(), remove() & contains()",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Exp04 {\n    public static void main(String[] args) {\n        Set<Integer> a = new HashSet<>();\n        Set<Integer> b = new HashSet<>();\n        for (int i = 1; i <= 4; i++) a.add(i);\n        for (int i = 2; i <= 6; i += 2) b.add(i);\n\n        a.retainAll(b);\n        a.add(6);\n        a.remove(2);\n\n        System.out.println(a.size());\n        System.out.println(a.contains(4));\n        System.out.println(a.contains(2));\n        System.out.println(a.contains(6));\n    }\n}",
    "options": [
      "2, true, false, true",
      "3, true, false, true",
      "2, false, false, true",
      "1, true, false, false"
    ],
    "correctIndex": 0,
    "explanation": "a={1,2,3,4} and b={2,4,6}. retainAll keeps {2, 4}; add(6) gives {2, 4, 6}; remove(2) leaves {4, 6}. Output: size 2, contains(4)=true, contains(2)=false, contains(6)=true.",
    "traceHeaders": [
      "Operation",
      "Set a",
      "Set b"
    ],
    "traceRows": [
      [
        "init loops",
        "{1, 2, 3, 4}",
        "{2, 4, 6}"
      ],
      [
        "a.retainAll(b); a.add(6)",
        "{2, 4, 6}",
        "{2, 4, 6}"
      ],
      [
        "a.remove(2)",
        "{4, 6} (size 2)",
        "{2, 4, 6}"
      ]
    ]
  },
  {
    "id": 125,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "HashMap · Mutations",
    "focus": "Dependent HashMap puts, remove(), replace() & summing values()",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Exp05 {\n    public static void main(String[] args) {\n        HashMap<Integer, Integer> m = new HashMap<>();\n        m.put(1, 10); m.put(2, 20); m.put(3, 30);\n\n        int x = m.get(1);\n        m.put(2, x + m.get(3));\n        m.remove(3);\n        m.put(4, m.get(2) - m.get(1));\n        m.replace(1, 10);\n\n        int sum = 0;\n        for (Integer value : m.values()) sum += value;\n\n        System.out.println(m.size());\n        System.out.println(m.get(4));\n        System.out.println(sum);\n    }\n}",
    "options": [
      "3, 20, 50",
      "2, 30, 80",
      "3, 30, 80",
      "3, 40, 90"
    ],
    "correctIndex": 2,
    "explanation": "Key 2 becomes 10 + 30 = 40. Key 3 is removed. Key 4 becomes 40 - 10 = 30. replace(1, 10) keeps key 1 at 10. Map holds {1=10, 2=40, 4=30}: size 3, m.get(4)=30, sum = 10 + 40 + 30 = 80.",
    "traceHeaders": [
      "Step",
      "HashMap m",
      "sum"
    ],
    "traceRows": [
      [
        "init + put(2, 10+30)",
        "{1=10, 2=40, 3=30}",
        "0"
      ],
      [
        "remove(3); put(4, 40-10); replace(1,10)",
        "{1=10, 2=40, 4=30}",
        "0"
      ],
      [
        "sum m.values()",
        "size=3, m[4]=30",
        "10+40+30 = 80"
      ]
    ]
  },
  {
    "id": 126,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "ArrayList · HashSet Sync",
    "focus": "Removing selected list items from HashSet, scaling list & addAll()",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Exp06 {\n    public static void main(String[] args) {\n        ArrayList<Integer> l = new ArrayList<>();\n        HashSet<Integer> s = new HashSet<>();\n        for (int i = 1; i <= 4; i++) { l.add(i); s.add(i); }\n\n        for (int i = 0; i < l.size(); i++) {\n            if (i % 2 == 0) {\n                s.remove(l.get(i));\n                l.set(i, l.get(i) * 10);\n            }\n        }\n        s.addAll(l);\n\n        System.out.println(l);\n        System.out.println(s.size());\n        System.out.println(s.contains(1));\n        System.out.println(s.contains(30));\n    }\n}",
    "options": [
      "[10, 2, 30, 4], 6, true, true",
      "[10, 2, 30, 4], 3, false, true",
      "[1, 20, 3, 40], 4, true, false",
      "[10, 2, 30, 4], 4, false, true"
    ],
    "correctIndex": 3,
    "explanation": "Even indices 0 and 2 hold values 1 and 3: s removes 1 and 3 (leaving {2, 4}), while l scales them to 10 and 30 -> [10, 2, 30, 4]. s.addAll(l) yields {2, 4, 10, 30}: size 4, contains(1)=false, contains(30)=true.",
    "traceHeaders": [
      "Step",
      "ArrayList l",
      "HashSet s"
    ],
    "traceRows": [
      [
        "init",
        "[1, 2, 3, 4]",
        "{1, 2, 3, 4}"
      ],
      [
        "i=0, 2 even",
        "[10, 2, 30, 4]",
        "{2, 4}"
      ],
      [
        "s.addAll(l)",
        "[10, 2, 30, 4]",
        "{2, 4, 10, 30} (size 4)"
      ]
    ]
  },
  {
    "id": 127,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "ArrayList · Parity Count",
    "focus": "Counting upper-triangular pairs with even sum then appending & removing index 1",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Exp07 {\n    public static void main(String[] args) {\n        ArrayList<Integer> a = new ArrayList<>();\n        a.add(1); a.add(2); a.add(3);\n\n        int count = 0;\n        for (int i = 0; i < a.size(); i++) {\n            for (int j = i; j < a.size(); j++) {\n                if ((a.get(i) + a.get(j)) % 2 == 0) count++;\n            }\n        }\n        a.add(count);\n        a.remove(1);\n\n        int total = 0;\n        for (int n : a) total += n;\n\n        System.out.println(count);\n        System.out.println(a);\n        System.out.println(total);\n    }\n}",
    "options": [
      "4, [1, 3, 4], 8",
      "3, [1, 3, 3], 7",
      "4, [1, 3, 4], 7",
      "5, [1, 3, 5], 9"
    ],
    "correctIndex": 0,
    "explanation": "Even-sum index pairs with i <= j are (0,0)->(1+1), (0,2)->(1+3), (1,1)->(2+2), (2,2)->(3+3) -> count = 4. a becomes [1, 2, 3, 4], then remove(1) deletes 2 -> [1, 3, 4], summing to 8.",
    "traceHeaders": [
      "Step",
      "count",
      "ArrayList a"
    ],
    "traceRows": [
      [
        "Even pairs: (1,1),(1,3),(2,2),(3,3)",
        "4",
        "[1, 2, 3]"
      ],
      [
        "a.add(4); a.remove(1)",
        "4",
        "[1, 3, 4], sum=8"
      ]
    ]
  },
  {
    "id": 128,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "Nested ArrayLists",
    "focus": "Mutating rows inside ArrayList<ArrayList<Integer>>",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Exp08 {\n    public static void main(String[] args) {\n        ArrayList<ArrayList<Integer>> matrix = new ArrayList<>();\n        ArrayList<Integer> r1 = new ArrayList<>();\n        ArrayList<Integer> r2 = new ArrayList<>();\n        r1.add(1); r1.add(2);\n        r2.add(3); r2.add(4);\n        matrix.add(r1); matrix.add(r2);\n\n        int sum = 0;\n        for (int i = 0; i < matrix.size(); i++) {\n            for (int j = 0; j < matrix.get(i).size(); j++)\n                sum += matrix.get(i).get(j);\n        }\n        matrix.get(0).add(1, sum);\n        matrix.get(1).set(0, matrix.get(1).get(1));\n\n        System.out.println(matrix);\n        System.out.println(matrix.get(0).size());\n        System.out.println(sum);\n    }\n}",
    "options": [
      "[[1, 2, 10], [3, 4]], 3, 10",
      "[[1, 10, 2], [4, 4]], 3, 10",
      "[[1, 10, 2], [4, 4]], 2, 10",
      "[[1, 10, 2], [3, 4]], 3, 12"
    ],
    "correctIndex": 1,
    "explanation": "Sum of 1+2+3+4 is 10. matrix.get(0).add(1, 10) inserts 10 between 1 and 2 -> [1, 10, 2] (size 3). matrix.get(1).set(0, 4) updates row 1 -> [4, 4].",
    "traceHeaders": [
      "Step",
      "sum",
      "matrix"
    ],
    "traceRows": [
      [
        "Sum all elements",
        "10",
        "[[1, 2], [3, 4]]"
      ],
      [
        "row0.add(1, 10); row1.set(0, 4)",
        "10",
        "[[1, 10, 2], [4, 4]] (row0 size=3)"
      ]
    ]
  },
  {
    "id": 129,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "LinkedList · Reverse Loop",
    "focus": "Reverse removal of multiples of 10 then indexed sum insertion",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Exp09 {\n    public static void main(String[] args) {\n        LinkedList<Integer> l = new LinkedList<>();\n        l.add(5); l.add(10); l.add(15); l.add(20); l.add(25);\n\n        for (int i = l.size() - 1; i >= 0; i--) {\n            if (l.get(i) % 10 == 0) l.remove(i);\n        }\n        l.add(1, l.get(0) + l.get(2));\n\n        System.out.println(l);\n        System.out.println(l.get(2));\n    }\n}",
    "options": [
      "[5, 30, 25] and 25",
      "[5, 15, 30, 25] and 30",
      "[5, 30, 15, 25] and 30",
      "[5, 30, 15, 25] and 15"
    ],
    "correctIndex": 3,
    "explanation": "Reverse loop removes 20 and 10, leaving [5, 15, 25]. l.get(0) + l.get(2) = 5 + 25 = 30. Inserting 30 at index 1 yields [5, 30, 15, 25], pushing 15 to index 2.",
    "traceHeaders": [
      "Step",
      "LinkedList l",
      "l.get(2)"
    ],
    "traceRows": [
      [
        "Remove multiples of 10",
        "[5, 15, 25]",
        "25"
      ],
      [
        "l.add(1, 5 + 25 = 30)",
        "[5, 30, 15, 25]",
        "15"
      ]
    ]
  },
  {
    "id": 130,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "ArrayDeque · Accumulator Loop",
    "focus": "Modifying deque items inside nested loop before re-enqueuing",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Exp10 {\n    public static void main(String[] args) {\n        ArrayDeque<Integer> d = new ArrayDeque<>();\n        d.add(1); d.add(2); d.add(3);\n\n        for (int i = 0; i < 2; i++) {\n            int x = d.pollFirst();\n            for (int j = 0; j <= i; j++) x += j;\n            d.offerLast(x);\n        }\n        System.out.println(d);\n        System.out.println(d.peekFirst());\n        System.out.println(d.peekLast());\n    }\n}",
    "options": [
      "[3, 1, 3], 3, 3",
      "[3, 1, 2], 3, 2",
      "[2, 3, 3], 2, 3",
      "[1, 2, 3], 1, 3"
    ],
    "correctIndex": 0,
    "explanation": "i=0: x = pollFirst() = 1; j=0 adds 0 -> x=1 -> [2, 3, 1]. i=1: x = pollFirst() = 2; j=0..1 adds 0+1 -> x=3 -> [3, 1, 3]. Both peekFirst() and peekLast() return 3.",
    "traceHeaders": [
      "i",
      "x (start -> after inner loop)",
      "ArrayDeque d"
    ],
    "traceRows": [
      [
        "0",
        "1 -> 1 + 0 = 1",
        "[2, 3, 1]"
      ],
      [
        "1",
        "2 -> 2 + 0 + 1 = 3",
        "[3, 1, 3], peekFirst=3, peekLast=3"
      ]
    ]
  },
  {
    "id": 131,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "HashSet · equals & hashCode",
    "focus": "HashSet uniqueness and lookup with custom Employee equals() / hashCode()",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Exp11 {\n    static class Employee {\n        int id;\n        Employee(int id) { this.id = id; }\n        public boolean equals(Object obj) {\n            if (this == obj) return true;\n            if (!(obj instanceof Employee)) return false;\n            Employee e = (Employee) obj;\n            return id == e.id;\n        }\n        public int hashCode() { return id; }\n    }\n\n    public static void main(String[] args) {\n        HashSet<Employee> s = new HashSet<>();\n        s.add(new Employee(10));\n        s.add(new Employee(20));\n        s.add(new Employee(10));\n\n        Employee e = new Employee(20);\n        System.out.println(s.size());\n        System.out.println(s.contains(e));\n\n        s.remove(new Employee(10));\n        s.add(new Employee(30));\n        System.out.println(s.size());\n        System.out.println(s.contains(new Employee(10)));\n    }\n}",
    "options": [
      "3, true, 3, false",
      "2, true, 2, false",
      "2, false, 3, true",
      "3, false, 2, false"
    ],
    "correctIndex": 1,
    "explanation": "Because Employee overrides both hashCode() and equals() by id, the second Employee(10) is treated as a duplicate -> initial size 2. New Employee(20) matches contains() -> true. Removing id 10 and adding id 30 leaves {20, 30}: size 2, contains(10)=false.",
    "traceHeaders": [
      "Step",
      "Employee IDs in s",
      "Output"
    ],
    "traceRows": [
      [
        "add 10, 20, 10",
        "{10, 20}",
        "size=2, contains(20)=true"
      ],
      [
        "remove 10; add 30",
        "{20, 30}",
        "size=2, contains(10)=false"
      ]
    ]
  },
  {
    "id": 132,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "HashMap · Key Snapshot",
    "focus": "Iterating over a copied key ArrayList while mutating the HashMap",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Exp12 {\n    public static void main(String[] args) {\n        HashMap<Integer, String> m = new HashMap<>();\n        m.put(1, \"A\"); m.put(2, \"B\"); m.put(3, \"C\"); m.put(4, \"D\");\n\n        ArrayList<Integer> keys = new ArrayList<>(m.keySet());\n        for (int key : keys) {\n            if (key % 2 == 0) m.remove(key);\n            else m.put(key, m.get(key) + \"X\");\n        }\n\n        System.out.println(m.size());\n        System.out.println(m.get(1));\n        System.out.println(m.get(3));\n        System.out.println(m.containsKey(2));\n    }\n}",
    "options": [
      "4, A, C, true",
      "2, A, C, false",
      "2, AX, CX, false",
      "3, AX, CX, true"
    ],
    "correctIndex": 2,
    "explanation": "Copying m.keySet() into a separate ArrayList prevents ConcurrentModificationException when removing keys from m. Even keys (2, 4) are removed; odd keys become 1=\"AX\" and 3=\"CX\". Final size is 2 and containsKey(2) is false.",
    "traceHeaders": [
      "Snapshot key",
      "Action on m",
      "Map entries remaining"
    ],
    "traceRows": [
      [
        "2, 4 (even)",
        "m.remove(key)",
        "1, 3 remain"
      ],
      [
        "1, 3 (odd)",
        "append \"X\" to value",
        "{1=AX, 3=CX} -> size 2, false"
      ]
    ]
  },
  {
    "id": 133,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "ArrayList · Fail-Fast Trap",
    "focus": "ConcurrentModificationException when structurally modifying list inside for-each",
    "prompt": "What will be the behaviour/output of the code given below?",
    "code": "import java.util.*;\n\npublic class Exp13 {\n    public static void main(String[] args) {\n        ArrayList<Integer> a = new ArrayList<>();\n        a.add(10); a.add(20); a.add(30); a.add(40);\n\n        for (Integer n : a) {\n            if (n == 10) a.remove(Integer.valueOf(30));\n            System.out.println(n);\n        }\n        System.out.println(a);\n    }\n}",
    "options": [
      "Prints 10, then throws ConcurrentModificationException",
      "Prints 10, 20, 40, then [10, 20, 40]",
      "Prints all four values, then [10, 20, 40]",
      "Throws IndexOutOfBoundsException before printing"
    ],
    "correctIndex": 0,
    "explanation": "On iteration 1 (n=10), a.remove(Integer.valueOf(30)) increments a's modCount directly, then System.out.println(n) prints 10. On the next iteration, the hidden for-each Iterator detects expectedModCount != modCount in next() and throws ConcurrentModificationException.",
    "traceHeaders": [
      "Step",
      "modCount vs expectedModCount",
      "Result"
    ],
    "traceRows": [
      [
        "n = 10: a.remove(30)",
        "modCount changes while iterator is open",
        "Prints 10"
      ],
      [
        "Second iterator.next()",
        "modCount mismatch!",
        "Throws ConcurrentModificationException"
      ]
    ]
  },
  {
    "id": 134,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "LinkedList · Iterator State",
    "focus": "Calling it.remove() twice without an intervening it.next() throws IllegalStateException",
    "prompt": "What will be the behaviour/output of the code given below?",
    "code": "import java.util.*;\n\npublic class Exp14 {\n    public static void main(String[] args) {\n        LinkedList<Integer> l = new LinkedList<>();\n        l.add(5); l.add(10); l.add(15);\n\n        Iterator<Integer> it = l.iterator();\n        int x = it.next();\n        it.remove();\n        int y = it.next();\n        it.remove();\n        System.out.println(x + y);\n        it.remove();\n        System.out.println(l);\n    }\n}",
    "options": [
      "Prints 15, then [15]",
      "Prints 15, then throws IllegalStateException",
      "Throws IllegalStateException before printing",
      "Prints 15, then throws ConcurrentModificationException"
    ],
    "correctIndex": 1,
    "explanation": "The first two next()+remove() pairs validly remove 5 (x=5) and 10 (y=10), and x + y prints 15. However, each it.remove() clears the last-returned element; calling it.remove() again without calling it.next() first throws IllegalStateException.",
    "traceHeaders": [
      "Statement",
      "lastRet state",
      "Outcome"
    ],
    "traceRows": [
      [
        "next() -> 5; remove(); next() -> 10; remove()",
        "cleared after 2nd remove()",
        "Prints 15"
      ],
      [
        "3rd it.remove()",
        "no next() called since last remove()",
        "Throws IllegalStateException"
      ]
    ]
  },
  {
    "id": 135,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "ArrayDeque · Null Trap",
    "focus": "ArrayDeque rejects null elements with NullPointerException",
    "prompt": "What will be the behaviour/output of the code given below?",
    "code": "import java.util.*;\n\npublic class Exp15 {\n    public static void main(String[] args) {\n        ArrayDeque<Integer> d = new ArrayDeque<>();\n        d.offer(10);\n        d.offer(20);\n\n        Integer x = d.pollFirst();\n        d.offerLast(x + 5);\n        d.offerFirst(null);\n        System.out.println(d);\n    }\n}",
    "options": [
      "[null, 20, 15]",
      "[20, 15]",
      "Throws NullPointerException at offerFirst(null)",
      "Throws NullPointerException at pollFirst()"
    ],
    "correctIndex": 2,
    "explanation": "ArrayDeque prohibits null elements (because null is used as a sentinel return value by poll()/peek()). pollFirst() succeeds (x=10) and offerLast(15) succeeds ([20, 15]), then offerFirst(null) immediately throws NullPointerException.",
    "traceHeaders": [
      "Statement",
      "ArrayDeque d",
      "Outcome"
    ],
    "traceRows": [
      [
        "offer(10, 20); x=pollFirst(); offerLast(15)",
        "[20, 15]",
        "x = 10"
      ],
      [
        "d.offerFirst(null)",
        "[20, 15]",
        "Throws NullPointerException"
      ]
    ]
  },
  {
    "id": 136,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "HashMap · EntrySet Update",
    "focus": "Mutating odd-key entries via e.setValue() before accumulating sum",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Exp16 {\n    public static void main(String[] args) {\n        HashMap<Integer, Integer> m = new HashMap<>();\n        m.put(1, 2); m.put(2, 3); m.put(3, 4);\n\n        int sum = 0;\n        for (Map.Entry<Integer, Integer> e : m.entrySet()) {\n            if (e.getKey() % 2 != 0) e.setValue(e.getValue() * 2);\n            sum += e.getValue();\n        }\n        System.out.println(m.get(1));\n        System.out.println(m.get(3));\n        System.out.println(sum);\n        System.out.println(m.size());\n    }\n}",
    "options": [
      "2, 4, 9, 3",
      "4, 8, 9, 2",
      "2, 8, 14, 3",
      "4, 8, 15, 3"
    ],
    "correctIndex": 3,
    "explanation": "Keys 1 and 3 are odd, so their values double from 2->4 and 4->8; even key 2 keeps 3. Summing updated values gives 4 + 3 + 8 = 15 across all 3 entries.",
    "traceHeaders": [
      "Key",
      "Odd key? New value",
      "sum contribution"
    ],
    "traceRows": [
      [
        "1",
        "yes: 2 * 2 = 4",
        "+4"
      ],
      [
        "2",
        "no: stays 3",
        "+3"
      ],
      [
        "3",
        "yes: 4 * 2 = 8",
        "+8 -> total 15 (size 3)"
      ]
    ]
  },
  {
    "id": 137,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "Complexity · LinkedList.contains",
    "focus": "Time complexity of nested loops calling O(n) LinkedList.contains()",
    "prompt": "What is the time complexity of the following code (where n is the number of elements; LinkedList search is O(n) and ArrayList get is O(1))?",
    "code": "import java.util.*;\n\npublic class Exp17 {\n    public static void main(String[] args) {\n        int n = 100;\n        ArrayList<Integer> a = new ArrayList<>();\n        LinkedList<Integer> l = new LinkedList<>();\n        for (int i = 0; i < n; i++) { a.add(i); l.add(i); }\n\n        int count = 0;\n        for (int i = 0; i < n; i++) {\n            for (int j = 0; j < n; j++) {\n                if (l.contains(a.get(j))) count++;\n            }\n        }\n        System.out.println(count);\n    }\n}",
    "options": [
      "O(n)",
      "O(n³)",
      "O(n²)",
      "O(log n)"
    ],
    "correctIndex": 1,
    "explanation": "The doubly nested loop executes n² iterations. Each iteration runs a.get(j) in O(1) followed by l.contains(...) which traverses the LinkedList linearly in O(n). Therefore total time is n² × O(n) = O(n³). (Actual printed count for n=100 is 10000.)",
    "traceHeaders": [
      "Loop Level",
      "Operation",
      "Cost"
    ],
    "traceRows": [
      [
        "Setup loop (0..n-1)",
        "a.add, l.add",
        "O(n)"
      ],
      [
        "Outer × Inner (n × n)",
        "a.get(j) = O(1), l.contains() = O(n)",
        "O(n²) × O(n) = O(n³)"
      ]
    ]
  },
  {
    "id": 138,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "Complexity · LinkedList.get",
    "focus": "Time complexity of nested indexed LinkedList.get(j) loop",
    "prompt": "What is the time complexity of the following code (where n is the number of elements and LinkedList indexed access is O(n))?",
    "code": "import java.util.*;\n\npublic class Exp18 {\n    public static void main(String[] args) {\n        int n = 100;\n        LinkedList<Integer> l = new LinkedList<>();\n        for (int i = 0; i < n; i++) l.add(i);\n\n        int total = 0;\n        for (int i = 0; i < n; i++) {\n            for (int j = 0; j < n; j++) {\n                total += l.get(j);\n            }\n        }\n        System.out.println(total);\n    }\n}",
    "options": [
      "O(n²)",
      "O(n log n)",
      "O(n³)",
      "O(n)"
    ],
    "correctIndex": 2,
    "explanation": "The nested loops execute n² times, and calling l.get(j) on a LinkedList traverses from an end in O(n) average/worst time -> O(n³) overall. Replacing it with an iterator/enhanced-for reduces total time to O(n²). (Printed total for n=100 is 495000.)",
    "traceHeaders": [
      "Component",
      "Per-call cost",
      "Total over n² pairs"
    ],
    "traceRows": [
      [
        "l.get(j) on LinkedList",
        "O(n)",
        "O(n²) × O(n) = O(n³)"
      ]
    ]
  },
  {
    "id": 139,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "Complexity · HashSet",
    "focus": "Average-case time complexity of O(1) HashSet.contains inside nested loop",
    "prompt": "What is the average-case time complexity of the following code (where n is the number of elements and HashSet basic operations are O(1) on average)?",
    "code": "import java.util.*;\n\npublic class Exp19 {\n    public static void main(String[] args) {\n        int n = 100;\n        HashSet<Integer> s = new HashSet<>();\n        for (int i = 0; i < n; i++) s.add(i);\n\n        int count = 0;\n        for (int i = 0; i < n; i++) {\n            for (int j = 0; j < n; j++) {\n                if (s.contains(i + j)) count++;\n            }\n        }\n        System.out.println(count);\n    }\n}",
    "options": [
      "O(n)",
      "O(n log n)",
      "O(n³)",
      "O(n²)"
    ],
    "correctIndex": 3,
    "explanation": "Two nested loops perform n² iterations, and HashSet.contains(i + j) runs in O(1) average time. Total average-case time is O(n²) × O(1) = O(n²). (Actual printed count for n=100 is 5050.)",
    "traceHeaders": [
      "Component",
      "Average cost",
      "Combined complexity"
    ],
    "traceRows": [
      [
        "Two n-step loops",
        "n² iterations",
        "O(n²)"
      ],
      [
        "s.contains(i + j)",
        "O(1) average",
        "O(n²) total"
      ]
    ]
  },
  {
    "id": 140,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "Complexity · remove(0)",
    "focus": "Cumulative shifting cost when repeatedly calling ArrayList.remove(0)",
    "prompt": "What is the time complexity of the following code (where n is the number of elements)?",
    "code": "import java.util.*;\n\npublic class Exp20 {\n    public static void main(String[] args) {\n        int n = 100;\n        ArrayList<Integer> a = new ArrayList<>();\n        for (int i = 0; i < n; i++) a.add(i);\n\n        int total = 0;\n        while (!a.isEmpty()) {\n            total += a.remove(0);\n        }\n        System.out.println(total);\n    }\n}",
    "options": [
      "O(n²)",
      "O(n)",
      "O(n log n)",
      "O(n³)"
    ],
    "correctIndex": 0,
    "explanation": "Removing index 0 shifts all remaining elements left by 1: (n-1) + (n-2) + ... + 1 = n(n-1)/2 shifts -> O(n²) total time. (Using ArrayDeque.pollFirst() would make it O(n). Printed total for n=100 is 4950.)",
    "traceHeaders": [
      "Operation",
      "Shifts per step",
      "Total"
    ],
    "traceRows": [
      [
        "while (!a.isEmpty()) a.remove(0)",
        "(n-1) + (n-2) + ... + 1",
        "O(n²)"
      ]
    ]
  },
  {
    "id": 141,
    "level": "Intermediate",
    "topic": "collections",
    "topicLabel": "ArrayList · Iterator + Insert",
    "focus": "Removing evens with Iterator, updating with set(), and inserting at index 1",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Var01 {\n    public static void main(String[] args) {\n        ArrayList<Integer> a = new ArrayList<>();\n        a.add(7); a.add(4); a.add(9); a.add(2); a.add(5);\n\n        Iterator<Integer> it = a.iterator();\n        while (it.hasNext()) {\n            if (it.next() % 2 == 0)\n                it.remove();\n        }\n\n        a.set(1, a.get(0) + a.get(2));\n        a.add(1, 8);\n        System.out.println(a);\n    }\n}",
    "options": [
      "[7, 12, 8, 5]",
      "[7, 8, 9, 5]",
      "[7, 8, 12, 5]",
      "[7, 12, 5, 8]"
    ],
    "correctIndex": 2,
    "explanation": "Iterator removes evens 4 and 2, leaving [7, 9, 5]. a.set(1, 7 + 5) changes index 1 to 12 -> [7, 12, 5]. Inserting 8 at index 1 yields [7, 8, 12, 5]. Time complexity: O(n) for fixed removals (O(n²) worst case).",
    "traceHeaders": [
      "Step",
      "ArrayList a"
    ],
    "traceRows": [
      [
        "Iterator removes 4, 2",
        "[7, 9, 5]"
      ],
      [
        "a.set(1, 7 + 5); a.add(1, 8)",
        "[7, 8, 12, 5]"
      ]
    ]
  },
  {
    "id": 142,
    "level": "Intermediate",
    "topic": "collections",
    "topicLabel": "ArrayList · Sort & BinarySearch",
    "focus": "Collections.sort(), Collections.binarySearch(), and Collections.reverse()",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Var02 {\n    public static void main(String[] args) {\n        ArrayList<Integer> a = new ArrayList<>();\n        a.add(14); a.add(3); a.add(9); a.add(7); a.add(11);\n\n        Collections.sort(a);\n        int index = Collections.binarySearch(a, 9);\n        Collections.reverse(a);\n\n        System.out.println(index);\n        System.out.println(a);\n    }\n}",
    "options": [
      "3 and [3, 7, 9, 11, 14]",
      "2 and [3, 7, 9, 11, 14]",
      "1 and [14, 11, 9, 7, 3]",
      "2 and [14, 11, 9, 7, 3]"
    ],
    "correctIndex": 3,
    "explanation": "Sorting produces [3, 7, 9, 11, 14], where 9 is at index 2. Calling Collections.reverse(a) reverses the list to [14, 11, 9, 7, 3]. Time complexity: O(n log n) overall (sort O(n log n), binarySearch O(log n), reverse O(n)).",
    "traceHeaders": [
      "Operation",
      "index",
      "ArrayList a"
    ],
    "traceRows": [
      [
        "Collections.sort(a)",
        "—",
        "[3, 7, 9, 11, 14]"
      ],
      [
        "binarySearch(a, 9); reverse(a)",
        "2",
        "[14, 11, 9, 7, 3]"
      ]
    ]
  },
  {
    "id": 143,
    "level": "Intermediate",
    "topic": "collections",
    "topicLabel": "ArrayList · retainAll",
    "focus": "ArrayList.retainAll(b), add(0, 20), Integer.valueOf removal & contains()",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Var03 {\n    public static void main(String[] args) {\n        ArrayList<Integer> a = new ArrayList<>();\n        a.add(2); a.add(4); a.add(6); a.add(8); a.add(10);\n\n        ArrayList<Integer> b = new ArrayList<>();\n        b.add(4); b.add(8); b.add(12);\n\n        a.retainAll(b);\n        a.add(0, 20);\n        a.remove(Integer.valueOf(8));\n\n        System.out.println(a);\n        System.out.println(a.contains(4));\n    }\n}",
    "options": [
      "[20, 4] and true",
      "[4, 8, 20] and true",
      "[20, 8] and false",
      "[4, 20] and false"
    ],
    "correctIndex": 0,
    "explanation": "retainAll(b) keeps 4 and 8 -> [4, 8]. add(0, 20) makes it [20, 4, 8]. remove(Integer.valueOf(8)) removes value 8 -> [20, 4], and contains(4) is true. Time complexity: retainAll with ArrayList is O(nm) worst case.",
    "traceHeaders": [
      "Operation",
      "ArrayList a"
    ],
    "traceRows": [
      [
        "a.retainAll(b)",
        "[4, 8]"
      ],
      [
        "a.add(0, 20); a.remove(Integer.valueOf(8))",
        "[20, 4] (contains(4)=true)"
      ]
    ]
  },
  {
    "id": 144,
    "level": "Intermediate",
    "topic": "collections",
    "topicLabel": "LinkedList · ListIterator",
    "focus": "Forward ListIterator traversal with add(), set() & remove()",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Var04 {\n    public static void main(String[] args) {\n        LinkedList<Integer> l = new LinkedList<>();\n        l.add(10); l.add(20); l.add(30);\n\n        ListIterator<Integer> it = l.listIterator();\n        it.next();\n        it.add(15);\n        int x = it.next();\n        it.set(x + 5);\n        it.next();\n        it.remove();\n\n        System.out.println(l);\n    }\n}",
    "options": [
      "[10, 15, 20, 30]",
      "[10, 15, 25]",
      "[15, 10, 25]",
      "[10, 25, 30]"
    ],
    "correctIndex": 1,
    "explanation": "First next() skips 10; add(15) inserts 15 between 10 and 20 -> [10, 15, 20, 30]. Second next() returns x=20 and set(25) updates it -> [10, 15, 25, 30]. Third next() returns 30 and remove() deletes it -> [10, 15, 25]. Time complexity: O(n).",
    "traceHeaders": [
      "Call",
      "Returned / Effect",
      "LinkedList l"
    ],
    "traceRows": [
      [
        "it.next(); it.add(15)",
        "10 passed; 15 inserted",
        "[10, 15, 20, 30]"
      ],
      [
        "x = it.next(); it.set(x + 5)",
        "x = 20 -> 25",
        "[10, 15, 25, 30]"
      ],
      [
        "it.next(); it.remove()",
        "30 removed",
        "[10, 15, 25]"
      ]
    ]
  },
  {
    "id": 145,
    "level": "Intermediate",
    "topic": "collections",
    "topicLabel": "LinkedList · Queue & Deque",
    "focus": "Combining offer, addFirst, offerLast, poll, indexed add & peekLast",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Var05 {\n    public static void main(String[] args) {\n        LinkedList<String> q = new LinkedList<>();\n        q.offer(\"A\");\n        q.offer(\"B\");\n        q.addFirst(\"X\");\n        q.offerLast(\"C\");\n\n        String p = q.poll();\n        q.add(1, \"Y\");\n        String r = q.peekLast();\n\n        System.out.println(p);\n        System.out.println(r);\n        System.out.println(q);\n    }\n}",
    "options": [
      "A, C, [X, Y, B, C]",
      "X, B, [A, Y, B, C]",
      "X, C, [Y, A, B, C]",
      "X, C, [A, Y, B, C]"
    ],
    "correctIndex": 3,
    "explanation": "q starts as [X, A, B, C]. poll() removes front p = \"X\", leaving [A, B, C]. add(1, \"Y\") inserts \"Y\" at index 1 -> [A, Y, B, C]. peekLast() returns r = \"C\". Time complexity: O(n) due to add(index, value).",
    "traceHeaders": [
      "Step",
      "p / r",
      "LinkedList q"
    ],
    "traceRows": [
      [
        "offer A, B; addFirst X; offerLast C",
        "—",
        "[X, A, B, C]"
      ],
      [
        "p = q.poll(); q.add(1, \"Y\")",
        "p = \"X\"",
        "[A, Y, B, C]"
      ],
      [
        "r = q.peekLast()",
        "r = \"C\"",
        "[A, Y, B, C]"
      ]
    ]
  },
  {
    "id": 146,
    "level": "Intermediate",
    "topic": "collections",
    "topicLabel": "LinkedList · indexOf",
    "focus": "Using indexOf() and lastIndexOf() followed by remove(index)",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Var06 {\n    public static void main(String[] args) {\n        LinkedList<String> l = new LinkedList<>();\n        l.add(\"red\"); l.add(\"blue\"); l.add(\"red\");\n        l.add(\"green\"); l.add(\"blue\");\n\n        int x = l.indexOf(\"blue\");\n        int y = l.lastIndexOf(\"red\");\n        l.remove(x);\n\n        System.out.println(x + \" \" + y);\n        System.out.println(l);\n    }\n}",
    "options": [
      "1 2 and [red, red, green, blue]",
      "1 2 and [red, blue, red, green]",
      "4 2 and [red, blue, red, green]",
      "1 0 and [red, red, green, blue]"
    ],
    "correctIndex": 0,
    "explanation": "First \"blue\" is at x = 1; last \"red\" is at y = 2. Then l.remove(1) removes the element at index 1 (\"blue\"), leaving [red, red, green, blue]. Time complexity: O(n).",
    "traceHeaders": [
      "Step",
      "x / y",
      "LinkedList l"
    ],
    "traceRows": [
      [
        "x = indexOf(\"blue\"); y = lastIndexOf(\"red\")",
        "x=1, y=2",
        "[red, blue, red, green, blue]"
      ],
      [
        "l.remove(1)",
        "1 2",
        "[red, red, green, blue]"
      ]
    ]
  },
  {
    "id": 147,
    "level": "Intermediate",
    "topic": "collections",
    "topicLabel": "ArrayDeque · Stack",
    "focus": "Stack push/pop paired with offerLast/pollFirst & peek()",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Var07 {\n    public static void main(String[] args) {\n        ArrayDeque<Integer> d = new ArrayDeque<>();\n        d.push(10);\n        d.push(20);\n        d.offerLast(30);\n\n        int a = d.pop();\n        int b = d.pollFirst();\n        d.push(a + b);\n\n        System.out.println(d);\n        System.out.println(d.peek());\n    }\n}",
    "options": [
      "[30, 10] and 30",
      "[30, 30] and 30",
      "[30, 20] and 30",
      "[10, 30] and 10"
    ],
    "correctIndex": 1,
    "explanation": "push(10), push(20) puts [20, 10]; offerLast(30) appends -> [20, 10, 30]. pop() gives a=20, pollFirst() gives b=10, leaving [30]. push(20 + 10) makes [30, 30], and peek() returns 30. Time complexity: O(1).",
    "traceHeaders": [
      "Step",
      "a / b",
      "ArrayDeque d"
    ],
    "traceRows": [
      [
        "push 10, 20; offerLast 30",
        "—",
        "[20, 10, 30]"
      ],
      [
        "a = pop(); b = pollFirst()",
        "a=20, b=10",
        "[30]"
      ],
      [
        "push(30)",
        "—",
        "[30, 30], peek=30"
      ]
    ]
  },
  {
    "id": 148,
    "level": "Intermediate",
    "topic": "collections",
    "topicLabel": "ArrayDeque · Rotation",
    "focus": "Left-rotating an ArrayDeque three times via removeFirst() & addLast()",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Var08 {\n    public static void main(String[] args) {\n        ArrayDeque<Integer> d = new ArrayDeque<>();\n        d.add(1); d.add(2); d.add(3); d.add(4);\n\n        for (int i = 0; i < 3; i++) {\n            d.addLast(d.removeFirst());\n        }\n        System.out.println(d);\n    }\n}",
    "options": [
      "[2, 3, 4, 1]",
      "[3, 4, 1, 2]",
      "[4, 1, 2, 3]",
      "[1, 2, 3, 4]"
    ],
    "correctIndex": 2,
    "explanation": "Each iteration moves the head to the tail: i=0 -> [2,3,4,1]; i=1 -> [3,4,1,2]; i=2 -> [4,1,2,3]. Time complexity: O(1) per rotation (O(k) for k rotations).",
    "traceHeaders": [
      "i",
      "Moved item",
      "ArrayDeque d"
    ],
    "traceRows": [
      [
        "0",
        "1 -> rear",
        "[2, 3, 4, 1]"
      ],
      [
        "1",
        "2 -> rear",
        "[3, 4, 1, 2]"
      ],
      [
        "2",
        "3 -> rear",
        "[4, 1, 2, 3]"
      ]
    ]
  },
  {
    "id": 149,
    "level": "Intermediate",
    "topic": "collections",
    "topicLabel": "ArrayDeque · Peek vs Poll",
    "focus": "Distinguishing non-removing peek()/peekLast() from removing poll()",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Var09 {\n    public static void main(String[] args) {\n        ArrayDeque<String> d = new ArrayDeque<>();\n        d.offer(\"P\");\n        d.offer(\"Q\");\n        d.offer(\"R\");\n\n        String a = d.peek();\n        String b = d.poll();\n        String c = d.peekLast();\n\n        System.out.println(a + \" \" + b + \" \" + c);\n        System.out.println(d.size());\n    }\n}",
    "options": [
      "P P R and 2",
      "P Q R and 2",
      "Q P R and 2",
      "P Q Q and 3"
    ],
    "correctIndex": 0,
    "explanation": "peek() returns \"P\" without removing it. poll() then removes and returns \"P\", leaving [Q, R] (size 2). peekLast() returns \"R\". Output: P P R and 2. Time complexity: O(1).",
    "traceHeaders": [
      "Call",
      "Value",
      "ArrayDeque d"
    ],
    "traceRows": [
      [
        "a = d.peek()",
        "\"P\"",
        "[P, Q, R]"
      ],
      [
        "b = d.poll()",
        "\"P\"",
        "[Q, R] (size 2)"
      ],
      [
        "c = d.peekLast()",
        "\"R\"",
        "[Q, R] -> \"P P R\" & 2"
      ]
    ]
  },
  {
    "id": 150,
    "level": "Intermediate",
    "topic": "collections",
    "topicLabel": "HashSet · removeAll & add",
    "focus": "HashSet removeAll(r) followed by repeated add(4) & contains()",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Var10 {\n    public static void main(String[] args) {\n        HashSet<Integer> s = new HashSet<>();\n        s.add(1); s.add(2); s.add(3); s.add(4); s.add(5);\n\n        HashSet<Integer> r = new HashSet<>();\n        r.add(2); r.add(4); r.add(8);\n\n        s.removeAll(r);\n        s.add(4);\n        s.add(4);\n\n        System.out.println(s.size());\n        System.out.println(s.contains(2) + \" \" + s.contains(4));\n    }\n}",
    "options": [
      "3 and false true",
      "4 and false true",
      "4 and true true",
      "5 and false true"
    ],
    "correctIndex": 1,
    "explanation": "removeAll(r) removes 2 and 4 -> {1, 3, 5}. Adding 4 restores {1, 3, 4, 5} (size 4); adding 4 again is a no-op. contains(2) is false, contains(4) is true. Time complexity: O(n) average.",
    "traceHeaders": [
      "Step",
      "HashSet s"
    ],
    "traceRows": [
      [
        "s.removeAll(r)",
        "{1, 3, 5}"
      ],
      [
        "s.add(4); s.add(4)",
        "{1, 3, 4, 5} (size 4, false true)"
      ]
    ]
  },
  {
    "id": 151,
    "level": "Intermediate",
    "topic": "collections",
    "topicLabel": "HashSet · Iterator Remove",
    "focus": "Order-independent removal of length-3 strings via HashSet iterator",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Var11 {\n    public static void main(String[] args) {\n        HashSet<String> s = new HashSet<>();\n        s.add(\"cat\"); s.add(\"horse\"); s.add(\"dog\"); s.add(\"ox\");\n\n        int removed = 0;\n        Iterator<String> it = s.iterator();\n        while (it.hasNext()) {\n            if (it.next().length() == 3) {\n                it.remove();\n                removed++;\n            }\n        }\n\n        System.out.println(removed);\n        System.out.println(s.size());\n        System.out.println(s.contains(\"horse\"));\n    }\n}",
    "options": [
      "3, 1, true",
      "2, 2, false",
      "2, 2, true",
      "1, 3, true"
    ],
    "correctIndex": 2,
    "explanation": "Only \"cat\" and \"dog\" have length 3, so both are removed (removed=2), leaving {\"horse\", \"ox\"} (size 2). s.contains(\"horse\") is true. Time complexity: O(n) average.",
    "traceHeaders": [
      "Condition",
      "Affected items",
      "Result"
    ],
    "traceRows": [
      [
        "length == 3",
        "\"cat\", \"dog\" removed",
        "removed=2"
      ],
      [
        "Remaining set",
        "{\"horse\", \"ox\"}",
        "size=2, contains(\"horse\")=true"
      ]
    ]
  },
  {
    "id": 152,
    "level": "Intermediate",
    "topic": "collections",
    "topicLabel": "HashSet · Equality",
    "focus": "Set.equals() and Set.containsAll() regardless of insertion order",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Var12 {\n    public static void main(String[] args) {\n        HashSet<Integer> a = new HashSet<>();\n        a.add(4); a.add(7); a.add(4); a.add(9);\n\n        HashSet<Integer> b = new HashSet<>();\n        b.add(9); b.add(7); b.add(4);\n\n        System.out.println(a.size());\n        System.out.println(a.equals(b));\n        System.out.println(a.containsAll(b));\n    }\n}",
    "options": [
      "4, false, true",
      "3, false, false",
      "4, true, false",
      "3, true, true"
    ],
    "correctIndex": 3,
    "explanation": "Duplicate 4 is ignored so a holds {4, 7, 9} (size 3). Two sets are equal if they contain the exact same elements regardless of insertion order, so both equals(b) and containsAll(b) return true. Time complexity: O(n) average.",
    "traceHeaders": [
      "Set a",
      "Set b",
      "Comparisons"
    ],
    "traceRows": [
      [
        "{4, 7, 9}",
        "{9, 7, 4}",
        "a.size()=3, equals=true, containsAll=true"
      ]
    ]
  },
  {
    "id": 153,
    "level": "Intermediate",
    "topic": "collections",
    "topicLabel": "HashMap · getOrDefault",
    "focus": "Word frequency counting with getOrDefault(w, 0) + 1",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Var13 {\n    public static void main(String[] args) {\n        HashMap<String, Integer> m = new HashMap<>();\n        String[] words = {\"java\", \"sql\", \"java\", \"api\", \"sql\", \"java\"};\n\n        for (String w : words) {\n            m.put(w, m.getOrDefault(w, 0) + 1);\n        }\n\n        System.out.println(m.size());\n        System.out.println(m.get(\"java\"));\n        System.out.println(m.get(\"sql\"));\n    }\n}",
    "options": [
      "3, 2, 2",
      "3, 3, 2",
      "4, 3, 2",
      "3, 3, 3"
    ],
    "correctIndex": 1,
    "explanation": "Counts are {java=3, sql=2, api=1}. There are 3 distinct words (m.size()=3), \"java\" appears 3 times, and \"sql\" appears 2 times. Time complexity: O(n) average time and O(k) space.",
    "traceHeaders": [
      "Word",
      "Updated count",
      "Map state"
    ],
    "traceRows": [
      [
        "\"java\" (×3)",
        "3",
        "java=3"
      ],
      [
        "\"sql\" (×2)",
        "2",
        "sql=2"
      ],
      [
        "\"api\" (×1)",
        "1",
        "size=3 -> 3, 3, 2"
      ]
    ]
  },
  {
    "id": 154,
    "level": "Intermediate",
    "topic": "collections",
    "topicLabel": "HashMap · replace & remove",
    "focus": "HashMap replace(), remove(), getOrDefault() concatenation & containsKey()",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Var14 {\n    public static void main(String[] args) {\n        HashMap<Integer, String> m = new HashMap<>();\n        m.put(1, \"one\");\n        m.put(2, \"two\");\n        m.put(3, \"three\");\n\n        m.replace(2, \"TWO\");\n        m.remove(1);\n        m.put(4, m.getOrDefault(2, \"x\") + \"!\");\n\n        System.out.println(m.size());\n        System.out.println(m.get(4));\n        System.out.println(m.containsKey(1));\n    }\n}",
    "options": [
      "2, TWO!, false",
      "3, two!, true",
      "3, TWO!, false",
      "2, two!, false"
    ],
    "correctIndex": 2,
    "explanation": "Key 2 becomes \"TWO\"; key 1 is removed; key 4 receives \"TWO\" + \"!\" = \"TWO!\". Remaining keys {2, 3, 4} have size 3, m.get(4)=\"TWO!\", and containsKey(1)=false. Time complexity: O(1) average.",
    "traceHeaders": [
      "Step",
      "HashMap m"
    ],
    "traceRows": [
      [
        "replace(2, \"TWO\"); remove(1)",
        "{2=TWO, 3=three}"
      ],
      [
        "put(4, m.getOrDefault(2,\"x\") + \"!\")",
        "{2=TWO, 3=three, 4=TWO!} (3, TWO!, false)"
      ]
    ]
  },
  {
    "id": 155,
    "level": "Intermediate",
    "topic": "collections",
    "topicLabel": "HashMap · Entry Mutation",
    "focus": "Updating matching Map.Entry with setValue() and summing m.values()",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Var15 {\n    public static void main(String[] args) {\n        HashMap<String, Integer> m = new HashMap<>();\n        m.put(\"A\", 5);\n        m.put(\"B\", 8);\n        m.put(\"C\", 3);\n\n        for (Map.Entry<String, Integer> e : m.entrySet()) {\n            if (e.getKey().equals(\"B\"))\n                e.setValue(e.getValue() + 4);\n        }\n        int sum = 0;\n        for (Integer v : m.values()) sum += v;\n\n        System.out.println(m.get(\"B\"));\n        System.out.println(sum);\n    }\n}",
    "options": [
      "8 and 16",
      "12 and 16",
      "8 and 20",
      "12 and 20"
    ],
    "correctIndex": 3,
    "explanation": "Key \"B\" updates from 8 to 8 + 4 = 12. Summing m.values() adds 5 + 12 + 3 = 20. Time complexity: O(n) average.",
    "traceHeaders": [
      "Operation",
      "Map entries",
      "Output"
    ],
    "traceRows": [
      [
        "Initial put",
        "{A=5, B=8, C=3}",
        "—"
      ],
      [
        "entrySet update on B (+4)",
        "{A=5, B=12, C=3}",
        "B=12, sum=20"
      ]
    ]
  },
  {
    "id": 156,
    "level": "Intermediate",
    "topic": "collections",
    "topicLabel": "HashMap · keySet.remove",
    "focus": "Removing Map entries through backed keySet() view & overwrite via put()",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Var16 {\n    public static void main(String[] args) {\n        HashMap<Integer, String> m = new HashMap<>();\n        m.put(10, \"A\");\n        m.put(20, \"B\");\n        m.put(30, \"C\");\n        m.put(40, \"D\");\n\n        m.keySet().remove(20);\n        m.keySet().remove(50);\n        m.put(30, \"Z\");\n\n        System.out.println(m.size());\n        System.out.println(m.get(20));\n        System.out.println(m.get(30));\n    }\n}",
    "options": [
      "3, null, Z",
      "4, null, C",
      "3, B, Z",
      "2, null, Z"
    ],
    "correctIndex": 0,
    "explanation": "m.keySet() is backed by m, so remove(20) deletes key 20 from the map (remove(50) does nothing). m.put(30, \"Z\") updates key 30 in place. Map has 3 entries, m.get(20) is null, and m.get(30) is \"Z\". Time complexity: O(1) average.",
    "traceHeaders": [
      "Operation",
      "HashMap m"
    ],
    "traceRows": [
      [
        "m.keySet().remove(20); remove(50)",
        "{10=A, 30=C, 40=D}"
      ],
      [
        "m.put(30, \"Z\")",
        "{10=A, 30=Z, 40=D} -> 3, null, Z"
      ]
    ]
  },
  {
    "id": 157,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "Collections · List-Linked-Deque",
    "focus": "Converting ArrayList -> LinkedList -> ArrayDeque with head/tail ops",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Var17 {\n    public static void main(String[] args) {\n        ArrayList<Integer> a = new ArrayList<>();\n        a.add(3); a.add(6); a.add(9);\n\n        LinkedList<Integer> l = new LinkedList<>(a);\n        l.removeFirst();\n        l.addLast(12);\n\n        ArrayDeque<Integer> d = new ArrayDeque<>(l);\n        d.push(3);\n        d.pollLast();\n\n        System.out.println(l);\n        System.out.println(d);\n    }\n}",
    "options": [
      "[3, 6, 9] and [3, 6, 9]",
      "[6, 9, 12] and [3, 6, 9, 12]",
      "[6, 9, 12] and [3, 6, 9]",
      "[6, 9, 12] and [6, 9, 3]"
    ],
    "correctIndex": 2,
    "explanation": "l copies [3, 6, 9], removes 3 and appends 12 -> [6, 9, 12]. d copies l, pushes 3 at front -> [3, 6, 9, 12], then pollLast() removes 12 -> [3, 6, 9]. Time complexity: O(n) overall and O(n) space.",
    "traceHeaders": [
      "Collection",
      "State"
    ],
    "traceRows": [
      [
        "LinkedList l",
        "copy [3,6,9] -> removeFirst -> addLast(12) -> [6, 9, 12]"
      ],
      [
        "ArrayDeque d",
        "copy l -> push(3) -> pollLast() -> [3, 6, 9]"
      ]
    ]
  },
  {
    "id": 158,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "Collections · Set & Map Lookup",
    "focus": "Deduplicating list into HashSet, squaring into HashMap & filtering original list",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Var18 {\n    public static void main(String[] args) {\n        ArrayList<Integer> a = new ArrayList<>();\n        a.add(2); a.add(2); a.add(5); a.add(7); a.add(5);\n\n        HashSet<Integer> s = new HashSet<>(a);\n        HashMap<Integer, Integer> m = new HashMap<>();\n        for (Integer x : s) m.put(x, x * x);\n\n        int total = 0;\n        for (Integer x : a) {\n            if (s.contains(x) && x > 3)\n                total += m.get(x);\n        }\n        System.out.println(s.size());\n        System.out.println(total);\n    }\n}",
    "options": [
      "3 and 74",
      "5 and 99",
      "3 and 123",
      "3 and 99"
    ],
    "correctIndex": 3,
    "explanation": "s deduplicates a to {2, 5, 7} (size 3). m maps {2=4, 5=25, 7=49}. Scanning all 5 elements of a (2, 2, 5, 7, 5), values > 3 are 5, 7, 5 -> 25 + 49 + 25 = 99. Time complexity: O(n) average and O(n) space.",
    "traceHeaders": [
      "Structure / Element",
      "Value added",
      "total"
    ],
    "traceRows": [
      [
        "HashSet s / HashMap m",
        "s={2,5,7} (size 3); m={2=4,5=25,7=49}",
        "0"
      ],
      [
        "Loop over a: x=2,2",
        "x <= 3 skipped",
        "0"
      ],
      [
        "Loop over a: x=5,7,5",
        "25 + 49 + 25",
        "99"
      ]
    ]
  },
  {
    "id": 159,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "Collections · Sort, Set & Map",
    "focus": "Collections.sort(), deduplicating via HashSet & parity classification in HashMap",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Var19 {\n    public static void main(String[] args) {\n        ArrayList<Integer> a = new ArrayList<>();\n        a.add(8); a.add(3); a.add(5); a.add(3);\n\n        Collections.sort(a);\n        HashSet<Integer> s = new HashSet<>(a);\n        HashMap<Integer, String> m = new HashMap<>();\n\n        for (Integer x : s) {\n            m.put(x, x % 2 == 0 ? \"even\" : \"odd\");\n        }\n        System.out.println(a);\n        System.out.println(s.size());\n        System.out.println(m.get(5));\n    }\n}",
    "options": [
      "[3, 3, 5, 8], 3, odd",
      "[8, 5, 3, 3], 3, odd",
      "[3, 5, 8], 4, even",
      "[3, 3, 5, 8], 4, odd"
    ],
    "correctIndex": 0,
    "explanation": "Sorting a gives [3, 3, 5, 8] (both 3s stay in a). HashSet s removes the duplicate 3 -> {3, 5, 8} (size 3). Since 5 is odd, m.get(5) returns \"odd\". Time complexity: O(n log n) due to sorting.",
    "traceHeaders": [
      "Step",
      "State"
    ],
    "traceRows": [
      [
        "Collections.sort(a)",
        "a = [3, 3, 5, 8]"
      ],
      [
        "HashSet s & HashMap m",
        "s={3, 5, 8} (size 3); m.get(5)=\"odd\""
      ]
    ]
  },
  {
    "id": 160,
    "level": "Advanced",
    "topic": "collections",
    "topicLabel": "Complexity · List vs LinkedList",
    "focus": "Equality of 0..999 sums & O(n) vs O(n²) indexed traversal difference",
    "prompt": "What will be the output of the code given below?",
    "code": "import java.util.*;\n\npublic class Var20 {\n    public static void main(String[] args) {\n        ArrayList<Integer> a = new ArrayList<>();\n        LinkedList<Integer> l = new LinkedList<>();\n        for (int i = 0; i < 1000; i++) {\n            a.add(i);\n            l.add(i);\n        }\n\n        int x = 0;\n        for (int i = 0; i < a.size(); i++)\n            x += a.get(i);\n\n        int y = 0;\n        for (int i = 0; i < l.size(); i++)\n            y += l.get(i);\n\n        System.out.println(x == y);\n        System.out.println(x);\n    }\n}",
    "options": [
      "false and 499500",
      "true and 499500",
      "true and 500500",
      "false and 500500"
    ],
    "correctIndex": 1,
    "explanation": "Both lists contain 0..999 whose arithmetic sum is 999 × 1000 / 2 = 499500, so x == y prints true followed by 499500. Time complexity note: a.get(i) is O(n) total, whereas l.get(i) on LinkedList is O(n²) (an iterator would make it O(n)).",
    "traceHeaders": [
      "Loop",
      "Sum formula (0..999)",
      "Complexity"
    ],
    "traceRows": [
      [
        "ArrayList a.get(i)",
        "x = 999 × 1000 / 2 = 499500",
        "O(n)"
      ],
      [
        "LinkedList l.get(i)",
        "y = 499500 (x == y -> true)",
        "O(n²) via index"
      ]
    ]
  }
];
