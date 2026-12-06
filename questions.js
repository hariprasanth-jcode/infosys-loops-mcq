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
  }
];
