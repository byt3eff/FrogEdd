// Bu dosya tools/build_seed.py tarafından üretildi; elle düzenlemeyin.
export const SEED = {
 "version": 8,
 "courses": [
  {
   "id": "selim",
   "title": "Selim Lectures"
  },
  {
   "id": "lab",
   "title": "Lab Sessions"
  },
  {
   "id": "pratik",
   "title": "Practice Quizzes"
  }
 ],
 "groups": [
  {
   "id": "sel1",
   "title": "Lecture 1 · Introduction to Algorithms",
   "courseId": "selim"
  },
  {
   "id": "sel1k",
   "title": "Lecture 1 · Concept Quiz",
   "courseId": "selim"
  },
  {
   "id": "sel2",
   "title": "Lecture 2 · Introduction to Python & Expressions",
   "courseId": "selim"
  },
  {
   "id": "sel2k",
   "title": "Lecture 2 · Concept Quiz",
   "courseId": "selim"
  },
  {
   "id": "sel3",
   "title": "Lecture 3 · Control Flow & Functions",
   "courseId": "selim"
  },
  {
   "id": "sel3k",
   "title": "Lecture 3 · Concept Quiz",
   "courseId": "selim"
  },
  {
   "id": "sel4",
   "title": "Lecture 4 · Arrays & Lists",
   "courseId": "selim"
  },
  {
   "id": "sel4k",
   "title": "Lecture 4 · Concept Quiz",
   "courseId": "selim"
  },
  {
   "id": "sel5",
   "title": "Lecture 5 · Tuples, Sets & Dictionaries",
   "courseId": "selim"
  },
  {
   "id": "sel5k",
   "title": "Lecture 5 · Concept Quiz",
   "courseId": "selim"
  },
  {
   "id": "sel6",
   "title": "Lecture 6 · Higher-Order Functions",
   "courseId": "selim"
  },
  {
   "id": "sel6k",
   "title": "Lecture 6 · Concept Quiz",
   "courseId": "selim"
  },
  {
   "id": "sel10",
   "title": "Lecture 10 · File I/O",
   "courseId": "selim"
  },
  {
   "id": "sel10k",
   "title": "Lecture 10 · Concept Quiz",
   "courseId": "selim"
  },
  {
   "id": "sel11",
   "title": "Lecture 11 · Errors & Exceptions",
   "courseId": "selim"
  },
  {
   "id": "sel11k",
   "title": "Lecture 11 · Concept Quiz",
   "courseId": "selim"
  },
  {
   "id": "sel12",
   "title": "Lecture 12 · Recursion",
   "courseId": "selim"
  },
  {
   "id": "sel12k",
   "title": "Lecture 12 · Concept Quiz",
   "courseId": "selim"
  },
  {
   "id": "sel13",
   "title": "Lecture 13 · Classes",
   "courseId": "selim"
  },
  {
   "id": "sel13k",
   "title": "Lecture 13 · Concept Quiz",
   "courseId": "selim"
  },
  {
   "id": "lab1",
   "title": "Lab 1 · Introduction, print() & input()",
   "courseId": "lab"
  },
  {
   "id": "lab2",
   "title": "Lab 2 · Values, Variables & Logic",
   "courseId": "lab"
  },
  {
   "id": "lab3",
   "title": "Lab 3 · Conditional Statements",
   "courseId": "lab"
  },
  {
   "id": "lab4",
   "title": "Lab 4 · Loops",
   "courseId": "lab"
  },
  {
   "id": "lab5",
   "title": "Lab 5 · Functions",
   "courseId": "lab"
  },
  {
   "id": "lab6",
   "title": "Lab 6 · Lists & Tuples",
   "courseId": "lab"
  },
  {
   "id": "lab7",
   "title": "Lab 7 · Dictionaries & Sets",
   "courseId": "lab"
  },
  {
   "id": "lab8",
   "title": "Lab 8 · File I/O",
   "courseId": "lab"
  },
  {
   "id": "lab9",
   "title": "Lab 9 · Strings",
   "courseId": "lab"
  },
  {
   "id": "kapsam",
   "title": "Static & Dynamic Scoping",
   "courseId": "pratik"
  },
  {
   "id": "lab6q",
   "title": "Lab 6 Quiz · Lists & Tuples",
   "courseId": "pratik"
  },
  {
   "id": "lab78q",
   "title": "Lab 7 + 8 Quiz · Dictionaries, Sets & File I/O",
   "courseId": "pratik"
  },
  {
   "id": "tek1",
   "title": "Term Review D1 · Lec1 Search & Sorting",
   "courseId": "pratik"
  },
  {
   "id": "tek2",
   "title": "Term Review D2 · Lec2 Expressions, Types, print",
   "courseId": "pratik"
  },
  {
   "id": "tek3",
   "title": "Term Review D3 · Lec3 if / for / while / break / continue",
   "courseId": "pratik"
  },
  {
   "id": "tek4",
   "title": "Term Review D4 · Lec3 Functions, Scope, ()(), Lambda",
   "courseId": "pratik"
  },
  {
   "id": "tek5",
   "title": "Term Review D5 · Lec7 Lists, Aliasing, Slicing, Tuples",
   "courseId": "pratik"
  },
  {
   "id": "tek6",
   "title": "Term Review D6 · Concepts + Practice Exam",
   "courseId": "pratik"
  }
 ],
 "questions": [
  {
   "id": "sel1-q1",
   "groupId": "sel1",
   "type": "output",
   "difficulty": 1,
   "code": "def linear_search(basket, item):\n    for x in basket:\n        if x == item:\n            return True\n    return False\n\nfruits = [\"apple\", \"lime\", \"kiwi\"]\nprint(linear_search(fruits, \"lime\"))\nprint(linear_search(fruits, \"plum\"))",
   "expected": "True\nFalse"
  },
  {
   "id": "sel1-q2",
   "groupId": "sel1",
   "type": "output",
   "difficulty": 2,
   "code": "def linear_search(basket, item):\n    checks = 0\n    for x in basket:\n        checks += 1\n        if x == item:\n            return checks\n    return checks\n\nbasket = [3, 8, 1, 9, 4]\nprint(linear_search(basket, 9))\nprint(linear_search(basket, 7))",
   "expected": "4\n5"
  },
  {
   "id": "sel1-q3",
   "groupId": "sel1",
   "type": "output",
   "difficulty": 3,
   "code": "def binary_search(items, target):\n    low, high = 0, len(items) - 1\n    inspections = 0\n    while low <= high:\n        mid = (low + high) // 2\n        inspections += 1\n        if items[mid] == target:\n            return True, inspections\n        elif items[mid] < target:\n            low = mid + 1\n        else:\n            high = mid - 1\n    return False, inspections\n\nnumbers = [1, 3, 4, 5, 7, 8, 9]\nprint(binary_search(numbers, 3))\nprint(binary_search(numbers, 6))",
   "expected": "(True, 2)\n(False, 3)"
  },
  {
   "id": "sel1-q4",
   "groupId": "sel1",
   "type": "output",
   "difficulty": 3,
   "code": "def binary_search(items, target):\n    low, high = 0, len(items) - 1\n    inspections = 0\n    while low <= high:\n        mid = (low + high) // 2\n        inspections += 1\n        if items[mid] == target:\n            return inspections\n        elif items[mid] < target:\n            low = mid + 1\n        else:\n            high = mid - 1\n    return inspections\n\nnumbers = [1, 3, 4, 5, 7, 8, 9, 11, 12, 14, 16]\nprint(binary_search(numbers, 8))\nprint(binary_search(numbers, 16))",
   "expected": "1\n4"
  },
  {
   "id": "sel1-q5",
   "groupId": "sel1",
   "type": "output",
   "difficulty": 3,
   "code": "def selection_sort(items):\n    for i in range(len(items)):\n        smallest = i\n        for j in range(i + 1, len(items)):\n            if items[j] < items[smallest]:\n                smallest = j\n        items[i], items[smallest] = items[smallest], items[i]\n        print(items)\n\nselection_sort([5, 2, 4, 1])",
   "expected": "[1, 2, 4, 5]\n[1, 2, 4, 5]\n[1, 2, 4, 5]\n[1, 2, 4, 5]"
  },
  {
   "id": "sel1-q6",
   "groupId": "sel1",
   "type": "output",
   "difficulty": 2,
   "code": "def is_sorted(items):\n    for i in range(len(items) - 1):\n        if items[i] > items[i + 1]:\n            return False\n    return True\n\nprint(is_sorted([1, 3, 4, 5]))\nprint(is_sorted([1, 5, 4]))\nprint(is_sorted([]))",
   "expected": "True\nFalse\nTrue"
  },
  {
   "id": "sel1-q7",
   "groupId": "sel1",
   "type": "output",
   "difficulty": 1,
   "code": "# Problem: INPUT X and Y, OUTPUT Z = X + Y\ndef add(x, y):\n    z = x + y\n    return z\n\nprint(add(2, 3))\nprint(add(-1, 1))",
   "expected": "5\n0"
  },
  {
   "id": "sel1k-q1",
   "groupId": "sel1k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "An **algorithm** is a step-by-step recipe for solving a problem.",
   "code": "",
   "explanation": "Slide: 'An algorithm is a recipe for solving a problem.'",
   "answer": true
  },
  {
   "id": "sel1k-q2",
   "groupId": "sel1k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "The problem **specification** describes *how* the problem will be solved.",
   "code": "",
   "explanation": "The specification defines the problem (its input and output); the algorithm is what solves it.",
   "answer": false
  },
  {
   "id": "sel1k-q3",
   "groupId": "sel1k",
   "type": "tf",
   "difficulty": 2,
   "prompt": "Random Search may never stop if the searched item is **not** in the basket.",
   "code": "",
   "explanation": "It keeps picking random items to check; there is no step where it says 'False' when the item is missing.",
   "answer": true
  },
  {
   "id": "sel1k-q4",
   "groupId": "sel1k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "Linear Search only works correctly on sorted lists.",
   "code": "",
   "explanation": "Linear search works on any list: it looks at every item until the end. The sorted-list assumption belongs to binary search.",
   "answer": false
  },
  {
   "id": "sel1k-q5",
   "groupId": "sel1k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "Binary Search also works correctly on unsorted lists.",
   "code": "",
   "explanation": "Binary search assumes the list is **sorted**; it eliminates half of it based on the middle item.",
   "answer": false
  },
  {
   "id": "sel1k-q6",
   "groupId": "sel1k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "Thanks to programming, we can change a computer's behavior without changing the hardware.",
   "code": "",
   "explanation": "The 'stored program' idea: a fixed gate circuit can be programmed into any function.",
   "answer": true
  },
  {
   "id": "sel1k-q7",
   "groupId": "sel1k",
   "type": "tf",
   "difficulty": 2,
   "prompt": "A programmable (general) circuit is usually faster than special hardware that does the same job.",
   "code": "",
   "explanation": "The drawback on the slide: 'Drawback: much slower.'",
   "answer": false
  },
  {
   "id": "sel1k-q8",
   "groupId": "sel1k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "In SE1003 the final exam is 50% of the grade.",
   "code": "",
   "explanation": "Two midterms 15%+15%, final 50%, lab work 20%.",
   "answer": true
  },
  {
   "id": "sel1k-q9",
   "groupId": "sel1k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "In SE1003 lab work is 30% of the grade.",
   "code": "",
   "explanation": "Lab work is 20%. Two midterms 15%+15%, final 50%.",
   "answer": false
  },
  {
   "id": "sel1k-q10",
   "groupId": "sel1k",
   "type": "tf",
   "difficulty": 2,
   "prompt": "A student who misses more than 30% of the theory lectures fails the course directly with a TT grade.",
   "code": "",
   "explanation": "More than 30% absence in theory or more than 20% in practice results in TT.",
   "answer": true
  },
  {
   "id": "sel1k-q11",
   "groupId": "sel1k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "Python 2.7 should be used for assignments and quizzes.",
   "code": "",
   "explanation": "Slide: always use Python 3.6 or a newer version.",
   "answer": false
  },
  {
   "id": "sel1k-q12",
   "groupId": "sel1k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "Random Sort shuffles the list and checks whether it is sorted; if not, it shuffles again.",
   "code": "",
   "explanation": "",
   "answer": true
  },
  {
   "id": "sel1k-q13",
   "groupId": "sel1k",
   "type": "mc",
   "difficulty": 1,
   "prompt": "Which are the two basic properties of algorithms given on the slide?",
   "code": "",
   "explanation": "Correctness: does it meet the specification? Growth rate: how many basic operations are needed as the input grows?",
   "choices": [
    "Compiling and interpreting",
    "Correctness and growth rate",
    "Speed and memory usage",
    "Readability and brevity",
    "Input and output"
   ],
   "answer": 1
  },
  {
   "id": "sel1k-q14",
   "groupId": "sel1k",
   "type": "mc",
   "difficulty": 1,
   "prompt": "Which assumption is Binary Search based on?",
   "code": "",
   "explanation": "",
   "choices": [
    "The length of the list is odd",
    "The searched item is in the list",
    "The list is sorted",
    "The items are integers",
    "The list is not empty"
   ],
   "answer": 2
  },
  {
   "id": "sel1k-q15",
   "groupId": "sel1k",
   "type": "mc",
   "difficulty": 2,
   "prompt": "In the sorted list `[1, 3, 4, 5, 7, 8, 9, 11, 12, 14, 16]`, how many items does binary search look at before finding 16?",
   "code": "",
   "explanation": "8, 12, 14 and 16 are examined in order: 4 checks. Linear search would look at 11 items.",
   "choices": [
    "3",
    "2",
    "11",
    "4",
    "1"
   ],
   "answer": 3
  },
  {
   "id": "sel1k-q16",
   "groupId": "sel1k",
   "type": "mc",
   "difficulty": 2,
   "prompt": "What does Selection Sort do at each step?",
   "code": "",
   "explanation": "'Find the smallest, put it first; then the 2nd smallest... Rinse and repeat.'",
   "choices": [
    "Compares neighboring items and swaps them",
    "Counts how many of each value there are",
    "Splits the list in two and sorts each half separately",
    "Finds the smallest of the remaining items and puts it in the next position",
    "Shuffles the list randomly"
   ],
   "answer": 3
  },
  {
   "id": "sel1k-q17",
   "groupId": "sel1k",
   "type": "mc",
   "difficulty": 2,
   "prompt": "According to the slides, what is the working order from problem to program?",
   "code": "",
   "explanation": "'Algorithm first, then implementation.'",
   "choices": [
    "Define the problem → write test cases → write the algorithm in plain language → try it with pen and paper → code",
    "Write the algorithm → code → define the problem",
    "Code → debug → write the algorithm",
    "Code directly without writing test cases",
    "Code → test → define the problem"
   ],
   "answer": 0
  },
  {
   "id": "sel1k-q18",
   "groupId": "sel1k",
   "type": "mc",
   "difficulty": 1,
   "prompt": "Which of the following is **not** a reason to use functions?",
   "code": "",
   "explanation": "",
   "choices": [
    "Being able to debug the parts separately",
    "Reducing repeated code",
    "Guaranteeing that the program always runs faster",
    "Giving a group of statements a name to improve readability",
    "Being able to reuse them in other programs"
   ],
   "answer": 2
  },
  {
   "id": "sel1k-q19",
   "groupId": "sel1k",
   "type": "mc",
   "difficulty": 1,
   "prompt": "How are the midterm exams graded?",
   "code": "",
   "explanation": "Two midterms in weeks 6 and 12, 15% each.",
   "choices": [
    "Two midterms, 25% each",
    "No midterm",
    "One midterm, 30%",
    "Two midterms, 15% each",
    "Three quizzes, 10% each"
   ],
   "answer": 3
  },
  {
   "id": "sel1k-q20",
   "groupId": "sel1k",
   "type": "mc",
   "difficulty": 1,
   "prompt": "According to the loose definition on the slide, computer science is the study of what?",
   "code": "",
   "explanation": "",
   "choices": [
    "Hardware",
    "Algorithms (methods for solving problems automatically)",
    "Electric circuits",
    "The syntax of programming languages",
    "Operating systems"
   ],
   "answer": 1
  },
  {
   "id": "sel2-q1",
   "groupId": "sel2",
   "type": "output",
   "difficulty": 2,
   "code": "print((72 - 32) / 9.0 * 5)\nprint((72 - 32) / (9.0 * 5))",
   "expected": "22.22222222222222\n0.8888888888888888"
  },
  {
   "id": "sel2-q2",
   "groupId": "sel2",
   "type": "output",
   "difficulty": 1,
   "code": "x = 2\ny = x\nz = x + 1\nx = 5\nprint(x, y, z)",
   "expected": "5 2 3"
  },
  {
   "id": "sel2-q3",
   "groupId": "sel2",
   "type": "output",
   "difficulty": 2,
   "code": "ruler1 = '1'\nruler2 = ruler1 + ' 2 ' + ruler1\nruler3 = ruler2 + ' 3 ' + ruler2\nprint(ruler1)\nprint(ruler2)\nprint(ruler3)",
   "expected": "1\n1 2 1\n1 2 1 3 1 2 1"
  },
  {
   "id": "sel2-q4",
   "groupId": "sel2",
   "type": "output",
   "difficulty": 2,
   "code": "print(15 / 4)\nprint(15 // 4)\nprint(15.0 // 4)\nprint(15 // 4.0)",
   "expected": "3.75\n3\n3.0\n3.0"
  },
  {
   "id": "sel2-q5",
   "groupId": "sel2",
   "type": "output",
   "difficulty": 2,
   "code": "print(float(15))\nprint(int(15.5))\nprint(int(\"15\"))\nprint(str(15.5) + \"!\")\nprint(float(15) / 4)",
   "expected": "15.0\n15\n15\n15.5!\n3.75"
  },
  {
   "id": "sel2-q6",
   "groupId": "sel2",
   "type": "output",
   "difficulty": 2,
   "code": "x = 1\ny = 2\nprint(20 + 2, 7 * 3, 4 * 5)\nprint(\"The sum of\", x, end=\"\")\nprint(\" and\", y, \"is\", x + y)",
   "expected": "22 21 20\nThe sum of 1 and 2 is 3"
  },
  {
   "id": "sel2-q7",
   "groupId": "sel2",
   "type": "output",
   "difficulty": 1,
   "code": "temp = 72\nwater_is_liquid = (temp > 32 and temp < 212)\nprint(water_is_liquid)\nprint(not (temp >= 200))",
   "expected": "True\nTrue"
  },
  {
   "id": "sel2-q8",
   "groupId": "sel2",
   "type": "output",
   "difficulty": 3,
   "code": "print(2 ** 3 ** 2)\nprint((2 ** 3) ** 2)\nprint(100 / 10 / 5)",
   "expected": "512\n64\n2.0"
  },
  {
   "id": "sel2-q9",
   "groupId": "sel2",
   "type": "output",
   "difficulty": 1,
   "code": "myString = \"SE1003-Introduction to Programming I\"\nprint(\"a\" in myString)\nprint(len(myString))\nprint(\"Mugla\" + \" \" + \"S. K. University\")",
   "expected": "True\n36\nMugla S. K. University"
  },
  {
   "id": "sel2-q10",
   "groupId": "sel2",
   "type": "output",
   "difficulty": 1,
   "code": "print(3.0 + 4.0)\nprint(3 + 4)\nprint(3 + 4.0)\nprint(\"3\" + \"4\")",
   "expected": "7.0\n7\n7.0\n34"
  },
  {
   "id": "sel2k-q1",
   "groupId": "sel2k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "Python is a **dynamically typed** language; the type of a variable can change while the program runs.",
   "code": "",
   "explanation": "Type checking happens while the code runs; variables do not need to be declared in advance.",
   "answer": true
  },
  {
   "id": "sel2k-q2",
   "groupId": "sel2k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "Assembly is a high-level programming language.",
   "code": "",
   "explanation": "Assembly is a low-level language, very close to the machine level.",
   "answer": false
  },
  {
   "id": "sel2k-q3",
   "groupId": "sel2k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "MATLAB is an example of a **general-purpose** language that supports a wide range of applications.",
   "code": "",
   "explanation": "MATLAB is a **targeted** language aimed at numerical (matrix/vector) computation.",
   "answer": false
  },
  {
   "id": "sel2k-q4",
   "groupId": "sel2k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "C is a **compiled** language whose source code is first translated into object code.",
   "code": "",
   "explanation": "",
   "answer": true
  },
  {
   "id": "sel2k-q5",
   "groupId": "sel2k",
   "type": "tf",
   "difficulty": 2,
   "prompt": "Prolog is an example of the logical (declarative) paradigm.",
   "code": "",
   "explanation": "The logical paradigm expresses the logic of a computation without describing its control flow.",
   "answer": true
  },
  {
   "id": "sel2k-q6",
   "groupId": "sel2k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "The assignment `x = 5` prints an output to the screen.",
   "code": "",
   "explanation": "An assignment has no output (no output from an assignment).",
   "answer": false
  },
  {
   "id": "sel2k-q7",
   "groupId": "sel2k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "Variable names can start with a digit (e.g. `2students`).",
   "code": "",
   "explanation": "Names consist of letters, digits and underscores, but cannot start with a digit.",
   "answer": false
  },
  {
   "id": "sel2k-q8",
   "groupId": "sel2k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "`22 = x` is a valid Python assignment.",
   "code": "",
   "explanation": "There must be a name on the left side; this is an error.",
   "answer": false
  },
  {
   "id": "sel2k-q9",
   "groupId": "sel2k",
   "type": "tf",
   "difficulty": 2,
   "prompt": "The output of the code below is `512` (`**` is right-associative).",
   "code": "print(2 ** 3 ** 2)",
   "explanation": "`2 ** 3 ** 2` = `2 ** (3 ** 2)` = `2 ** 9` = 512.",
   "answer": true
  },
  {
   "id": "sel2k-q10",
   "groupId": "sel2k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "`sys.argv[0]` holds the name of the program.",
   "code": "",
   "explanation": "Command line arguments are `sys.argv[1]`, `sys.argv[2]`...",
   "answer": true
  },
  {
   "id": "sel2k-q11",
   "groupId": "sel2k",
   "type": "tf",
   "difficulty": 2,
   "prompt": "A statement can be used inside an expression; e.g. `3 + print(pi)` runs without an error.",
   "code": "",
   "explanation": "Slide: 'A statement may not appear within an expression.' (In Python 3 `print` returns None, and `3 + None` gives a TypeError.)",
   "answer": false
  },
  {
   "id": "sel2k-q12",
   "groupId": "sel2k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "In Python 3 the output of the code below is `3`.",
   "code": "print(15 / 4)",
   "explanation": "In Python 3 `/` is always float division: 3.75. Use `//` for integer division.",
   "answer": false
  },
  {
   "id": "sel2k-q13",
   "groupId": "sel2k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "`print(1, 2)` writes the values with a comma between them: `1,2`.",
   "code": "",
   "explanation": "The default separator is a space: `1 2`.",
   "answer": false
  },
  {
   "id": "sel2k-q14",
   "groupId": "sel2k",
   "type": "mc",
   "difficulty": 1,
   "prompt": "Which of the following is an example of an **object-oriented** language?",
   "code": "",
   "explanation": "Slide: C++, Java, C# and Python are object-oriented languages.",
   "choices": [
    "Java",
    "Assembly",
    "Prolog",
    "Scheme",
    "Haskell"
   ],
   "answer": 0
  },
  {
   "id": "sel2k-q15",
   "groupId": "sel2k",
   "type": "mc",
   "difficulty": 2,
   "prompt": "What is the definition of the **functional** paradigm?",
   "code": "",
   "explanation": "Examples: Lisp, Scheme, Haskell. The first choice is the definition of the imperative paradigm.",
   "choices": [
    "Describes computation with statements that change the program's state",
    "Expresses logic without describing control flow",
    "Treats computation as the evaluation of mathematical functions",
    "Uses objects made of data and methods",
    "Works directly with machine instructions"
   ],
   "answer": 2
  },
  {
   "id": "sel2k-q16",
   "groupId": "sel2k",
   "type": "mc",
   "difficulty": 1,
   "prompt": "With the command `python my_program.py Alice`, how is the value 'Alice' accessed inside the program?",
   "code": "",
   "explanation": "",
   "choices": [
    "`input()`",
    "`sys.args[1]`",
    "`sys.argv[1]`",
    "`sys.argv[0]`",
    "`sys.argv[2]`"
   ],
   "answer": 2
  },
  {
   "id": "sel2k-q17",
   "groupId": "sel2k",
   "type": "mc",
   "difficulty": 2,
   "prompt": "What is the output?",
   "code": "print((72 - 32) / (9.0 * 5))",
   "explanation": "The parentheses make the multiplication happen first: 40 / 45.0.",
   "choices": [
    "0.8888888888888888",
    "0.89",
    "22.22222222222222",
    "8.0",
    "4.444444444444445"
   ],
   "answer": 0
  },
  {
   "id": "sel2k-q18",
   "groupId": "sel2k",
   "type": "mc",
   "difficulty": 1,
   "prompt": "What is the output?",
   "code": "print(int(15.5), float(15))",
   "explanation": "`int()` drops the decimal part (it does not round).",
   "choices": [
    "15 15",
    "Error",
    "15 15.0",
    "15.5 15",
    "16 15.0"
   ],
   "answer": 2
  },
  {
   "id": "sel2k-q19",
   "groupId": "sel2k",
   "type": "mc",
   "difficulty": 1,
   "prompt": "Which one is a valid variable name?",
   "code": "",
   "explanation": "Spaces and hyphens are not allowed, a name cannot start with a digit, and `class` is a keyword.",
   "choices": [
    "`class`",
    "`my-var`",
    "`student count`",
    "`student_count`",
    "`2students`"
   ],
   "answer": 3
  },
  {
   "id": "sel2k-q20",
   "groupId": "sel2k",
   "type": "mc",
   "difficulty": 1,
   "prompt": "In which type are arithmetic operations **approximate** (not exact)?",
   "code": "",
   "explanation": "Slide: float arithmetic is approximate, int arithmetic is exact.",
   "choices": [
    "str",
    "int",
    "All are exact",
    "float",
    "bool"
   ],
   "answer": 3
  },
  {
   "id": "sel2k-q21",
   "groupId": "sel2k",
   "type": "mc",
   "difficulty": 2,
   "prompt": "According to the slide, how is source code run in interpreted languages?",
   "code": "",
   "explanation": "",
   "choices": [
    "It is run only by the operating system",
    "It is run directly by the interpreter at run time",
    "It is translated into machine code by hand",
    "It is never run, only checked",
    "It is first translated into object code, then run"
   ],
   "answer": 1
  },
  {
   "id": "sel2k-q22",
   "groupId": "sel2k",
   "type": "mc",
   "difficulty": 2,
   "prompt": "What is the output?",
   "code": "x, y = 1, 2\nprint(\"The sum of\", x, end=\"\")\nprint(\" and\", y, \"is\", x + y)",
   "explanation": "`end=\"\"` adds no newline; the second print continues on the same line.",
   "choices": [
    "The sum of 1  and 2 is 3",
    "The sum of 1\n and 2 is 3",
    "The sum of x and y is 3",
    "The sum of1 and 2 is 3",
    "The sum of 1 and 2 is 3"
   ],
   "answer": 4
  },
  {
   "id": "sel3-q1",
   "groupId": "sel3",
   "type": "output",
   "difficulty": 1,
   "code": "for i in [3, 4, 5]:\n    print(\"Start body\")\n    print(i)\n    print(i * i)",
   "expected": "Start body\n3\n9\nStart body\n4\n16\nStart body\n5\n25"
  },
  {
   "id": "sel3-q2",
   "groupId": "sel3",
   "type": "output",
   "difficulty": 2,
   "code": "for i in [0, 1]:\n    print(\"Outer\", i)\n    for j in [2, 3]:\n        print(\" Inner\", j)\n        print(\" Sum\", i + j)\n    print(\"Outer\", i)",
   "expected": "Outer 0\n Inner 2\n Sum 2\n Inner 3\n Sum 3\nOuter 0\nOuter 1\n Inner 2\n Sum 3\n Inner 3\n Sum 4\nOuter 1"
  },
  {
   "id": "sel3-q3",
   "groupId": "sel3",
   "type": "output",
   "difficulty": 2,
   "code": "for i in [0, 1]:\n    print(i)\nprint(i)",
   "expected": "0\n1\n1"
  },
  {
   "id": "sel3-q4",
   "groupId": "sel3",
   "type": "output",
   "difficulty": 3,
   "code": "i = 5\nfor i in []:\n    print(i)\nprint(i)",
   "expected": "5"
  },
  {
   "id": "sel3-q5",
   "groupId": "sel3",
   "type": "output",
   "difficulty": 3,
   "code": "for i in [0, 1]:\n    print(\"Outer\", i)\n    for i in [2, 3]:\n        print(\" Inner\", i)\n    print(\"Outer\", i)",
   "expected": "Outer 0\n Inner 2\n Inner 3\nOuter 3\nOuter 1\n Inner 2\n Inner 3\nOuter 3"
  },
  {
   "id": "sel3-q6",
   "groupId": "sel3",
   "type": "output",
   "difficulty": 2,
   "code": "result = 0\nfor element in range(5, 1, -1):\n    result = result + element\nprint(\"The sum is:\", result)\nresult = 0\nfor element in range(0, 8, 2):\n    result = result + element\nprint(\"The sum is:\", result)",
   "expected": "The sum is: 14\nThe sum is: 12"
  },
  {
   "id": "sel3-q7",
   "groupId": "sel3",
   "type": "output",
   "difficulty": 1,
   "code": "a, b = 5, 9\ntotal = 0\nfor x in range(a, b + 1):\n    total += x\nprint(total)",
   "expected": "35"
  },
  {
   "id": "sel3-q8",
   "groupId": "sel3",
   "type": "output",
   "difficulty": 1,
   "code": "n = 100\ns = 0\ncounter = 1\nwhile counter <= n:\n    s = s + counter\n    counter += 1\nprint(\"Sum of 1 until \" + str(n) + \": \" + str(s))",
   "expected": "Sum of 1 until 100: 5050"
  },
  {
   "id": "sel3-q9",
   "groupId": "sel3",
   "type": "output",
   "difficulty": 2,
   "code": "val = 3\nif val < 0:\n    result = - val\n    print(\"val is negative!\")\nelse:\n    for i in range(val):\n        print(\"val is positive!\")\n    result = val\nprint(result)",
   "expected": "val is positive!\nval is positive!\nval is positive!\n3"
  },
  {
   "id": "sel3-q10",
   "groupId": "sel3",
   "type": "output",
   "difficulty": 2,
   "code": "for height in [10, 30, 75, 150]:\n    if height > 100:\n        print(\"space\")\n    elif height > 50:\n        print(\"mesosphere\")\n    elif height > 20:\n        print(\"stratosphere\")\n    else:\n        print(\"troposphere\")",
   "expected": "troposphere\nstratosphere\nmesosphere\nspace"
  },
  {
   "id": "sel3-q11",
   "groupId": "sel3",
   "type": "output",
   "difficulty": 2,
   "code": "for letter in 'hollywood':\n    if letter == 'l':\n        break\n    print('Current Letter :', letter)",
   "expected": "Current Letter : h\nCurrent Letter : o"
  },
  {
   "id": "sel3-q12",
   "groupId": "sel3",
   "type": "output",
   "difficulty": 2,
   "code": "for letter in 'hollywood':\n    if letter == 'l':\n        continue\n    print('Current Letter :', letter)",
   "expected": "Current Letter : h\nCurrent Letter : o\nCurrent Letter : y\nCurrent Letter : w\nCurrent Letter : o\nCurrent Letter : o\nCurrent Letter : d"
  },
  {
   "id": "sel3-q13",
   "groupId": "sel3",
   "type": "output",
   "difficulty": 1,
   "code": "def square(x):\n    return x * x\n\nprint(square(3) + square(4))\nprint(square(square(3)))",
   "expected": "25\n81"
  },
  {
   "id": "sel3-q14",
   "groupId": "sel3",
   "type": "output",
   "difficulty": 2,
   "code": "def fahr_to_cent(fahr):\n    return (fahr - 32) / 9.0 * 5\n\ndef cent_to_fahr(cent):\n    return cent / 5.0 * 9 + 32\n\nprint(cent_to_fahr(20))\nprint(fahr_to_cent(cent_to_fahr(20)))",
   "expected": "68.0\n20.0"
  },
  {
   "id": "sel3-q15",
   "groupId": "sel3",
   "type": "output",
   "difficulty": 2,
   "code": "stored = 0\ndef store_it(arg):\n    stored = arg\n    return stored\n\ny = store_it(22)\nprint(y)\nprint(stored)",
   "expected": "22\n0"
  },
  {
   "id": "sel3-q16",
   "groupId": "sel3",
   "type": "output",
   "difficulty": 3,
   "code": "x = 22\nstored = 100\ndef lookup():\n    x = 42\n    return stored + x\n\nprint(lookup())\nx = 5\nstored = 200\nprint(lookup())",
   "expected": "142\n242"
  },
  {
   "id": "sel3-q17",
   "groupId": "sel3",
   "type": "output",
   "difficulty": 3,
   "code": "myvar = 1\ndef outer():\n    myvar = 1000\n    return inner()\n\ndef inner():\n    return myvar\n\nprint(outer())",
   "expected": "1"
  },
  {
   "id": "sel3-q18",
   "groupId": "sel3",
   "type": "output",
   "difficulty": 3,
   "code": "def c_to_f(c):\n    print(\"c_to_f\")\n    return c / 5.0 * 9 + 32\n\ndef make_message(temp):\n    print(\"make_message\")\n    return \"The temperature is \" + str(temp)\n\nfor tempc in [-40, 0, 37]:\n    tempf = c_to_f(tempc)\n    message = make_message(tempf)\n    print(message)",
   "expected": "c_to_f\nmake_message\nThe temperature is -40.0\nc_to_f\nmake_message\nThe temperature is 32.0\nc_to_f\nmake_message\nThe temperature is 98.60000000000001"
  },
  {
   "id": "sel3-q19",
   "groupId": "sel3",
   "type": "output",
   "difficulty": 2,
   "code": "greeting = \"Hello\"\ndef change_greeting(new_greeting):\n    global greeting\n    greeting = new_greeting\n\ndef greeting_world():\n    world = \"World\"\n    print(greeting, world)\n\ngreeting_world()\nchange_greeting(\"Hi\")\ngreeting_world()",
   "expected": "Hello World\nHi World"
  },
  {
   "id": "sel3-q20",
   "groupId": "sel3",
   "type": "output",
   "difficulty": 3,
   "code": "def outer():\n    first_num = 1\n    def inner():\n        nonlocal first_num\n        first_num = 0\n        second_num = 1\n        print(\"inner - second_num is:\", second_num)\n    inner()\n    print(\"outer - first_num is:\", first_num)\n\nouter()",
   "expected": "inner - second_num is: 1\nouter - first_num is: 0"
  },
  {
   "id": "sel3-q21",
   "groupId": "sel3",
   "type": "output",
   "difficulty": 3,
   "code": "def f(x):\n    def g():\n        x = \"abc\"\n        print(\"x =\", x)\n    def h():\n        z = x\n        print(\"z =\", z)\n    x = x + 1\n    print(\"x =\", x)\n    h()\n    g()\n    print(\"x =\", x)\n    return g\n\nx = 3\nz = f(x)\nprint(\"x =\", x)\nz()",
   "expected": "x = 4\nz = 4\nx = abc\nx = 4\nx = 3\nx = abc"
  },
  {
   "id": "sel3-q22",
   "groupId": "sel3",
   "type": "output",
   "difficulty": 2,
   "code": "double = lambda x: x * 2\nprint(double(5))\nprint((lambda x, y: x + y)(4, 5))\n\ndef doubler():\n    return double\nprint(doubler()(2.25))",
   "expected": "10\n9\n4.5"
  },
  {
   "id": "sel3-q23",
   "groupId": "sel3",
   "type": "output",
   "difficulty": 1,
   "code": "def myfunc(n):\n    total = 0\n    for i in range(n):\n        total = total + i\n    return total\n\nprint(myfunc(4))",
   "expected": "6"
  },
  {
   "id": "sel3-q24",
   "groupId": "sel3",
   "type": "output",
   "difficulty": 2,
   "code": "def round_up(x):\n    fraction = x - int(x)\n    if fraction >= .5:\n        return int(x) + 1\n    else:\n        return int(x)\n\nprint(round_up(2.7), round_up(2.2), round_up(3.5))",
   "expected": "3 2 4"
  },
  {
   "id": "sel3k-q1",
   "groupId": "sel3k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "All statements in a loop body must have exactly the same indentation.",
   "code": "",
   "explanation": "Python knows where the body ends from the indentation.",
   "answer": true
  },
  {
   "id": "sel3k-q2",
   "groupId": "sel3k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "`range(1, 5)` includes 5 as well.",
   "code": "",
   "explanation": "The upper bound is excluded: 1, 2, 3, 4.",
   "answer": false
  },
  {
   "id": "sel3k-q3",
   "groupId": "sel3k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "`break` ends the loop completely; `continue` only skips the rest of that iteration.",
   "code": "",
   "explanation": "",
   "answer": true
  },
  {
   "id": "sel3k-q4",
   "groupId": "sel3k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "A function without a `return` statement returns `None`.",
   "code": "",
   "explanation": "Such functions are also called 'procedures'.",
   "answer": true
  },
  {
   "id": "sel3k-q5",
   "groupId": "sel3k",
   "type": "tf",
   "difficulty": 2,
   "prompt": "A formal parameter keeps existing after the function call ends.",
   "code": "",
   "explanation": "A parameter only exists during the call; it disappears with the return.",
   "answer": false
  },
  {
   "id": "sel3k-q6",
   "groupId": "sel3k",
   "type": "tf",
   "difficulty": 2,
   "prompt": "The output of the code below is `22` followed by `22`.",
   "code": "stored = 0\ndef store_it(arg):\n    stored = arg\n    return stored\n\ny = store_it(22)\nprint(y)\nprint(stored)",
   "explanation": "`stored` inside the function is a local variable; the global `stored` stays 0.",
   "answer": false
  },
  {
   "id": "sel3k-q7",
   "groupId": "sel3k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "The `global` keyword allows a function to change a global variable.",
   "code": "",
   "explanation": "",
   "answer": true
  },
  {
   "id": "sel3k-q8",
   "groupId": "sel3k",
   "type": "tf",
   "difficulty": 2,
   "prompt": "In nested functions, `nonlocal` refers to the variable in the **global** scope.",
   "code": "",
   "explanation": "`nonlocal` refers to the variable of the nearest **enclosing** function; use `global` for globals.",
   "answer": false
  },
  {
   "id": "sel3k-q9",
   "groupId": "sel3k",
   "type": "tf",
   "difficulty": 2,
   "prompt": "In Python the scope of a name can be determined by looking at the program text (static/lexical scoping).",
   "code": "",
   "explanation": "",
   "answer": true
  },
  {
   "id": "sel3k-q10",
   "groupId": "sel3k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "Lambda functions can contain more than one statement.",
   "code": "",
   "explanation": "A lambda is a single expression.",
   "answer": false
  },
  {
   "id": "sel3k-q11",
   "groupId": "sel3k",
   "type": "tf",
   "difficulty": 2,
   "prompt": "The output of the code below is `5`.",
   "code": "i = 5\nfor i in []:\n    print(i)\nprint(i)",
   "explanation": "The list is empty, so the loop never runs; `i` stays 5.",
   "answer": true
  },
  {
   "id": "sel3k-q12",
   "groupId": "sel3k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "In Python functions are values; they can be put in a list or returned from another function.",
   "code": "",
   "explanation": "",
   "answer": true
  },
  {
   "id": "sel3k-q13",
   "groupId": "sel3k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "The DRY principle means 'Don't Repeat Yourself'.",
   "code": "",
   "explanation": "",
   "answer": true
  },
  {
   "id": "sel3k-q14",
   "groupId": "sel3k",
   "type": "tf",
   "difficulty": 2,
   "prompt": "If a local and a global variable have the same name, the global variable cannot be accessed inside the function (it is shadowed).",
   "code": "",
   "explanation": "'If a local and a global variable have the same name, the global variable is inaccessible (shadowed).'",
   "answer": true
  },
  {
   "id": "sel3k-q15",
   "groupId": "sel3k",
   "type": "mc",
   "difficulty": 2,
   "prompt": "What does Python do **first** when running a function call?",
   "code": "",
   "explanation": "Order: evaluate the argument → assign it to the parameter → run the body → return the return value.",
   "choices": [
    "Computes the return value",
    "Runs the function body",
    "Deletes the global variables",
    "Evaluates the argument at the call site",
    "Sets the formal parameter to None"
   ],
   "answer": 3
  },
  {
   "id": "sel3k-q16",
   "groupId": "sel3k",
   "type": "mc",
   "difficulty": 2,
   "prompt": "What order is followed when looking up the value of a variable?",
   "code": "",
   "explanation": "The nearest variable with that name is found.",
   "choices": [
    "Global only",
    "Local → (enclosing scopes) → global",
    "Random",
    "Local only",
    "Global → local"
   ],
   "answer": 1
  },
  {
   "id": "sel3k-q17",
   "groupId": "sel3k",
   "type": "mc",
   "difficulty": 1,
   "prompt": "What is the output?",
   "code": "print(list(range(1, 10, 2)))",
   "explanation": "",
   "choices": [
    "[1, 2, 3, 4, 5, 6, 7, 8, 9]",
    "[0, 2, 4, 6, 8]",
    "[1, 3, 5, 7, 9]",
    "[2, 4, 6, 8]",
    "[1, 3, 5, 7, 9, 11]"
   ],
   "answer": 2
  },
  {
   "id": "sel3k-q18",
   "groupId": "sel3k",
   "type": "mc",
   "difficulty": 2,
   "prompt": "What is the output?",
   "code": "for letter in 'hollywood':\n    if letter == 'l':\n        continue\n    print(letter, end='')",
   "explanation": "Every 'l' is skipped; the other letters are written side by side.",
   "choices": [
    "lwood",
    "ho",
    "h",
    "hollywood",
    "hoywood"
   ],
   "answer": 4
  },
  {
   "id": "sel3k-q19",
   "groupId": "sel3k",
   "type": "mc",
   "difficulty": 1,
   "prompt": "What is `x` in the line `def dbl_plus(x):`?",
   "code": "",
   "explanation": "",
   "choices": [
    "Global variable",
    "Return value",
    "Keyword",
    "Actual argument",
    "Formal parameter"
   ],
   "answer": 4
  },
  {
   "id": "sel3k-q20",
   "groupId": "sel3k",
   "type": "mc",
   "difficulty": 2,
   "prompt": "In the call `square(3 + 4)`, what is the term used for the expression `3 + 4`?",
   "code": "",
   "explanation": "",
   "choices": [
    "Actual argument",
    "Function body",
    "Local variable",
    "Return expression",
    "Formal parameter"
   ],
   "answer": 0
  },
  {
   "id": "sel3k-q21",
   "groupId": "sel3k",
   "type": "mc",
   "difficulty": 3,
   "prompt": "What is the output?",
   "code": "myvar = 1\ndef outer():\n    myvar = 1000\n    return inner()\n\ndef inner():\n    return myvar\n\nprint(outer())",
   "explanation": "`inner` looks at the global `myvar`; the local `myvar` inside `outer` does not affect it.",
   "choices": [
    "1000",
    "1",
    "NameError",
    "None",
    "1001"
   ],
   "answer": 1
  },
  {
   "id": "sel3k-q22",
   "groupId": "sel3k",
   "type": "mc",
   "difficulty": 1,
   "prompt": "Which of the following is **not** a loop structure?",
   "code": "",
   "explanation": "",
   "choices": [
    "`for` + `range`",
    "`for`",
    "`while`",
    "`if`",
    "Nested `for`"
   ],
   "answer": 3
  },
  {
   "id": "sel3k-q23",
   "groupId": "sel3k",
   "type": "mc",
   "difficulty": 2,
   "prompt": "What is the output?",
   "code": "height = 75\nif height > 100:\n    print('space')\nelif height > 50:\n    print('mesosphere')\nelif height > 20:\n    print('stratosphere')\nelse:\n    print('troposphere')",
   "explanation": "In an elif chain, the block of the first true condition runs.",
   "choices": [
    "troposphere",
    "mesosphere",
    "space",
    "mesosphere\nstratosphere",
    "stratosphere"
   ],
   "answer": 1
  },
  {
   "id": "sel4-q1",
   "groupId": "sel4",
   "type": "output",
   "difficulty": 2,
   "code": "print([\"four\", \"score\", \"and\", \"seven\", \"years\"][2])\nprint([\"four\", \"score\", \"and\", \"seven\", \"years\"][[0, 2, 3][1]])",
   "expected": "and\nand"
  },
  {
   "id": "sel4-q2",
   "groupId": "sel4",
   "type": "output",
   "difficulty": 1,
   "code": "def index(somelist, value):\n    i = 0\n    for c in somelist:\n        if c == value:\n            return i\n        i = i + 1\n    return None\n\ngettysburg = [\"four\", \"score\", \"and\", \"seven\", \"years\", \"ago\"]\nprint(index(gettysburg, \"and\"))\nprint(index(gettysburg, \"years\"))\nprint(index(gettysburg, \"now\"))\nprint(gettysburg.count(\"seven\"))",
   "expected": "2\n4\nNone\n1"
  },
  {
   "id": "sel4-q3",
   "groupId": "sel4",
   "type": "output",
   "difficulty": 2,
   "code": "list1 = [1, 2, 3]\nlist1.append(4)\nlist1.insert(2, 5)\nlist2 = [10, 20]\nlist1.extend(list2)\nlist1.append(list2)\nprint(list1)\nprint(list1[7][0])",
   "expected": "[1, 2, 5, 3, 4, 10, 20, [10, 20]]\n10"
  },
  {
   "id": "sel4-q4",
   "groupId": "sel4",
   "type": "output",
   "difficulty": 2,
   "code": "list1 = [1, 2, 3]\nlist1.remove(2)\nlist2 = list1.copy()\nlist1.extend(list2)\nprint(list1)\nlist1.remove(3)\nlist1.pop()\nprint(list1)",
   "expected": "[1, 3, 1, 3]\n[1, 1]"
  },
  {
   "id": "sel4-q5",
   "groupId": "sel4",
   "type": "output",
   "difficulty": 3,
   "code": "list1 = [1, 2, 3]\nlist1[len(list1) - 1] = 9\nprint(list1)\nlist2 = [5, 6]\nlist1[1:2] = list2\nprint(list1)\nlist1[1:3] = []\nprint(list1)",
   "expected": "[1, 2, 9]\n[1, 5, 6, 9]\n[1, 9]"
  },
  {
   "id": "sel4-q6",
   "groupId": "sel4",
   "type": "output",
   "difficulty": 2,
   "code": "def findDivisors(n1, n2):\n    divisors = []\n    for i in range(1, min(n1, n2) + 1):\n        if n1 % i == 0 and n2 % i == 0:\n            divisors = divisors + [i]\n    return divisors\n\ndivisors = findDivisors(20, 100)\nprint(divisors)\nprint(sum(divisors))",
   "expected": "[1, 2, 4, 5, 10, 20]\n42"
  },
  {
   "id": "sel4-q7",
   "groupId": "sel4",
   "type": "output",
   "difficulty": 2,
   "code": "def findExtremeDivisors(n1, n2):\n    minVal = None\n    maxVal = None\n    for i in range(2, min(n1, n2) + 1):\n        if n1 % i == 0 and n2 % i == 0:\n            if minVal == None or i < minVal:\n                minVal = i\n            if maxVal == None or i > maxVal:\n                maxVal = i\n    return [[minVal], [maxVal]]\n\nprint(findExtremeDivisors(100, 200))",
   "expected": "[[2], [100]]"
  },
  {
   "id": "sel4-q8",
   "groupId": "sel4",
   "type": "output",
   "difficulty": 1,
   "code": "test_list = ['e0', 'e1', 'e2', 'e3', 'e4', 'e5', 'e6']\nprint(test_list[2:])\nprint(test_list[-4:])\nprint(test_list[:-3])",
   "expected": "['e2', 'e3', 'e4', 'e5', 'e6']\n['e3', 'e4', 'e5', 'e6']\n['e0', 'e1', 'e2', 'e3']"
  },
  {
   "id": "sel4-q9",
   "groupId": "sel4",
   "type": "output",
   "difficulty": 2,
   "code": "hamlet = \"to be or not to be\".split()\nprint(sorted(hamlet))\nprint(hamlet.sort())\nprint(hamlet)",
   "expected": "['be', 'be', 'not', 'or', 'to', 'to']\nNone\n['be', 'be', 'not', 'or', 'to', 'to']"
  },
  {
   "id": "sel4-q10",
   "groupId": "sel4",
   "type": "output",
   "difficulty": 2,
   "code": "print(sorted([125, 5, 3125, 625, 25]))\nprint(sorted([\"125\", \"5\", \"3125\", \"625\", \"25\"]))",
   "expected": "[5, 25, 125, 625, 3125]\n['125', '25', '3125', '5', '625']"
  },
  {
   "id": "sel4-q11",
   "groupId": "sel4",
   "type": "output",
   "difficulty": 2,
   "code": "def last_name(name):\n    return name.split(\" \")[1]\n\nnames = [\"Isaac Newton\", \"Marie Curie\", \"Niels Bohr\"]\nprint(sorted(names))\nprint(sorted(names, key=last_name))\nprint(sorted(names, key=len))",
   "expected": "['Isaac Newton', 'Marie Curie', 'Niels Bohr']\n['Niels Bohr', 'Marie Curie', 'Isaac Newton']\n['Niels Bohr', 'Marie Curie', 'Isaac Newton']"
  },
  {
   "id": "sel4-q12",
   "groupId": "sel4",
   "type": "output",
   "difficulty": 1,
   "code": "print([2 ** i for i in range(6)])\nnums = [3, 1, 4, 1, 5, 9, 2, 6, 5]\nprint([num for num in nums if num % 2 == 0])",
   "expected": "[1, 2, 4, 8, 16, 32]\n[4, 2, 6]"
  },
  {
   "id": "sel4-q13",
   "groupId": "sel4",
   "type": "output",
   "difficulty": 2,
   "code": "the_list = ['even' if i % 2 == 0 else 'odd' for i in range(5)]\nprint(the_list)\nx = 7\nflag = True if x > 5 else False\nprint(flag)",
   "expected": "['even', 'odd', 'even', 'odd', 'even']\nTrue"
  },
  {
   "id": "sel4-q14",
   "groupId": "sel4",
   "type": "output",
   "difficulty": 3,
   "code": "pairs = [(x, y) for x in [1, 2, 3] for y in [1, 2, 3] if x != y and x < y]\nprint(pairs)",
   "expected": "[(1, 2), (1, 3), (2, 3)]"
  },
  {
   "id": "sel4-q15",
   "groupId": "sel4",
   "type": "output",
   "difficulty": 1,
   "code": "Techs = ['MIT', 'Caltech']\nIvys = ['Harvard', 'Yale', 'Brown']\nUnivs = [Techs, Ivys]\nUnivs1 = [['MIT', 'Caltech'], ['Harvard', 'Yale', 'Brown']]\nprint(Univs == Univs1)\nprint(Univs[1][0])",
   "expected": "True\nHarvard"
  },
  {
   "id": "sel4-q16",
   "groupId": "sel4",
   "type": "output",
   "difficulty": 3,
   "code": "a = [1, 2, 3]\nb = a\nc = a[:]\na[0] = 99\nprint(b)\nprint(c)\nprint(b is a, c is a)",
   "expected": "[99, 2, 3]\n[1, 2, 3]\nTrue False"
  },
  {
   "id": "sel4k-q1",
   "groupId": "sel4k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "A list is an ordered collection; each value is identified by an index.",
   "code": "",
   "explanation": "",
   "answer": true
  },
  {
   "id": "sel4k-q2",
   "groupId": "sel4k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "The same item can appear more than once in a set.",
   "code": "",
   "explanation": "Set: unordered, no duplicates.",
   "answer": false
  },
  {
   "id": "sel4k-q3",
   "groupId": "sel4k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "According to the slide, a tuple is an unmodifiable list.",
   "code": "",
   "explanation": "",
   "answer": true
  },
  {
   "id": "sel4k-q4",
   "groupId": "sel4k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "`mylist.index(x)` returns -1 if the item is not there.",
   "code": "",
   "explanation": "If the item is not there it raises an error (ValueError). The string method `find()` is the one that returns -1.",
   "answer": false
  },
  {
   "id": "sel4k-q5",
   "groupId": "sel4k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "`list.sort()` returns a new sorted list.",
   "code": "",
   "explanation": "It sorts the list in place and returns `None`.",
   "answer": false
  },
  {
   "id": "sel4k-q6",
   "groupId": "sel4k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "`sorted()` does not change the original list.",
   "code": "",
   "explanation": "",
   "answer": true
  },
  {
   "id": "sel4k-q7",
   "groupId": "sel4k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "`a.insert(0, x)` adds x to the end of the list.",
   "code": "",
   "explanation": "`insert(i, x)` puts x before position i; `insert(0, x)` adds it to the front. To add to the end: `insert(len(a), x)` or `append(x)`.",
   "answer": false
  },
  {
   "id": "sel4k-q8",
   "groupId": "sel4k",
   "type": "tf",
   "difficulty": 2,
   "prompt": "`a[len(a):] = L` is equivalent to `a.extend(L)`.",
   "code": "",
   "explanation": "",
   "answer": true
  },
  {
   "id": "sel4k-q9",
   "groupId": "sel4k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "According to the slide, an array is a container that holds a fixed number of items of the same type.",
   "code": "",
   "explanation": "",
   "answer": true
  },
  {
   "id": "sel4k-q10",
   "groupId": "sel4k",
   "type": "tf",
   "difficulty": 2,
   "prompt": "A list can use another list as an index: `mylist[[0, 2]]`.",
   "code": "",
   "explanation": "TypeError: list indices must be integers or slices, not list.",
   "answer": false
  },
  {
   "id": "sel4k-q11",
   "groupId": "sel4k",
   "type": "tf",
   "difficulty": 2,
   "prompt": "The output of the code below is `['125', '25', '3125', '5', '625']`.",
   "code": "print(sorted([\"125\", \"5\", \"3125\", \"625\", \"25\"]))",
   "explanation": "Strings are compared character by character; '1' < '2' < '3' < '5' < '6'.",
   "answer": true
  },
  {
   "id": "sel4k-q12",
   "groupId": "sel4k",
   "type": "tf",
   "difficulty": 2,
   "prompt": "A ternary expression can contain `elif`.",
   "code": "",
   "explanation": "It only has if and else, and works for single-expression results.",
   "answer": false
  },
  {
   "id": "sel4k-q13",
   "groupId": "sel4k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "A list comprehension is often shorter and more readable than the equivalent loop.",
   "code": "",
   "explanation": "",
   "answer": true
  },
  {
   "id": "sel4k-q14",
   "groupId": "sel4k",
   "type": "mc",
   "difficulty": 1,
   "prompt": "What is the difference between `append` and `extend`?",
   "code": "",
   "explanation": "",
   "choices": [
    "`append` only adds numbers",
    "`append` adds a single object; `extend` adds each item of the argument separately",
    "`extend` adds to the front",
    "There is no difference",
    "`extend` sorts the list"
   ],
   "answer": 1
  },
  {
   "id": "sel4k-q15",
   "groupId": "sel4k",
   "type": "mc",
   "difficulty": 1,
   "prompt": "What does `list.pop()` without an argument do?",
   "code": "",
   "explanation": "",
   "choices": [
    "Removes and returns the last item",
    "Returns the last item but does not remove it",
    "Empties the list",
    "Removes the first item",
    "Raises an error"
   ],
   "answer": 0
  },
  {
   "id": "sel4k-q16",
   "groupId": "sel4k",
   "type": "mc",
   "difficulty": 1,
   "prompt": "Which item does `list.remove(x)` remove?",
   "code": "",
   "explanation": "",
   "choices": [
    "The **first** item with the value x",
    "The last x",
    "The item at index x",
    "A random x",
    "All x's"
   ],
   "answer": 0
  },
  {
   "id": "sel4k-q17",
   "groupId": "sel4k",
   "type": "mc",
   "difficulty": 2,
   "prompt": "What is the output?",
   "code": "test_list = ['e0', 'e1', 'e2', 'e3', 'e4', 'e5', 'e6']\nprint(test_list[:-3])",
   "explanation": "",
   "choices": [
    "['e4', 'e5', 'e6']",
    "['e0', 'e1', 'e2']",
    "['e3', 'e4', 'e5', 'e6']",
    "['e6', 'e5', 'e4']",
    "['e0', 'e1', 'e2', 'e3']"
   ],
   "answer": 4
  },
  {
   "id": "sel4k-q18",
   "groupId": "sel4k",
   "type": "mc",
   "difficulty": 2,
   "prompt": "What is the output?",
   "code": "list1 = [1, 2, 3]\nlist2 = [10, 20]\nlist1.append(list2)\nprint(len(list1), list1[-1])",
   "explanation": "",
   "choices": [
    "4 [10, 20]",
    "4 20",
    "5 [10, 20]",
    "5 20",
    "3 [10, 20]"
   ],
   "answer": 0
  },
  {
   "id": "sel4k-q19",
   "groupId": "sel4k",
   "type": "mc",
   "difficulty": 2,
   "prompt": "What is a **sort key**?",
   "code": "",
   "explanation": "E.g. `key=last_name` to sort names by surname.",
   "choices": [
    "The name of the sorting algorithm",
    "A function that reverses the list",
    "A key in a dictionary",
    "Another value used instead of the actual values when sorting the list",
    "The first item of the list"
   ],
   "answer": 3
  },
  {
   "id": "sel4k-q20",
   "groupId": "sel4k",
   "type": "mc",
   "difficulty": 2,
   "prompt": "What is the output?",
   "code": "names = [\"Isaac Newton\", \"Fred Newton\", \"Niels Bohr\"]\nprint(sorted(names, key=len))",
   "explanation": "",
   "choices": [
    "['Bohr', 'Newton', 'Newton']",
    "['Fred Newton', 'Isaac Newton', 'Niels Bohr']",
    "['Niels Bohr', 'Fred Newton', 'Isaac Newton']",
    "['Niels Bohr', 'Isaac Newton', 'Fred Newton']",
    "['Isaac Newton', 'Fred Newton', 'Niels Bohr']"
   ],
   "answer": 2
  },
  {
   "id": "sel4k-q21",
   "groupId": "sel4k",
   "type": "mc",
   "difficulty": 2,
   "prompt": "In a comprehension of the form `[(x, y) for x in seq1 for y in seq2 if cond]`, which part is **required**?",
   "code": "",
   "explanation": "Syntax: an expression + at least one for + zero or more for/if clauses.",
   "choices": [
    "The `else` part",
    "Two `for` clauses",
    "At least one `for` clause",
    "The tuple in parentheses",
    "The `if` condition"
   ],
   "answer": 2
  },
  {
   "id": "sel4k-q22",
   "groupId": "sel4k",
   "type": "mc",
   "difficulty": 1,
   "prompt": "What does the keyword `None` represent?",
   "code": "",
   "explanation": "",
   "choices": [
    "A null (no value) value",
    "The empty string",
    "Zero",
    "False",
    "The empty list"
   ],
   "answer": 0
  },
  {
   "id": "sel4k-q23",
   "groupId": "sel4k",
   "type": "mc",
   "difficulty": 1,
   "prompt": "What is the output?",
   "code": "nums = [3, 1, 4, 1, 5, 9, 2, 6, 5]\nprint([n for n in nums if n % 2 == 0])",
   "explanation": "",
   "choices": [
    "[2, 4, 6]",
    "[3, 1, 1, 5, 9, 5]",
    "[4, 6]",
    "[1, 3, 5]",
    "[4, 2, 6]"
   ],
   "answer": 4
  },
  {
   "id": "sel5-q1",
   "groupId": "sel5",
   "type": "output",
   "difficulty": 2,
   "code": "t1 = (1, 'two', 3)\nt2 = (t1, 3.25)\nprint(t2)\nprint(t1 + t2)\nprint((t1 + t2)[3])\nprint((t1 + t2)[2:5])",
   "expected": "((1, 'two', 3), 3.25)\n(1, 'two', 3, (1, 'two', 3), 3.25)\n(1, 'two', 3)\n(3, (1, 'two', 3), 3.25)"
  },
  {
   "id": "sel5-q2",
   "groupId": "sel5",
   "type": "output",
   "difficulty": 2,
   "code": "julia = (\"Julia\", \"Roberts\", 1967, \"Duplicity\", 2009, \"Actress\", \"Atlanta, Georgia\")\nprint(julia[2])\nprint(len(julia))\njulia = julia[:3] + (\"Eat Pray Love\", 2010) + julia[5:]\nprint(julia[2:6])",
   "expected": "1967\n7\n(1967, 'Eat Pray Love', 2010, 'Actress')"
  },
  {
   "id": "sel5-q3",
   "groupId": "sel5",
   "type": "output",
   "difficulty": 3,
   "code": "print((1, 2, 3) < (2, 2, 3))\nprint((2, 2, 20) <= (2, 2, 2))\nprint((1, 2, 3) < (1, 2, 3, 4))\nprint(('cat', 'dog', 'goat') > ('dog', 'cat', 'goat'))\nprint((1, 'cat', (1, 2, 3)) > (0, 'bird', (1, 2, 0)))",
   "expected": "True\nFalse\nTrue\nFalse\nTrue"
  },
  {
   "id": "sel5-q4",
   "groupId": "sel5",
   "type": "output",
   "difficulty": 1,
   "code": "a = 10\nb = 5\n(a, b) = (b, a)\nprint(a, b)",
   "expected": "5 10"
  },
  {
   "id": "sel5-q5",
   "groupId": "sel5",
   "type": "output",
   "difficulty": 2,
   "code": "(x, y, z) = 'cat'\nprint(x, y, z)\n(x, y, z) = (2 * 'cat', 0.5, [1, 2, 3])\nprint(x, y, z)",
   "expected": "c a t\ncatcat 0.5 [1, 2, 3]"
  },
  {
   "id": "sel5-q6",
   "groupId": "sel5",
   "type": "output",
   "difficulty": 1,
   "code": "email = 'person@email.edu.tr'\nprint(email.split('@'))\n(user, domain) = email.split('@')\nprint(user)\nprint(domain)",
   "expected": "['person', 'email.edu.tr']\nperson\nemail.edu.tr"
  },
  {
   "id": "sel5-q7",
   "groupId": "sel5",
   "type": "output",
   "difficulty": 2,
   "code": "def five_numbers(t):\n    t.sort()\n    n = len(t)\n    return (t[0], t[n // 4], t[n // 2], t[(3 * n) // 4], t[-1])\n\nprint(five_numbers([7, 1, 5, 3, 2, 6, 4]))",
   "expected": "(1, 2, 4, 6, 7)"
  },
  {
   "id": "sel5-q8",
   "groupId": "sel5",
   "type": "output",
   "difficulty": 2,
   "code": "t = divmod(13, 4)\nprint(t)\n(quotient, remainder) = divmod(13, 4)\nprint(quotient, remainder)\npair = (13, 4)\nprint(divmod(*pair))",
   "expected": "(3, 1)\n3 1\n(3, 1)"
  },
  {
   "id": "sel5-q9",
   "groupId": "sel5",
   "type": "output",
   "difficulty": 2,
   "code": "def findDivisors(n1, n2):\n    divisors = ()\n    for i in range(1, min(n1, n2) + 1):\n        if n1 % i == 0 and n2 % i == 0:\n            divisors = divisors + (i,)\n    return divisors\n\ndivisors = findDivisors(20, 100)\nprint(divisors)\ntotal = 0\nfor d in divisors:\n    total += d\nprint(total)",
   "expected": "(1, 2, 4, 5, 10, 20)\n42"
  },
  {
   "id": "sel5-q10",
   "groupId": "sel5",
   "type": "output",
   "difficulty": 2,
   "code": "def my_min(*args):\n    return min(args)\n\ndef print_all(*args):\n    print(args)\n\nprint(my_min(4, 5, 6, 10))\nprint_all('cat', 'dog', 'bird')\nprint_all()",
   "expected": "4\n('cat', 'dog', 'bird')\n()"
  },
  {
   "id": "sel5-q11",
   "groupId": "sel5",
   "type": "output",
   "difficulty": 2,
   "code": "for tup in zip(['a', 'b', 'c'], [1, 2, 3, 4]):\n    print(tup)\nprint(list(zip([1, 2], 'xy', [True, False])))",
   "expected": "('a', 1)\n('b', 2)\n('c', 3)\n[(1, 'x', True), (2, 'y', False)]"
  },
  {
   "id": "sel5-q12",
   "groupId": "sel5",
   "type": "output",
   "difficulty": 2,
   "code": "def count_matches(s, t):\n    cnt = 0\n    for (a, b) in zip(s, t):\n        if a == b:\n            cnt += 1\n    return cnt\n\nprint(count_matches([1, 1, 2, 3, 5], [1, 2, 3, 4, 5]))\nprint(count_matches([1, 2, 3, 4, 5], [1, 2, 3]))",
   "expected": "2\n3"
  },
  {
   "id": "sel5-q13",
   "groupId": "sel5",
   "type": "output",
   "difficulty": 1,
   "code": "for t in enumerate('goat'):\n    print(t)",
   "expected": "(0, 'g')\n(1, 'o')\n(2, 'a')\n(3, 't')"
  },
  {
   "id": "sel5-q14",
   "groupId": "sel5",
   "type": "output",
   "difficulty": 2,
   "code": "odd = set([1, 3, 5])\nprime = set([2, 3, 5])\nprint(4 in prime)\nprint(odd | prime)\nprint(odd & prime)\nprint(odd - prime)\nprint(odd ^ prime)",
   "expected": "False\n{1, 2, 3, 5}\n{3, 5}\n{1}\n{1, 2}"
  },
  {
   "id": "sel5-q15",
   "groupId": "sel5",
   "type": "output",
   "difficulty": 2,
   "code": "z = set([5, 6, 7, 8])\ny = set([1, 2, 3, \"foo\", 1, 5])\nk = z & y\nj = z | y\nm = y - z\nz.add(9)\nprint(k)\nprint(len(j), len(y))\nprint(\"foo\" in m, 5 in m)\nprint(z)",
   "expected": "{5}\n8 5\nTrue False\n{5, 6, 7, 8, 9}"
  },
  {
   "id": "sel5-q16",
   "groupId": "sel5",
   "type": "output",
   "difficulty": 1,
   "code": "msku2name = dict()\nmsku2name['aeinstein'] = 'Albert Einstein'\nmsku2name['enoether'] = 'Emmy Noether'\nmsku2name['cshannon'] = 'Claude Shannon'\nmsku2name['enoether'] = 'Amalie Emmy Noether'\nprint(msku2name['enoether'])\nprint(len(msku2name))\nprint('akolmogorov' in msku2name)",
   "expected": "Amalie Emmy Noether\n3\nFalse"
  },
  {
   "id": "sel5-q17",
   "groupId": "sel5",
   "type": "output",
   "difficulty": 2,
   "code": "times_table = dict()\nfor x in range(1, 13):\n    if x not in times_table:\n        times_table[x] = dict()\n    for y in range(1, 13):\n        times_table[x][y] = x * y\nprint(times_table[7][9])\nprint(len(times_table), len(times_table[3]))",
   "expected": "63\n12 12"
  },
  {
   "id": "sel5-q18",
   "groupId": "sel5",
   "type": "output",
   "difficulty": 2,
   "code": "d = dict()\nanimals = ['cat', 'dog', 'bird']\ntry:\n    d[animals] = 1.61803\nexcept TypeError:\n    print(\"TypeError\")\nd[tuple(animals)] = 1.61803\nprint(d)",
   "expected": "TypeError\n{('cat', 'dog', 'bird'): 1.61803}"
  },
  {
   "id": "sel5-q19",
   "groupId": "sel5",
   "type": "output",
   "difficulty": 3,
   "code": "s = 'goat'\nfor i in range(len(s)):\n    print((i, s[i]), end=\" \")\nprint()\nprint(list(enumerate(s)) == [(i, s[i]) for i in range(len(s))])",
   "expected": "(0, 'g') (1, 'o') (2, 'a') (3, 't') \nTrue"
  },
  {
   "id": "sel5k-q1",
   "groupId": "sel5k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "Lists are immutable; tuples are mutable.",
   "code": "",
   "explanation": "The opposite: tuples are immutable, lists are mutable.",
   "answer": false
  },
  {
   "id": "sel5k-q2",
   "groupId": "sel5k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "A trailing comma is needed when writing a one-item tuple: `(i,)`.",
   "code": "",
   "explanation": "`(42)` is just an integer.",
   "answer": true
  },
  {
   "id": "sel5k-q3",
   "groupId": "sel5k",
   "type": "tf",
   "difficulty": 2,
   "prompt": "The output of the code below is `False`.",
   "code": "print((1, 2, 3) < (1, 2, 3, 4))",
   "explanation": "Tuple comparison works like strings: the tuple that is a 'prefix' comes first, so it is True.",
   "answer": false
  },
  {
   "id": "sel5k-q4",
   "groupId": "sel5k",
   "type": "tf",
   "difficulty": 2,
   "prompt": "Tuple assignment also works when the right side is any sequence (list, string...), as long as the numbers of items are equal.",
   "code": "",
   "explanation": "E.g. `(x, y, z) = 'cat'` → x='c', y='a', z='t'.",
   "answer": true
  },
  {
   "id": "sel5k-q5",
   "groupId": "sel5k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "With arguments of different lengths, `zip` uses the longest one.",
   "code": "",
   "explanation": "It stops at the shortest one.",
   "answer": false
  },
  {
   "id": "sel5k-q6",
   "groupId": "sel5k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "A specific item of a set can be accessed by index (`myset[0]`).",
   "code": "",
   "explanation": "",
   "answer": false
  },
  {
   "id": "sel5k-q7",
   "groupId": "sel5k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "`myset.discard(x)` raises an error if x is not in the set.",
   "code": "",
   "explanation": "`discard` never raises an error; `remove` does.",
   "answer": false
  },
  {
   "id": "sel5k-q8",
   "groupId": "sel5k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "`myset.remove(x)` raises an error if x is not in the set.",
   "code": "",
   "explanation": "",
   "answer": true
  },
  {
   "id": "sel5k-q9",
   "groupId": "sel5k",
   "type": "tf",
   "difficulty": 2,
   "prompt": "Set items must be immutable values; that is why a list cannot be a set item.",
   "code": "",
   "explanation": "They can be int, float, bool, string or tuple; not list, set or dict.",
   "answer": true
  },
  {
   "id": "sel5k-q10",
   "groupId": "sel5k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "In a dictionary each key maps to only **one** value.",
   "code": "",
   "explanation": "",
   "answer": true
  },
  {
   "id": "sel5k-q11",
   "groupId": "sel5k",
   "type": "tf",
   "difficulty": 2,
   "prompt": "Checking membership with `in` is much faster for a dictionary than for a list, because a dictionary uses a hash table.",
   "code": "",
   "explanation": "A list is checked item by item (linear time); for a dictionary the time is almost constant.",
   "answer": true
  },
  {
   "id": "sel5k-q12",
   "groupId": "sel5k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "A list can be a dictionary key.",
   "code": "",
   "explanation": "TypeError: unhashable type: 'list'. Keys must be hashable.",
   "answer": false
  },
  {
   "id": "sel5k-q13",
   "groupId": "sel5k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "Dictionary values can only be numbers or strings.",
   "code": "",
   "explanation": "Values can be almost anything: lists, even other dictionaries (e.g. `times_table[7][9]`).",
   "answer": false
  },
  {
   "id": "sel5k-q14",
   "groupId": "sel5k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "The output of the code below is `(3, 1)`.",
   "code": "print(divmod(13, 4))",
   "explanation": "divmod gives the quotient and the remainder as a tuple.",
   "answer": true
  },
  {
   "id": "sel5k-q15",
   "groupId": "sel5k",
   "type": "mc",
   "difficulty": 2,
   "prompt": "For `t = (13, 4)`, which is the correct way to call divmod?",
   "code": "",
   "explanation": "`*t` scatters the tuple into arguments. `divmod(t)` gives a TypeError.",
   "choices": [
    "`divmod(t[0])`",
    "`divmod(t)`",
    "`*divmod(t)`",
    "`divmod(*t)`",
    "`divmod(**t)`"
   ],
   "answer": 3
  },
  {
   "id": "sel5k-q16",
   "groupId": "sel5k",
   "type": "mc",
   "difficulty": 1,
   "prompt": "What does a `*` before a parameter name in a function definition do?",
   "code": "",
   "explanation": "",
   "choices": [
    "Gathers all given arguments into a tuple",
    "Makes the parameter global",
    "Multiplies",
    "Makes the parameter required",
    "Turns the parameter into a dictionary"
   ],
   "answer": 0
  },
  {
   "id": "sel5k-q17",
   "groupId": "sel5k",
   "type": "mc",
   "difficulty": 2,
   "prompt": "According to the slide, when should a **list** be used instead of a tuple?",
   "code": "",
   "explanation": "",
   "choices": [
    "When doing multiple assignment",
    "When the collection will never change",
    "When the length is not known in advance or there will be frequent updates",
    "When the collection needs to be a dictionary key",
    "When taking a variable number of arguments"
   ],
   "answer": 2
  },
  {
   "id": "sel5k-q18",
   "groupId": "sel5k",
   "type": "mc",
   "difficulty": 1,
   "prompt": "What is the output?",
   "code": "odd = set([1, 3, 5])\nprime = set([2, 3, 5])\nprint(odd - prime)",
   "explanation": "",
   "choices": [
    "{1, 2, 3, 5}",
    "{3, 5}",
    "{2}",
    "{1, 2}",
    "{1}"
   ],
   "answer": 4
  },
  {
   "id": "sel5k-q19",
   "groupId": "sel5k",
   "type": "mc",
   "difficulty": 1,
   "prompt": "Which operator gives the symmetric difference (items that are in only one of the sets)?",
   "code": "",
   "explanation": "",
   "choices": [
    "`^`",
    "`-`",
    "`&`",
    "`|`",
    "`~`"
   ],
   "answer": 0
  },
  {
   "id": "sel5k-q20",
   "groupId": "sel5k",
   "type": "mc",
   "difficulty": 1,
   "prompt": "What is the output?",
   "code": "print(list(enumerate('goat'))[0])",
   "explanation": "",
   "choices": [
    "0",
    "(1, 'g')",
    "'g'",
    "(0, 'g')",
    "('g', 0)"
   ],
   "answer": 3
  },
  {
   "id": "sel5k-q21",
   "groupId": "sel5k",
   "type": "mc",
   "difficulty": 2,
   "prompt": "What does the time of searching a list with `in` depend on?",
   "code": "",
   "explanation": "",
   "choices": [
    "Nothing, it is always constant",
    "The length of the list (linear)",
    "The type of the item",
    "The computer's clock",
    "The hash value"
   ],
   "answer": 1
  },
  {
   "id": "sel5k-q22",
   "groupId": "sel5k",
   "type": "mc",
   "difficulty": 2,
   "prompt": "What is the output?",
   "code": "(x, y, z) = 'cat'\nprint(y)",
   "explanation": "",
   "choices": [
    "c",
    "cat",
    "ValueError",
    "a",
    "t"
   ],
   "answer": 3
  },
  {
   "id": "sel5k-q23",
   "groupId": "sel5k",
   "type": "mc",
   "difficulty": 1,
   "prompt": "Which one **cannot** be a set item?",
   "code": "",
   "explanation": "",
   "choices": [
    "`(1, 2)`",
    "`3.14`",
    "`[1, 2]`",
    "`True`",
    "`'abc'`"
   ],
   "answer": 2
  },
  {
   "id": "sel5k-q24",
   "groupId": "sel5k",
   "type": "mc",
   "difficulty": 1,
   "prompt": "Which one creates an empty **dictionary**?",
   "code": "",
   "explanation": "",
   "choices": [
    "`set()`",
    "`()`",
    "`dict()`",
    "`set([])`",
    "`[]`"
   ],
   "answer": 2
  },
  {
   "id": "sel6-q1",
   "groupId": "sel6",
   "type": "output",
   "difficulty": 2,
   "code": "from math import pi, sqrt\n\ndef area(r, shape_constant):\n    return r * r * shape_constant\n\ndef area_square(r):\n    return area(r, 1)\n\ndef area_circle(r):\n    return area(r, pi)\n\nprint(area_square(3))\nprint(round(area_circle(1), 2))",
   "expected": "9\n3.14"
  },
  {
   "id": "sel6-q2",
   "groupId": "sel6",
   "type": "output",
   "difficulty": 2,
   "code": "def summation(n, term):\n    total, k = 0, 1\n    while k <= n:\n        total, k = total + term(k), k + 1\n    return total\n\ndef identity(k):\n    return k\n\ndef cube(k):\n    return pow(k, 3)\n\nprint(summation(5, cube))\nprint(summation(5, identity))",
   "expected": "225\n15"
  },
  {
   "id": "sel6-q3",
   "groupId": "sel6",
   "type": "output",
   "difficulty": 1,
   "code": "def make_adder(n):\n    def adder(k):\n        return k + n\n    return adder\n\nadd_three = make_adder(3)\nprint(add_three(4))\nprint(make_adder(10)(5))",
   "expected": "7\n15"
  },
  {
   "id": "sel6-q4",
   "groupId": "sel6",
   "type": "output",
   "difficulty": 1,
   "code": "square = lambda x: x * x\nprint(square(4))\nadd = lambda x, y: x + y\nprint(add(2, 3))",
   "expected": "16\n5"
  },
  {
   "id": "sel6-q5",
   "groupId": "sel6",
   "type": "output",
   "difficulty": 1,
   "code": "odds = filter(lambda x: x % 2 != 0, range(11))\nprint(list(odds))",
   "expected": "[1, 3, 5, 7, 9]"
  },
  {
   "id": "sel6-q6",
   "groupId": "sel6",
   "type": "output",
   "difficulty": 2,
   "code": "def is_prime(n):\n    if n < 2:\n        return False\n    for d in range(2, n):\n        if n % d == 0:\n            return False\n    return True\n\nprimes = filter(is_prime, range(11))\nprint(list(primes))",
   "expected": "[2, 3, 5, 7]"
  },
  {
   "id": "sel6-q7",
   "groupId": "sel6",
   "type": "output",
   "difficulty": 1,
   "code": "squares = map(lambda x: x ** 2, range(6))\nprint([i for i in squares])",
   "expected": "[0, 1, 4, 9, 16, 25]"
  },
  {
   "id": "sel6-q8",
   "groupId": "sel6",
   "type": "output",
   "difficulty": 2,
   "code": "import functools\ntotal = functools.reduce(lambda x, y: x + y, range(11))\nprint(total)\nproduct = functools.reduce(lambda x, y: x * y, [1, 2, 3, 4])\nprint(product)",
   "expected": "55\n24"
  },
  {
   "id": "sel6-q9",
   "groupId": "sel6",
   "type": "output",
   "difficulty": 3,
   "code": "print(round(1.23))\nprint(round(1.23, 1))\nprint(round(1.23, 0))\nprint(round(2.5), round(3.5))",
   "expected": "1\n1.2\n1.0\n2 4"
  },
  {
   "id": "sel6-q10",
   "groupId": "sel6",
   "type": "output",
   "difficulty": 2,
   "code": "def sum_naturals(n):\n    total, k = 0, 1\n    while k <= n:\n        total, k = total + k, k + 1\n    return total\n\ndef sum_cubes(n):\n    total, k = 0, 1\n    while k <= n:\n        total, k = total + pow(k, 3), k + 1\n    return total\n\nprint(sum_naturals(5), sum_cubes(5))",
   "expected": "15 225"
  },
  {
   "id": "sel6-q11",
   "groupId": "sel6",
   "type": "output",
   "difficulty": 2,
   "code": "print(list(map(lambda x, y: x + y, [1, 2, 3], [10, 20, 30])))\nprint(list(map(str.upper, [\"a\", \"b\"])))",
   "expected": "[11, 22, 33]\n['A', 'B']"
  },
  {
   "id": "sel6-q12",
   "groupId": "sel6",
   "type": "output",
   "difficulty": 2,
   "code": "def make_adder(n):\n    return lambda k: n + k\n\nadders = [make_adder(i) for i in range(3)]\nprint([f(10) for f in adders])",
   "expected": "[10, 11, 12]"
  },
  {
   "id": "sel6-q13",
   "groupId": "sel6",
   "type": "output",
   "difficulty": 3,
   "code": "def compose(f, g):\n    return lambda x: f(g(x))\n\ninc = lambda x: x + 1\ndouble = lambda x: x * 2\nprint(compose(inc, double)(5))\nprint(compose(double, inc)(5))",
   "expected": "11\n12"
  },
  {
   "id": "sel6k-q1",
   "groupId": "sel6k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "The **domain** of a function is the set of all inputs it can take.",
   "code": "",
   "explanation": "",
   "answer": true
  },
  {
   "id": "sel6k-q2",
   "groupId": "sel6k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "The **range** of a function is the set of all inputs it can take.",
   "code": "",
   "explanation": "The set of inputs is the domain; the range is the set of outputs.",
   "answer": false
  },
  {
   "id": "sel6k-q3",
   "groupId": "sel6k",
   "type": "tf",
   "difficulty": 2,
   "prompt": "The behavior of a pure function is the relationship it creates between input and output.",
   "code": "",
   "explanation": "",
   "answer": true
  },
  {
   "id": "sel6k-q4",
   "groupId": "sel6k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "The `return` keyword is used in lambda expressions.",
   "code": "",
   "explanation": "There is no return in a lambda; the value of the expression is returned automatically.",
   "answer": false
  },
  {
   "id": "sel6k-q5",
   "groupId": "sel6k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "The body of a lambda expression must be a single expression.",
   "code": "",
   "explanation": "In Python a lambda cannot contain statements.",
   "answer": true
  },
  {
   "id": "sel6k-q6",
   "groupId": "sel6k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "`filter(f, seq)` gives the items for which `f(item)` is **False**.",
   "code": "",
   "explanation": "filter keeps the items for which f(item) is True.",
   "answer": false
  },
  {
   "id": "sel6k-q7",
   "groupId": "sel6k",
   "type": "tf",
   "difficulty": 2,
   "prompt": "In Python 3 `map(f, seq)` returns a list directly.",
   "code": "",
   "explanation": "It returns a map object (iterator); `list(...)` is needed to turn it into a list.",
   "answer": false
  },
  {
   "id": "sel6k-q8",
   "groupId": "sel6k",
   "type": "tf",
   "difficulty": 2,
   "prompt": "`functools.reduce(f, seq)` reduces the sequence to a single value by applying the two-argument `f` from left to right.",
   "code": "",
   "explanation": "",
   "answer": true
  },
  {
   "id": "sel6k-q9",
   "groupId": "sel6k",
   "type": "tf",
   "difficulty": 2,
   "prompt": "Between lambda and def, only the def statement gives the function an intrinsic name.",
   "code": "",
   "explanation": "Both create functions with the same behavior; the only difference is the name (visible when the function is printed).",
   "answer": true
  },
  {
   "id": "sel6k-q10",
   "groupId": "sel6k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "A function can take another function as an argument and can return a function.",
   "code": "",
   "explanation": "",
   "answer": true
  },
  {
   "id": "sel6k-q11",
   "groupId": "sel6k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "The output of the code below is `1.2`.",
   "code": "print(round(1.23, 1))",
   "explanation": "",
   "answer": true
  },
  {
   "id": "sel6k-q12",
   "groupId": "sel6k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "According to the DRY principle, an operation should be written once but be runnable many times.",
   "code": "",
   "explanation": "",
   "answer": true
  },
  {
   "id": "sel6k-q13",
   "groupId": "sel6k",
   "type": "mc",
   "difficulty": 1,
   "prompt": "What is a higher-order function?",
   "code": "",
   "explanation": "",
   "choices": [
    "A recursive function",
    "A function that only works with numbers",
    "A function that takes functions as arguments or returns a function",
    "A very long function",
    "A function that uses global variables"
   ],
   "answer": 2
  },
  {
   "id": "sel6k-q14",
   "groupId": "sel6k",
   "type": "mc",
   "difficulty": 2,
   "prompt": "In the `summation(n, term)` example, what is the `term` parameter bound to?",
   "code": "",
   "explanation": "'A formal parameter that will be bound to a function.'",
   "choices": [
    "None",
    "A function",
    "A list",
    "A string",
    "A number"
   ],
   "answer": 1
  },
  {
   "id": "sel6k-q15",
   "groupId": "sel6k",
   "type": "mc",
   "difficulty": 2,
   "prompt": "What is the output?",
   "code": "def summation(n, term):\n    total, k = 0, 1\n    while k <= n:\n        total, k = total + term(k), k + 1\n    return total\n\nprint(summation(3, lambda k: k * k))",
   "explanation": "1 + 4 + 9 = 14.",
   "choices": [
    "9",
    "27",
    "36",
    "14",
    "6"
   ],
   "answer": 3
  },
  {
   "id": "sel6k-q16",
   "groupId": "sel6k",
   "type": "mc",
   "difficulty": 1,
   "prompt": "What is the output?",
   "code": "def make_adder(n):\n    def adder(k):\n        return k + n\n    return adder\n\nprint(make_adder(3)(4))",
   "explanation": "",
   "choices": [
    "34",
    "4",
    "12",
    "3",
    "7"
   ],
   "answer": 4
  },
  {
   "id": "sel6k-q17",
   "groupId": "sel6k",
   "type": "mc",
   "difficulty": 2,
   "prompt": "What is the output?",
   "code": "import functools\nprint(functools.reduce(lambda x, y: x + y, range(11)))",
   "explanation": "",
   "choices": [
    "45",
    "10",
    "66",
    "55",
    "11"
   ],
   "answer": 3
  },
  {
   "id": "sel6k-q18",
   "groupId": "sel6k",
   "type": "mc",
   "difficulty": 1,
   "prompt": "According to the function design guide, each function should...",
   "code": "",
   "explanation": "",
   "choices": [
    "Use global variables",
    "Be at least 20 lines long",
    "Do as much work as possible",
    "Do exactly one job but be applicable to many related cases",
    "Be called only once"
   ],
   "answer": 3
  },
  {
   "id": "sel6k-q19",
   "groupId": "sel6k",
   "type": "mc",
   "difficulty": 2,
   "prompt": "How does `adder` inside `make_adder` access the variable `n`?",
   "code": "",
   "explanation": "",
   "choices": [
    "Because it can refer to names in the enclosing function (closure)",
    "Because n is global",
    "Because n is given as a parameter",
    "Because n is a class attribute",
    "It cannot, it raises an error"
   ],
   "answer": 0
  },
  {
   "id": "sel6k-q20",
   "groupId": "sel6k",
   "type": "mc",
   "difficulty": 1,
   "prompt": "What is the output?",
   "code": "print(list(filter(lambda x: x % 3 == 0, range(10))))",
   "explanation": "",
   "choices": [
    "[1, 2, 4, 5, 7, 8]",
    "[True, False, ...]",
    "[3, 6, 9]",
    "[0, 1, 2]",
    "[0, 3, 6, 9]"
   ],
   "answer": 4
  },
  {
   "id": "sel6k-q21",
   "groupId": "sel6k",
   "type": "mc",
   "difficulty": 2,
   "prompt": "In the area example, what does the function `area(r, shape_constant)` provide?",
   "code": "",
   "explanation": "'Finding common structure allows for shared implementation!'",
   "choices": [
    "Making lambda usage mandatory",
    "Faster execution",
    "Reducing global variables",
    "Collecting the common structure into a single shared implementation",
    "Computing the area of circles only"
   ],
   "answer": 3
  },
  {
   "id": "sel6k-q22",
   "groupId": "sel6k",
   "type": "mc",
   "difficulty": 2,
   "prompt": "What is the output?",
   "code": "squares = map(lambda x: x ** 2, range(4))\nprint(list(squares))\nprint(list(squares))",
   "explanation": "A map object is used up once; no items are left for the second list.",
   "choices": [
    "[0, 1, 4, 9]\n[]",
    "[1, 4, 9, 16]\n[]",
    "[0, 1, 4, 9]",
    "<map object>\n[0, 1, 4, 9]",
    "[0, 1, 4, 9]\n[0, 1, 4, 9]"
   ],
   "answer": 0
  },
  {
   "id": "sel10-q1",
   "groupId": "sel10",
   "type": "output",
   "difficulty": 1,
   "code": "f = open('animals.txt', 'w')\nf.write('cat\\n')\nf.write('dog\\n')\nf.write('bird\\n')\nf.close()\nf = open('animals.txt', 'r')\nfor line in f:\n    print(line, end='')\nf.close()",
   "expected": "cat\ndog\nbird"
  },
  {
   "id": "sel10-q2",
   "groupId": "sel10",
   "type": "output",
   "difficulty": 2,
   "code": "f = open('animals.txt', 'w')\nprint(f.write('cat\\n'))\nprint(f.write('goat\\n'))\nf.close()",
   "expected": "4\n5"
  },
  {
   "id": "sel10-q3",
   "groupId": "sel10",
   "type": "output",
   "difficulty": 2,
   "code": "with open('demo.txt', 'w') as f:\n    f.write('This is a demo file.\\n')\n    f.write('Here is the second line.\\n')\n\nf = open('demo.txt')\nprint(repr(f.readline()))\nprint(repr(f.readline()))\nprint(repr(f.readline()))\nf.close()",
   "expected": "'This is a demo file.\\n'\n'Here is the second line.\\n'\n''"
  },
  {
   "id": "sel10-q4",
   "groupId": "sel10",
   "type": "output",
   "difficulty": 2,
   "code": "with open('thesis.txt', 'w') as f:\n    f.write('Python is fun.\\nFiles store data,\\nfor later use.\\n')\n\nmyfile = open('thesis.txt')\nnum_words = 0\nfor line_of_text in myfile:\n    word_list = line_of_text.split()\n    num_words += len(word_list)\nmyfile.close()\nprint(\"Total words in file:\", num_words)",
   "expected": "Total words in file: 9"
  },
  {
   "id": "sel10-q5",
   "groupId": "sel10",
   "type": "output",
   "difficulty": 3,
   "code": "with open('data.txt', 'w') as f:\n    f.write('a\\nb\\nc\\n')\n\nmyfile = open('data.txt')\nfirst = 0\nfor line in myfile:\n    first += 1\nsecond = 0\nfor line in myfile:\n    second += 1\nmyfile.close()\nprint(first, second)",
   "expected": "3 0"
  },
  {
   "id": "sel10-q6",
   "groupId": "sel10",
   "type": "output",
   "difficulty": 2,
   "code": "nameHandle = open('characters.txt', 'w')\nnameHandle.write('Jerry\\n')\nnameHandle.write('Beth\\n')\nnameHandle.close()\nnameHandle = open('characters.txt', 'a')\nnameHandle.write('Rick\\n')\nnameHandle.write('Morty\\n')\nnameHandle.close()\nnameHandle = open('characters.txt', 'r')\nfor line in nameHandle:\n    print(line[:-1])\nnameHandle.close()",
   "expected": "Jerry\nBeth\nRick\nMorty"
  },
  {
   "id": "sel10-q7",
   "groupId": "sel10",
   "type": "output",
   "difficulty": 2,
   "code": "x = 23\nprint('x = %d' % x)\nanimal = 'unicorn'\nprint('My pet %s' % animal)\na = 2.718\nb = 1.618\nprint('%.3f divided by %.3f is %.2f' % (a, b, a / b))",
   "expected": "x = 23\nMy pet unicorn\n2.718 divided by 1.618 is 1.68"
  },
  {
   "id": "sel10-q8",
   "groupId": "sel10",
   "type": "output",
   "difficulty": 3,
   "code": "f = open(\"digits.txt\", \"w\")\nf.write(\"0\\n1\\n2\\n3\\n4\\n5\\n6\\n7\\n8\\n9\\n\")\nf.close()\nf = open(\"digits.txt\", \"r\")\nline = f.readline()\nprint(f.tell())\nf.seek(10)\nprint(f.readline(), end=\"\")\nprint(f.tell())\nf.close()",
   "expected": "2\n5\n12"
  },
  {
   "id": "sel10-q9",
   "groupId": "sel10",
   "type": "output",
   "difficulty": 2,
   "code": "import os\nwith open('exists_demo.txt', 'w') as f:\n    f.write('hi')\nprint(os.path.exists('exists_demo.txt'))\nprint(os.path.exists('no_such_file_123.txt'))\nprint(os.path.isfile('exists_demo.txt'))",
   "expected": "True\nFalse\nTrue"
  },
  {
   "id": "sel10-q10",
   "groupId": "sel10",
   "type": "output",
   "difficulty": 2,
   "code": "f = open('lines.txt', 'w')\nf.writelines(['one\\n', 'two\\n', 'three\\n'])\nf.close()\nf = open('lines.txt', 'r')\nprint(f.readlines())\nf.close()",
   "expected": "['one\\n', 'two\\n', 'three\\n']"
  },
  {
   "id": "sel10-q11",
   "groupId": "sel10",
   "type": "output",
   "difficulty": 3,
   "code": "x, y = 2.0, 4.0\ntry:\n    print('%f divided by %f is %f' % (x, y))\nexcept TypeError:\n    print('TypeError')\nprint('%.1f / %.1f = %.2f' % (x, y, x / y))",
   "expected": "TypeError\n2.0 / 4.0 = 0.50"
  },
  {
   "id": "sel10-q12",
   "groupId": "sel10",
   "type": "output",
   "difficulty": 3,
   "code": "f = open('animals.txt', 'w')\ntry:\n    f.read()\nexcept Exception as e:\n    print(type(e).__name__)\nf.close()",
   "expected": "UnsupportedOperation"
  },
  {
   "id": "sel10k-q1",
   "groupId": "sel10k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "An absolute file name gives the exact location of the file on disk; it starts with `/` on Unix and `C:\\` on Windows.",
   "code": "",
   "explanation": "",
   "answer": true
  },
  {
   "id": "sel10k-q2",
   "groupId": "sel10k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "According to the slide, a relative file name is usually a better choice.",
   "code": "",
   "explanation": "Absolute paths break when files are moved or the program runs on another computer.",
   "answer": true
  },
  {
   "id": "sel10k-q3",
   "groupId": "sel10k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "`os.getcwd()` changes the working directory.",
   "code": "",
   "explanation": "`getcwd` returns the current directory; `os.chdir()` is the one that changes it.",
   "answer": false
  },
  {
   "id": "sel10k-q4",
   "groupId": "sel10k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "If a file opened in 'w' mode already exists, its old content is deleted.",
   "code": "",
   "explanation": "",
   "answer": true
  },
  {
   "id": "sel10k-q5",
   "groupId": "sel10k",
   "type": "tf",
   "difficulty": 2,
   "prompt": "`f.write()` returns the number of characters it wrote to the file.",
   "code": "",
   "explanation": "`'\\n'` counts as one character.",
   "answer": true
  },
  {
   "id": "sel10k-q6",
   "groupId": "sel10k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "`'\\n'` (newline) takes up two characters in the file.",
   "code": "",
   "explanation": "It is a single special character.",
   "answer": false
  },
  {
   "id": "sel10k-q7",
   "groupId": "sel10k",
   "type": "tf",
   "difficulty": 2,
   "prompt": "`readline()` returns an empty string (`''`) when there are no lines left to read.",
   "code": "",
   "explanation": "",
   "answer": true
  },
  {
   "id": "sel10k-q8",
   "groupId": "sel10k",
   "type": "tf",
   "difficulty": 2,
   "prompt": "When a for loop over a file object ends and a second loop starts, the lines are read again from the beginning.",
   "code": "",
   "explanation": "'Iterating over a file uses it up' — the second loop never runs. You need to reopen the file or put the lines in a list.",
   "answer": false
  },
  {
   "id": "sel10k-q9",
   "groupId": "sel10k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "'a' mode adds the written text to the beginning of the file.",
   "code": "",
   "explanation": "'a' (append) adds the written text to the **end** of the file.",
   "answer": false
  },
  {
   "id": "sel10k-q10",
   "groupId": "sel10k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "A file opened with `with` is closed automatically when the block ends (even if there is an error).",
   "code": "",
   "explanation": "",
   "answer": true
  },
  {
   "id": "sel10k-q11",
   "groupId": "sel10k",
   "type": "tf",
   "difficulty": 2,
   "prompt": "In `seek(offset, whence)`, `whence=2` positions relative to the end of the file.",
   "code": "",
   "explanation": "0: from the start, 1: from the current position, 2: from the end.",
   "answer": true
  },
  {
   "id": "sel10k-q12",
   "groupId": "sel10k",
   "type": "tf",
   "difficulty": 2,
   "prompt": "In text mode, `tell()` always gives a number of bytes.",
   "code": "",
   "explanation": "In binary mode it gives bytes; in text mode it returns an 'opaque' number.",
   "answer": false
  },
  {
   "id": "sel10k-q13",
   "groupId": "sel10k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "The `%d` format specifier is for integers, `%s` for text and `%f` for floats.",
   "code": "",
   "explanation": "",
   "answer": true
  },
  {
   "id": "sel10k-q14",
   "groupId": "sel10k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "You can read from a file opened in 'w' mode with `read()`.",
   "code": "",
   "explanation": "It raises an error: the file is not open for reading.",
   "answer": false
  },
  {
   "id": "sel10k-q15",
   "groupId": "sel10k",
   "type": "mc",
   "difficulty": 1,
   "prompt": "What does `os.chdir('folder')` do?",
   "code": "",
   "explanation": "",
   "choices": [
    "Returns the path of the folder",
    "Lists the contents of the folder",
    "Creates the folder",
    "Deletes the folder",
    "Changes the working directory"
   ],
   "answer": 4
  },
  {
   "id": "sel10k-q16",
   "groupId": "sel10k",
   "type": "mc",
   "difficulty": 1,
   "prompt": "What does `os.listdir()` return when called without an argument?",
   "code": "",
   "explanation": "",
   "choices": [
    "The home directory",
    "Nothing",
    "The absolute path",
    "The contents of the current directory (a list)",
    "True/False"
   ],
   "answer": 3
  },
  {
   "id": "sel10k-q17",
   "groupId": "sel10k",
   "type": "mc",
   "difficulty": 2,
   "prompt": "According to the slide, which is one of the recommended ways to process a file more than once?",
   "code": "",
   "explanation": "The other way: create the file object again (better when memory is not enough).",
   "choices": [
    "Opening the file in 'w' mode",
    "Calling readline without seek",
    "Reading the lines into a list and looping over the list again",
    "Looping over the same file object again",
    "Deleting and rewriting the file"
   ],
   "answer": 2
  },
  {
   "id": "sel10k-q18",
   "groupId": "sel10k",
   "type": "mc",
   "difficulty": 1,
   "prompt": "What does `fn.readlines()` return?",
   "code": "",
   "explanation": "",
   "choices": [
    "A single string",
    "The file object",
    "A list where each item is a line",
    "Only the first line",
    "The number of lines"
   ],
   "answer": 2
  },
  {
   "id": "sel10k-q19",
   "groupId": "sel10k",
   "type": "mc",
   "difficulty": 2,
   "prompt": "What is the output?",
   "code": "print('%.3f divided by %.3f' % (2.718, 1.618))",
   "explanation": "",
   "choices": [
    "TypeError",
    "2.72 divided by 1.62",
    "2.718000 divided by 1.618000",
    "%.3f divided by %.3f",
    "2.718 divided by 1.618"
   ],
   "answer": 4
  },
  {
   "id": "sel10k-q20",
   "groupId": "sel10k",
   "type": "mc",
   "difficulty": 3,
   "prompt": "What is the output?",
   "code": "f = open(\"digits.txt\", \"w\")\nf.write(\"0\\n1\\n2\\n3\\n\")\nf.close()\nf = open(\"digits.txt\")\nf.readline()\nprint(f.tell())\nf.close()",
   "explanation": "'0\\n' is two characters; after the first line is read, the position is 2.",
   "choices": [
    "1",
    "8",
    "4",
    "2",
    "0"
   ],
   "answer": 3
  },
  {
   "id": "sel10k-q21",
   "groupId": "sel10k",
   "type": "mc",
   "difficulty": 2,
   "prompt": "What happens if the number of format specifiers does not match the number of given values? (`'%f %f' % (x,)`)",
   "code": "",
   "explanation": "",
   "choices": [
    "An empty string is returned",
    "Only the first value is written",
    "A SyntaxError occurs",
    "A TypeError occurs",
    "The missing value is taken as 0"
   ],
   "answer": 3
  },
  {
   "id": "sel10k-q22",
   "groupId": "sel10k",
   "type": "mc",
   "difficulty": 2,
   "prompt": "Why is `print(line, end='')` used when printing the lines of a file?",
   "code": "",
   "explanation": "",
   "choices": [
    "To join the lines",
    "To print faster",
    "To prevent an extra blank line, since the lines already contain `\\n`",
    "To close the file",
    "To reverse the lines"
   ],
   "answer": 2
  },
  {
   "id": "sel10k-q23",
   "groupId": "sel10k",
   "type": "mc",
   "difficulty": 2,
   "prompt": "What is the difference between sequential access and random access?",
   "code": "",
   "explanation": "",
   "choices": [
    "Sequential access only works with binary files",
    "Random access shuffles the data",
    "Random access only works in 'w' mode",
    "There is no difference",
    "Sequential access reads the data in order from start to end; random access goes directly to the wanted position (seek)"
   ],
   "answer": 4
  },
  {
   "id": "sel11-q1",
   "groupId": "sel11",
   "type": "output",
   "difficulty": 1,
   "code": "numSuccesses = 5\nnumFailures = 0\ntry:\n    successFailureRatio = numSuccesses / numFailures\n    print('The S/F ratio is', successFailureRatio)\nexcept ZeroDivisionError:\n    print('No failures, so the S/F is undefined.')\nprint('Now here')",
   "expected": "No failures, so the S/F is undefined.\nNow here"
  },
  {
   "id": "sel11-q2",
   "groupId": "sel11",
   "type": "output",
   "difficulty": 1,
   "code": "try:\n    dividend = 5\n    divisor = 0\n    division = dividend / divisor\nexcept IOError:\n    print(\"I can't open the file!\")\nexcept ZeroDivisionError:\n    print(\"You can't divide by zero!\")",
   "expected": "You can't divide by zero!"
  },
  {
   "id": "sel11-q3",
   "groupId": "sel11",
   "type": "output",
   "difficulty": 2,
   "code": "try:\n    x = int(\"42\")\nexcept ValueError:\n    print(\"not a number\")\nelse:\n    print(\"ok\", x)\nfinally:\n    print(\"finally runs\")",
   "expected": "ok 42\nfinally runs"
  },
  {
   "id": "sel11-q4",
   "groupId": "sel11",
   "type": "output",
   "difficulty": 2,
   "code": "try:\n    x = int(\"abc\")\nexcept ValueError:\n    print(\"not a number\")\nelse:\n    print(\"ok\", x)\nfinally:\n    print(\"finally runs\")",
   "expected": "not a number\nfinally runs"
  },
  {
   "id": "sel11-q5",
   "groupId": "sel11",
   "type": "output",
   "difficulty": 1,
   "code": "try:\n    print(\"A\")\n    test = [1, 2, 3]\n    test[3]\n    print(\"B\")\nexcept IndexError:\n    print(\"C\")\nprint(\"D\")",
   "expected": "A\nC\nD"
  },
  {
   "id": "sel11-q6",
   "groupId": "sel11",
   "type": "output",
   "difficulty": 3,
   "code": "def getRatios(vect1, vect2):\n    ratios = []\n    for index in range(len(vect1)):\n        try:\n            ratios.append(vect1[index] / vect2[index])\n        except ZeroDivisionError:\n            ratios.append(float('nan'))\n        except:\n            raise ValueError('getRatios called with bad arguments')\n    return ratios\n\ntry:\n    print(getRatios([1.0, 2.0, 7.0, 6.0], [1.0, 2.0, 0.0, 3.0]))\n    print(getRatios([], []))\n    print(getRatios([1.0, 2.0], [3.0]))\nexcept ValueError as msg:\n    print(msg)",
   "expected": "[1.0, 1.0, nan, 2.0]\n[]\ngetRatios called with bad arguments"
  },
  {
   "id": "sel11-q7",
   "groupId": "sel11",
   "type": "output",
   "difficulty": 3,
   "code": "def demo_bad_catch():\n    try:\n        raise ValueError('a hidden bug')\n        raise Exception('expected')\n    except Exception as error:\n        print('caught this error: ' + repr(error))\n\ndemo_bad_catch()",
   "expected": "caught this error: ValueError('a hidden bug')"
  },
  {
   "id": "sel11-q8",
   "groupId": "sel11",
   "type": "output",
   "difficulty": 3,
   "code": "class ValueTooSmallError(Exception):\n    pass\n\nclass ValueTooLargeError(Exception):\n    pass\n\nnumber = 10\nfor i_num in [5, 15, 10]:\n    try:\n        if i_num < number:\n            raise ValueTooSmallError\n        elif i_num > number:\n            raise ValueTooLargeError\n        print(\"Congratulations! You guessed it correctly.\")\n    except ValueTooSmallError:\n        print(\"This value is too small, try again!\")\n    except ValueTooLargeError:\n        print(\"This value is too large, try again!\")",
   "expected": "This value is too small, try again!\nThis value is too large, try again!\nCongratulations! You guessed it correctly."
  },
  {
   "id": "sel11-q9",
   "groupId": "sel11",
   "type": "output",
   "difficulty": 3,
   "code": "try:\n    try:\n        print(10 / 0)\n    except ValueError:\n        print(\"inner\")\n    print(\"after inner\")\nexcept ArithmeticError:\n    print(\"outer\")\nprint(\"end\")",
   "expected": "outer\nend"
  },
  {
   "id": "sel11-q10",
   "groupId": "sel11",
   "type": "output",
   "difficulty": 2,
   "code": "for value in [\"5\", \"abc\", None]:\n    try:\n        print(int(value))\n    except (ValueError, TypeError) as e:\n        print(type(e).__name__)",
   "expected": "5\nValueError\nTypeError"
  },
  {
   "id": "sel11-q11",
   "groupId": "sel11",
   "type": "output",
   "difficulty": 2,
   "code": "def check_age(age):\n    if age < 0:\n        raise ValueError(\"age cannot be negative\")\n    return age\n\ntry:\n    print(check_age(20))\n    print(check_age(-1))\n    print(check_age(30))\nexcept ValueError as e:\n    print(\"Error:\", e)",
   "expected": "20\nError: age cannot be negative"
  },
  {
   "id": "sel11-q12",
   "groupId": "sel11",
   "type": "output",
   "difficulty": 2,
   "code": "print(issubclass(ZeroDivisionError, ArithmeticError))\nprint(issubclass(ValueError, Exception))\nprint(issubclass(Exception, ValueError))",
   "expected": "True\nTrue\nFalse"
  },
  {
   "id": "sel11-q13",
   "groupId": "sel11",
   "type": "output",
   "difficulty": 3,
   "code": "def f():\n    try:\n        return \"try\"\n    finally:\n        print(\"finally\")\n\nprint(f())",
   "expected": "finally\ntry"
  },
  {
   "id": "sel11k-q1",
   "groupId": "sel11k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "An exception is an unusual (and rare) situation that occurs while the program is running.",
   "code": "",
   "explanation": "",
   "answer": true
  },
  {
   "id": "sel11k-q2",
   "groupId": "sel11k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "More than one `except` can be written after a `try` block.",
   "code": "",
   "explanation": "",
   "answer": true
  },
  {
   "id": "sel11k-q3",
   "groupId": "sel11k",
   "type": "tf",
   "difficulty": 2,
   "prompt": "The `except` blocks are examined in order and the **first** block whose type matches runs; the others are skipped.",
   "code": "",
   "explanation": "",
   "answer": true
  },
  {
   "id": "sel11k-q4",
   "groupId": "sel11k",
   "type": "tf",
   "difficulty": 2,
   "prompt": "The default (untyped) `except:` block can be written **before** the other excepts.",
   "code": "",
   "explanation": "SyntaxError: default 'except:' must be last.",
   "answer": false
  },
  {
   "id": "sel11k-q5",
   "groupId": "sel11k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "The `else` block runs if an exception **occurs** inside `try`.",
   "code": "",
   "explanation": "If an exception occurs, except runs; else runs only if no exception occurs.",
   "answer": false
  },
  {
   "id": "sel11k-q6",
   "groupId": "sel11k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "The `finally` block runs only if an exception occurs.",
   "code": "",
   "explanation": "finally always runs; it is used for cleanup work such as closing files.",
   "answer": false
  },
  {
   "id": "sel11k-q7",
   "groupId": "sel11k",
   "type": "tf",
   "difficulty": 2,
   "prompt": "After an exception is caught, the program goes back to the line where the exception occurred.",
   "code": "",
   "explanation": "The flow never goes back; it continues from the lines after the except block.",
   "answer": false
  },
  {
   "id": "sel11k-q8",
   "groupId": "sel11k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "We can raise our own exceptions with `raise`.",
   "code": "",
   "explanation": "",
   "answer": true
  },
  {
   "id": "sel11k-q9",
   "groupId": "sel11k",
   "type": "tf",
   "difficulty": 2,
   "prompt": "Custom exception classes should be derived directly or indirectly from the `Exception` class.",
   "code": "",
   "explanation": "",
   "answer": true
  },
  {
   "id": "sel11k-q10",
   "groupId": "sel11k",
   "type": "tf",
   "difficulty": 2,
   "prompt": "Raising a general `Exception` is a recommended practice.",
   "code": "",
   "explanation": "To catch it you also have to catch all the more specific exceptions; it can hide errors.",
   "answer": false
  },
  {
   "id": "sel11k-q11",
   "groupId": "sel11k",
   "type": "tf",
   "difficulty": 2,
   "prompt": "The output of the code below is `True` (ZeroDivisionError is a subclass of ArithmeticError).",
   "code": "print(issubclass(ZeroDivisionError, ArithmeticError))",
   "explanation": "",
   "answer": true
  },
  {
   "id": "sel11k-q12",
   "groupId": "sel11k",
   "type": "tf",
   "difficulty": 3,
   "prompt": "If the inner `try` finds no matching `except`, the except blocks of the outer `try` statement are examined.",
   "code": "",
   "explanation": "",
   "answer": true
  },
  {
   "id": "sel11k-q13",
   "groupId": "sel11k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "`except (ValueError, TypeError):` runs if any of the exceptions in the list occurs.",
   "code": "",
   "explanation": "",
   "answer": true
  },
  {
   "id": "sel11k-q14",
   "groupId": "sel11k",
   "type": "mc",
   "difficulty": 1,
   "prompt": "For `test = [1, 2, 3]`, which exception does `test[3]` produce?",
   "code": "",
   "explanation": "",
   "choices": [
    "ZeroDivisionError",
    "IndexError",
    "KeyError",
    "ValueError",
    "TypeError"
   ],
   "answer": 1
  },
  {
   "id": "sel11k-q15",
   "groupId": "sel11k",
   "type": "mc",
   "difficulty": 1,
   "prompt": "Which exception does `int('asd')` produce?",
   "code": "",
   "explanation": "",
   "choices": [
    "NameError",
    "SyntaxError",
    "ValueError",
    "TypeError",
    "IOError"
   ],
   "answer": 2
  },
  {
   "id": "sel11k-q16",
   "groupId": "sel11k",
   "type": "mc",
   "difficulty": 1,
   "prompt": "Which are the five keywords of exception handling in Python?",
   "code": "",
   "explanation": "",
   "choices": [
    "begin, rescue, ensure, raise, else",
    "try, except, error, raise, end",
    "if, else, try, break, pass",
    "try, except, else, raise, finally",
    "try, catch, throw, finally, else"
   ],
   "answer": 3
  },
  {
   "id": "sel11k-q17",
   "groupId": "sel11k",
   "type": "mc",
   "difficulty": 3,
   "prompt": "What is the output?",
   "code": "try:\n    try:\n        print(10 / 0)\n    except ValueError:\n        print(\"inner\")\nexcept ArithmeticError:\n    print(\"outer\")\nprint(\"end\")",
   "explanation": "The inner except ValueError does not match; the outer ArithmeticError catches it because it is the superclass of ZeroDivisionError.",
   "choices": [
    "ZeroDivisionError",
    "outer\nend",
    "inner\nouter\nend",
    "inner\nend",
    "end"
   ],
   "answer": 1
  },
  {
   "id": "sel11k-q18",
   "groupId": "sel11k",
   "type": "mc",
   "difficulty": 1,
   "prompt": "What does `float('nan')` mean?",
   "code": "",
   "explanation": "",
   "choices": [
    "Not a Number",
    "Infinity",
    "Zero",
    "None",
    "A negative number"
   ],
   "answer": 0
  },
  {
   "id": "sel11k-q19",
   "groupId": "sel11k",
   "type": "mc",
   "difficulty": 2,
   "prompt": "What does the `repr()` function return?",
   "code": "",
   "explanation": "",
   "choices": [
    "The memory address",
    "The type of the object",
    "A copy of the object",
    "A printable representation of the object (string)",
    "The error message"
   ],
   "answer": 3
  },
  {
   "id": "sel11k-q20",
   "groupId": "sel11k",
   "type": "mc",
   "difficulty": 2,
   "prompt": "What is the output?",
   "code": "try:\n    x = int(\"7\")\nexcept ValueError:\n    print(\"error\")\nelse:\n    print(\"ok\")\nfinally:\n    print(\"done\")",
   "explanation": "",
   "choices": [
    "error\nok\ndone",
    "ok\ndone",
    "error\ndone",
    "ok",
    "done"
   ],
   "answer": 1
  },
  {
   "id": "sel11k-q21",
   "groupId": "sel11k",
   "type": "mc",
   "difficulty": 2,
   "prompt": "Why should we avoid catching the general `Exception`?",
   "code": "",
   "explanation": "",
   "choices": [
    "Python does not allow it",
    "finally does not run",
    "It gives a SyntaxError",
    "The program slows down",
    "It can also catch and mask hidden errors we did not expect"
   ],
   "answer": 4
  },
  {
   "id": "sel11k-q22",
   "groupId": "sel11k",
   "type": "mc",
   "difficulty": 2,
   "prompt": "Which of the following is **not** an example of an **exception**?",
   "code": "",
   "explanation": "",
   "choices": [
    "A loop finishing normally",
    "Converting a string that cannot be a number to int",
    "Trying to open a file that does not exist",
    "Dividing a number by zero",
    "Accessing an item outside the bounds of an array"
   ],
   "answer": 0
  },
  {
   "id": "sel12-q1",
   "groupId": "sel12",
   "type": "output",
   "difficulty": 1,
   "code": "def f(n):\n    return n + (n - 1)\n\ndef g(n):\n    return n + f(n - 1)\n\nprint(f(4))\nprint(g(4))",
   "expected": "7\n9"
  },
  {
   "id": "sel12-q2",
   "groupId": "sel12",
   "type": "output",
   "difficulty": 1,
   "code": "def f(n):\n    if n == 0:\n        return 0\n    else:\n        return 1 + f(n - 1)\n\nprint(f(3))\nprint(f(0))",
   "expected": "3\n0"
  },
  {
   "id": "sel12-q3",
   "groupId": "sel12",
   "type": "output",
   "difficulty": 1,
   "code": "def iterMul(a, b):\n    result = 0\n    while b > 0:\n        result += a\n        b -= 1\n    return result\n\ndef recurMul(a, b):\n    if b == 1:\n        return a\n    else:\n        return a + recurMul(a, b - 1)\n\nprint(iterMul(3, 4))\nprint(recurMul(2, 3))",
   "expected": "12\n6"
  },
  {
   "id": "sel12-q4",
   "groupId": "sel12",
   "type": "output",
   "difficulty": 2,
   "code": "def split(n):\n    return n // 10, n % 10\n\ndef sum_digits(n):\n    if n < 10:\n        return n\n    else:\n        all_but_last, last = split(n)\n        return sum_digits(all_but_last) + last\n\nprint(split(123))\nprint(sum_digits(2013))",
   "expected": "(12, 3)\n6"
  },
  {
   "id": "sel12-q5",
   "groupId": "sel12",
   "type": "output",
   "difficulty": 1,
   "code": "def fact(n):\n    if n == 0:\n        return 1\n    else:\n        return n * fact(n - 1)\n\ndef fact_iter(n):\n    total, k = 1, 1\n    while k <= n:\n        total, k = total * k, k + 1\n    return total\n\nprint(fact(5), fact_iter(5))",
   "expected": "120 120"
  },
  {
   "id": "sel12-q6",
   "groupId": "sel12",
   "type": "output",
   "difficulty": 2,
   "code": "def toChars(s):\n    s = s.lower()\n    ans = ''\n    for c in s:\n        if c in 'abcdefghijklmnopqrstuvwxyz':\n            ans = ans + c\n    return ans\n\ndef isPal(s):\n    if len(s) <= 1:\n        return True\n    else:\n        return s[0] == s[-1] and isPal(s[1:-1])\n\ndef isPalindrome(s):\n    return isPal(toChars(s))\n\nprint(toChars(\"Able was I\"))\nprint(isPalindrome(\"Able was I ere I saw Elba\"))\nprint(isPalindrome(\"Python\"))",
   "expected": "ablewasi\nTrue\nFalse"
  },
  {
   "id": "sel12-q7",
   "groupId": "sel12",
   "type": "output",
   "difficulty": 2,
   "code": "def even(n):\n    if n == 0:\n        return True\n    else:\n        return odd(n - 1)\n\ndef odd(n):\n    if n == 0:\n        return False\n    else:\n        return even(n - 1)\n\nprint(even(4), even(3), odd(7))",
   "expected": "True False True"
  },
  {
   "id": "sel12-q8",
   "groupId": "sel12",
   "type": "output",
   "difficulty": 2,
   "code": "def fib(n):\n    if n == 0:\n        return 0\n    elif n == 1:\n        return 1\n    else:\n        return fib(n - 2) + fib(n - 1)\n\nprint([fib(i) for i in range(8)])",
   "expected": "[0, 1, 1, 2, 3, 5, 8, 13]"
  },
  {
   "id": "sel12-q9",
   "groupId": "sel12",
   "type": "output",
   "difficulty": 3,
   "code": "calls = 0\ndef fib(n):\n    global calls\n    calls += 1\n    if n < 2:\n        return n\n    return fib(n - 2) + fib(n - 1)\n\nprint(fib(5))\nprint(calls)",
   "expected": "5\n15"
  },
  {
   "id": "sel12-q10",
   "groupId": "sel12",
   "type": "output",
   "difficulty": 1,
   "code": "def countdown(n):\n    if n == 0:\n        print(\"Liftoff\")\n    else:\n        print(n)\n        countdown(n - 1)\n\ncountdown(3)",
   "expected": "3\n2\n1\nLiftoff"
  },
  {
   "id": "sel12-q11",
   "groupId": "sel12",
   "type": "output",
   "difficulty": 3,
   "code": "def f(n):\n    if n == 0:\n        return\n    print(\"in\", n)\n    f(n - 1)\n    print(\"out\", n)\n\nf(2)",
   "expected": "in 2\nin 1\nout 1\nout 2"
  },
  {
   "id": "sel12-q12",
   "groupId": "sel12",
   "type": "output",
   "difficulty": 2,
   "code": "def rev(s):\n    if len(s) <= 1:\n        return s\n    return rev(s[1:]) + s[0]\n\ndef total(lst):\n    if not lst:\n        return 0\n    return lst[0] + total(lst[1:])\n\nprint(rev(\"abc\"))\nprint(total([1, 2, 3, 4]))",
   "expected": "cba\n10"
  },
  {
   "id": "sel12-q13",
   "groupId": "sel12",
   "type": "output",
   "difficulty": 3,
   "code": "def power(base, exp):\n    if exp == 0:\n        return 1\n    half = power(base, exp // 2)\n    if exp % 2 == 0:\n        return half * half\n    return base * half * half\n\nprint(power(2, 10), power(3, 3))",
   "expected": "1024 27"
  },
  {
   "id": "sel12k-q1",
   "groupId": "sel12k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "A recursive function calls itself directly or indirectly.",
   "code": "",
   "explanation": "",
   "answer": true
  },
  {
   "id": "sel12k-q2",
   "groupId": "sel12k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "A useful recursive function must have at least one base case and at least one recursive case.",
   "code": "",
   "explanation": "",
   "answer": true
  },
  {
   "id": "sel12k-q3",
   "groupId": "sel12k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "A definition without a base case, such as `h(n) = n + h(n - 1)`, leads to infinite recursion.",
   "code": "",
   "explanation": "",
   "answer": true
  },
  {
   "id": "sel12k-q4",
   "groupId": "sel12k",
   "type": "tf",
   "difficulty": 2,
   "prompt": "The recursive step should call the function with a simpler input that gets **closer** to the base case.",
   "code": "",
   "explanation": "A call that moves away, such as `f(n + 1)`, never ends even if there is a base case.",
   "answer": true
  },
  {
   "id": "sel12k-q5",
   "groupId": "sel12k",
   "type": "tf",
   "difficulty": 2,
   "prompt": "The simple recursive solution for Fibonacci recomputes the same values many times.",
   "code": "",
   "explanation": "Tree recursion: for fib(5), fib(2) is computed three times.",
   "answer": true
  },
  {
   "id": "sel12k-q6",
   "groupId": "sel12k",
   "type": "tf",
   "difficulty": 3,
   "prompt": "While computing fib(5), fib(3) is called exactly **two** times.",
   "code": "calls = []\ndef fib(n):\n    calls.append(n)\n    if n < 2:\n        return n\n    return fib(n - 2) + fib(n - 1)\nfib(5)\nprint(calls.count(3))",
   "explanation": "",
   "answer": true
  },
  {
   "id": "sel12k-q7",
   "groupId": "sel12k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "Mutual recursion is when two functions are defined in terms of each other.",
   "code": "",
   "explanation": "E.g. even(n) and odd(n).",
   "answer": true
  },
  {
   "id": "sel12k-q8",
   "groupId": "sel12k",
   "type": "tf",
   "difficulty": 2,
   "prompt": "Recursion always uses less memory than a loop.",
   "code": "",
   "explanation": "Every call has to be tracked, so deep recursion needs a lot of memory.",
   "answer": false
  },
  {
   "id": "sel12k-q9",
   "groupId": "sel12k",
   "type": "tf",
   "difficulty": 2,
   "prompt": "Tree recursion happens when the function body makes more than one recursive call.",
   "code": "",
   "explanation": "",
   "answer": true
  },
  {
   "id": "sel12k-q10",
   "groupId": "sel12k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "In a palindrome check, a string of length 0 or 1 is the base case.",
   "code": "",
   "explanation": "",
   "answer": true
  },
  {
   "id": "sel12k-q11",
   "groupId": "sel12k",
   "type": "tf",
   "difficulty": 2,
   "prompt": "In the divide and conquer approach, the subproblems are harder than the original problem.",
   "code": "",
   "explanation": "The subproblems are easier, and their solutions are combined.",
   "answer": false
  },
  {
   "id": "sel12k-q12",
   "groupId": "sel12k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "For `recurMul(a, b)` (multiplication by repeated addition), the base case on the slide is `b == 0`.",
   "code": "",
   "explanation": "The base case on the slide is returning `a` when `b == 1`.",
   "answer": false
  },
  {
   "id": "sel12k-q13",
   "groupId": "sel12k",
   "type": "mc",
   "difficulty": 2,
   "prompt": "What is the base case in the definition `a * b = a + a * (b - 1)`?",
   "code": "",
   "explanation": "",
   "choices": [
    "a when a == 0",
    "b when a == 1",
    "0 when b == 0",
    "a when b == 1",
    "There is no base case"
   ],
   "answer": 3
  },
  {
   "id": "sel12k-q14",
   "groupId": "sel12k",
   "type": "mc",
   "difficulty": 2,
   "prompt": "What is the output?",
   "code": "def sum_digits(n):\n    if n < 10:\n        return n\n    return sum_digits(n // 10) + n % 10\n\nprint(sum_digits(4096))",
   "explanation": "",
   "choices": [
    "15",
    "19",
    "10",
    "4096",
    "13"
   ],
   "answer": 1
  },
  {
   "id": "sel12k-q15",
   "groupId": "sel12k",
   "type": "mc",
   "difficulty": 1,
   "prompt": "What is the output?",
   "code": "def fact(n):\n    if n == 0:\n        return 1\n    return n * fact(n - 1)\n\nprint(fact(4))",
   "explanation": "",
   "choices": [
    "24",
    "12",
    "0",
    "4",
    "10"
   ],
   "answer": 0
  },
  {
   "id": "sel12k-q16",
   "groupId": "sel12k",
   "type": "mc",
   "difficulty": 2,
   "prompt": "Why does very deep recursion cause a memory problem?",
   "code": "",
   "explanation": "",
   "choices": [
    "Variables become global",
    "Python does not support recursion",
    "Loops use more memory",
    "Python has to keep track of every recursive call (frame)",
    "The base case is kept in memory"
   ],
   "answer": 3
  },
  {
   "id": "sel12k-q17",
   "groupId": "sel12k",
   "type": "mc",
   "difficulty": 2,
   "prompt": "What is the output?",
   "code": "def fib(n):\n    if n < 2:\n        return n\n    return fib(n - 1) + fib(n - 2)\n\nprint(fib(6))",
   "explanation": "",
   "choices": [
    "8",
    "6",
    "13",
    "21",
    "5"
   ],
   "answer": 0
  },
  {
   "id": "sel12k-q18",
   "groupId": "sel12k",
   "type": "mc",
   "difficulty": 2,
   "prompt": "What does the function `isPal(s)` check in the recursive case?",
   "code": "",
   "explanation": "",
   "choices": [
    "Whether the first and last characters are equal and the middle part is a palindrome",
    "Only the first character",
    "It reverses the string and compares",
    "Whether all characters are letters",
    "The length of the string"
   ],
   "answer": 0
  },
  {
   "id": "sel12k-q19",
   "groupId": "sel12k",
   "type": "mc",
   "difficulty": 2,
   "prompt": "Which state variables are used in iterative multiplication by repeated addition (iterMul)?",
   "code": "",
   "explanation": "",
   "choices": [
    "head and tail",
    "a and b",
    "low and high",
    "i (remaining repetitions) and result (the current result)",
    "n and total"
   ],
   "answer": 3
  },
  {
   "id": "sel12k-q20",
   "groupId": "sel12k",
   "type": "mc",
   "difficulty": 2,
   "prompt": "What is the output?",
   "code": "def even(n):\n    return True if n == 0 else odd(n - 1)\n\ndef odd(n):\n    return False if n == 0 else even(n - 1)\n\nprint(even(3), odd(3))",
   "explanation": "",
   "choices": [
    "True True",
    "RecursionError",
    "False False",
    "False True",
    "True False"
   ],
   "answer": 3
  },
  {
   "id": "sel13-q1",
   "groupId": "sel13",
   "type": "output",
   "difficulty": 1,
   "code": "class Account:\n    def __init__(self, account_holder):\n        self.balance = 0\n        self.holder = account_holder\n\n    def deposit(self, amount):\n        self.balance = self.balance + amount\n        return self.balance\n\n    def withdraw(self, amount):\n        if amount > self.balance:\n            return 'Insufficient funds'\n        self.balance = self.balance - amount\n        return self.balance\n\na = Account('John')\nprint(a.holder, a.balance)\nprint(a.deposit(15))\nprint(a.withdraw(10))\nprint(a.withdraw(10))",
   "expected": "John 0\n15\n5\nInsufficient funds"
  },
  {
   "id": "sel13-q2",
   "groupId": "sel13",
   "type": "output",
   "difficulty": 1,
   "code": "class Clown:\n    nose = 'big and red'\n    def dance():\n        return 'No thanks'\n\nprint(Clown.nose)\nprint(Clown.dance())",
   "expected": "big and red\nNo thanks"
  },
  {
   "id": "sel13-q3",
   "groupId": "sel13",
   "type": "output",
   "difficulty": 2,
   "code": "class Account:\n    def __init__(self, account_holder):\n        self.balance = 0\n        self.holder = account_holder\n\na = Account('John')\nb = Account('Jack')\nc = a\nprint(a is a)\nprint(a is not b)\nprint(c is a)\nprint(b.holder)",
   "expected": "True\nTrue\nTrue\nJack"
  },
  {
   "id": "sel13-q4",
   "groupId": "sel13",
   "type": "output",
   "difficulty": 2,
   "code": "class Account:\n    interest = 0.02\n    def __init__(self, account_holder):\n        self.balance = 0\n        self.holder = account_holder\n\ntom_account = Account('Tom')\njim_account = Account('Jim')\nprint(tom_account.interest)\nprint(jim_account.interest)",
   "expected": "0.02\n0.02"
  },
  {
   "id": "sel13-q5",
   "groupId": "sel13",
   "type": "output",
   "difficulty": 3,
   "code": "class Account:\n    interest = 0.02\n    def __init__(self, holder):\n        self.holder = holder\n        self.balance = 0\n\ntom_account = Account('Tom')\njim_account = Account('Jim')\nAccount.interest = 0.04\nprint(tom_account.interest, jim_account.interest)\njim_account.interest = 0.08\nprint(tom_account.interest, jim_account.interest)\nAccount.interest = 0.05\nprint(tom_account.interest, jim_account.interest)",
   "expected": "0.04 0.04\n0.04 0.08\n0.05 0.08"
  },
  {
   "id": "sel13-q6",
   "groupId": "sel13",
   "type": "output",
   "difficulty": 2,
   "code": "class Account:\n    def __init__(self, holder):\n        self.holder = holder\n        self.balance = 0\n    def deposit(self, amount):\n        self.balance = self.balance + amount\n        return self.balance\n\ntom_account = Account('Tom')\ntom_account.deposit(100)\nprint(getattr(tom_account, 'balance'))\nprint(hasattr(tom_account, 'deposit'))\nprint(hasattr(tom_account, 'withdraw'))",
   "expected": "100\nTrue\nFalse"
  },
  {
   "id": "sel13-q7",
   "groupId": "sel13",
   "type": "output",
   "difficulty": 2,
   "code": "class Account:\n    def __init__(self, holder):\n        self.holder = holder\n        self.balance = 0\n    def deposit(self, amount):\n        self.balance = self.balance + amount\n        return self.balance\n\ntom_account = Account('Tom')\ntom_account.deposit(10)\nprint(Account.deposit(tom_account, 1001))\nprint(tom_account.deposit(1004))",
   "expected": "1011\n2015"
  },
  {
   "id": "sel13-q8",
   "groupId": "sel13",
   "type": "output",
   "difficulty": 3,
   "code": "class Account:\n    def __init__(self, holder):\n        self.holder = holder\n    def deposit(self, amount):\n        return amount\n\ntom_account = Account('Tom')\nprint(type(Account.deposit).__name__)\nprint(type(tom_account.deposit).__name__)",
   "expected": "function\nmethod"
  },
  {
   "id": "sel13-q9",
   "groupId": "sel13",
   "type": "output",
   "difficulty": 1,
   "code": "class Account:\n    def __init__(self, holder):\n        self.holder = holder\n        self.balance = 0\n    def deposit(self, amount):\n        self.balance += amount\n\na = Account('Ali')\nb = Account('Jane')\na.deposit(50)\nb.deposit(20)\na.deposit(5)\nprint(a.holder, a.balance)\nprint(b.holder, b.balance)",
   "expected": "Ali 55\nJane 20"
  },
  {
   "id": "sel13-q10",
   "groupId": "sel13",
   "type": "output",
   "difficulty": 2,
   "code": "class Counter:\n    count = 0\n    def __init__(self):\n        Counter.count += 1\n        self.id = Counter.count\n\nc1 = Counter()\nc2 = Counter()\nc3 = Counter()\nprint(c1.id, c2.id, c3.id)\nprint(Counter.count)",
   "expected": "1 2 3\n3"
  },
  {
   "id": "sel13-q11",
   "groupId": "sel13",
   "type": "output",
   "difficulty": 2,
   "code": "class Rectangle:\n    def __init__(self, width, height=1):\n        self.width = width\n        self.height = height\n    def area(self):\n        return self.width * self.height\n    def describe(self):\n        return \"area = \" + str(self.area())\n\nprint(Rectangle(3, 4).describe())\nprint(Rectangle(5).describe())",
   "expected": "area = 12\narea = 5"
  },
  {
   "id": "sel13-q12",
   "groupId": "sel13",
   "type": "output",
   "difficulty": 3,
   "code": "class Account:\n    interest = 0.02\n    def __init__(self, holder):\n        self.holder = holder\n\na = Account('A')\na.interest = 0.1\ndel a.interest\nprint(a.interest)\nprint('interest' in a.__dict__, 'holder' in a.__dict__)",
   "expected": "0.02\nFalse True"
  },
  {
   "id": "sel13k-q1",
   "groupId": "sel13k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "A class is a template for its instances.",
   "code": "",
   "explanation": "",
   "answer": true
  },
  {
   "id": "sel13k-q2",
   "groupId": "sel13k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "The `__init__` method must be called manually by the programmer after the object is created.",
   "code": "",
   "explanation": "A call like `Account('Tom')` creates the object and calls `__init__` automatically (constructor).",
   "answer": false
  },
  {
   "id": "sel13k-q3",
   "groupId": "sel13k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "The `self` parameter of methods is bound to the instance the method is called on.",
   "code": "",
   "explanation": "",
   "answer": true
  },
  {
   "id": "sel13k-q4",
   "groupId": "sel13k",
   "type": "tf",
   "difficulty": 2,
   "prompt": "Every `Account('...')` call creates a new Account **class**.",
   "code": "",
   "explanation": "Every call creates a new **instance**; there is only one class.",
   "answer": false
  },
  {
   "id": "sel13k-q5",
   "groupId": "sel13k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "The assignment `c = a` creates a new object.",
   "code": "",
   "explanation": "It binds a new name to the same object; `c is a` is True.",
   "answer": false
  },
  {
   "id": "sel13k-q6",
   "groupId": "sel13k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "The `is` operator tests whether two expressions refer to the same object.",
   "code": "",
   "explanation": "",
   "answer": true
  },
  {
   "id": "sel13k-q7",
   "groupId": "sel13k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "Class attributes are shared among all instances of that class.",
   "code": "",
   "explanation": "",
   "answer": true
  },
  {
   "id": "sel13k-q8",
   "groupId": "sel13k",
   "type": "tf",
   "difficulty": 2,
   "prompt": "Assigning an attribute to an instance (`tom.interest = 0.08`) also changes the class attribute.",
   "code": "",
   "explanation": "Only a new attribute is added to that instance; the other instances keep seeing the value in the class.",
   "answer": false
  },
  {
   "id": "sel13k-q9",
   "groupId": "sel13k",
   "type": "tf",
   "difficulty": 2,
   "prompt": "In a dot expression, the name is looked up first in the instance's attributes, and in the class if not found.",
   "code": "",
   "explanation": "",
   "answer": true
  },
  {
   "id": "sel13k-q10",
   "groupId": "sel13k",
   "type": "tf",
   "difficulty": 3,
   "prompt": "The output of the code below is `function method`.",
   "code": "class A:\n    def f(self):\n        return 1\n\na = A()\nprint(type(A.f).__name__, type(a.f).__name__)",
   "explanation": "Through the class you get a function, through an instance you get a bound method.",
   "answer": true
  },
  {
   "id": "sel13k-q11",
   "groupId": "sel13k",
   "type": "tf",
   "difficulty": 2,
   "prompt": "`getattr(obj, 'balance')` looks up the name the same way as `obj.balance`.",
   "code": "",
   "explanation": "",
   "answer": true
  },
  {
   "id": "sel13k-q12",
   "groupId": "sel13k",
   "type": "tf",
   "difficulty": 1,
   "prompt": "Methods are functions defined in the body of a class statement.",
   "code": "",
   "explanation": "",
   "answer": true
  },
  {
   "id": "sel13k-q13",
   "groupId": "sel13k",
   "type": "mc",
   "difficulty": 1,
   "prompt": "In the call `tom_account.deposit(100)`, what is bound to the `self` parameter?",
   "code": "",
   "explanation": "Dot notation supplies the first argument (self) automatically.",
   "choices": [
    "None",
    "tom_account",
    "The Account class",
    "deposit",
    "100"
   ],
   "answer": 1
  },
  {
   "id": "sel13k-q14",
   "groupId": "sel13k",
   "type": "mc",
   "difficulty": 2,
   "prompt": "What is the difference between `Account.deposit(tom, 10)` and `tom.deposit(10)`?",
   "code": "",
   "explanation": "",
   "choices": [
    "Their results are different",
    "The first creates a new account",
    "The second one gives an error",
    "The second changes the class attribute",
    "The first is a function call (all arguments in parentheses); the second is a bound method (the object before the dot). The result is the same"
   ],
   "answer": 4
  },
  {
   "id": "sel13k-q15",
   "groupId": "sel13k",
   "type": "mc",
   "difficulty": 2,
   "prompt": "What is a bound method?",
   "code": "",
   "explanation": "Object + Function = Bound Method.",
   "choices": [
    "A lambda function",
    "A static method",
    "All methods of a class",
    "A structure that combines a function with the object it will be called on",
    "Another name for the __init__ method"
   ],
   "answer": 3
  },
  {
   "id": "sel13k-q16",
   "groupId": "sel13k",
   "type": "mc",
   "difficulty": 3,
   "prompt": "What is the output?",
   "code": "class Account:\n    interest = 0.02\n\ntom = Account()\njim = Account()\njim.interest = 0.08\nAccount.interest = 0.05\nprint(tom.interest, jim.interest)",
   "explanation": "",
   "choices": [
    "0.05 0.05",
    "0.02 0.08",
    "0.05 0.08",
    "0.02 0.05",
    "0.08 0.08"
   ],
   "answer": 2
  },
  {
   "id": "sel13k-q17",
   "groupId": "sel13k",
   "type": "mc",
   "difficulty": 1,
   "prompt": "What does `hasattr(obj, 'x')` return?",
   "code": "",
   "explanation": "",
   "choices": [
    "Whether obj has an attribute x (True/False)",
    "The value of x",
    "An error",
    "The type of x",
    "None"
   ],
   "answer": 0
  },
  {
   "id": "sel13k-q18",
   "groupId": "sel13k",
   "type": "mc",
   "difficulty": 2,
   "prompt": "What happens when a `class` statement is executed?",
   "code": "",
   "explanation": "",
   "choices": [
    "__init__ is called",
    "An instance is created automatically",
    "The class becomes a global variable",
    "Nothing; it only runs when an instance is created",
    "A new class is created and bound to the given name; the assignments and defs in the body become attributes of the class"
   ],
   "answer": 4
  },
  {
   "id": "sel13k-q19",
   "groupId": "sel13k",
   "type": "mc",
   "difficulty": 1,
   "prompt": "What is the main idea of object-oriented programming?",
   "code": "",
   "explanation": "",
   "choices": [
    "Removing loops",
    "Writing everything in one function",
    "Packaging information together with its related behavior",
    "Using only global variables",
    "Making recursion mandatory"
   ],
   "answer": 2
  },
  {
   "id": "sel13k-q20",
   "groupId": "sel13k",
   "type": "mc",
   "difficulty": 1,
   "prompt": "What is the output?",
   "code": "class Account:\n    def __init__(self):\n        self.balance = 0\n    def withdraw(self, amount):\n        if amount > self.balance:\n            return 'Insufficient funds'\n        self.balance -= amount\n        return self.balance\n\na = Account()\nprint(a.withdraw(10))",
   "explanation": "",
   "choices": [
    "-10",
    "0",
    "Insufficient funds",
    "10",
    "None"
   ],
   "answer": 2
  },
  {
   "id": "lab1-q1",
   "groupId": "lab1",
   "type": "output",
   "difficulty": 1,
   "code": "print(\"Hello\", \"World\")\nprint(\"Hello\" + \"World\")",
   "expected": "Hello World\nHelloWorld"
  },
  {
   "id": "lab1-q2",
   "groupId": "lab1",
   "type": "output",
   "difficulty": 1,
   "code": "name = \"Emre\"\nprint(\"Hello\", name)\nprint(type(name))",
   "expected": "Hello Emre\n<class 'str'>"
  },
  {
   "id": "lab1-q3",
   "groupId": "lab1",
   "type": "output",
   "difficulty": 2,
   "code": "print(\"Name:\", \"Ada\", \"Age:\", 20, sep=\" | \")\nprint(\"Loading\", end=\"...\")\nprint(\"done\")",
   "expected": "Name: | Ada | Age: | 20\nLoading...done"
  },
  {
   "id": "lab1-q4",
   "groupId": "lab1",
   "type": "output",
   "difficulty": 1,
   "code": "# print(\"hidden\")\nprint(\"visible\")  # print(\"also hidden\")\n\"\"\"\nprint(\"this is a string, it does not run\")\n\"\"\"\nprint(\"end\")",
   "expected": "visible\nend"
  },
  {
   "id": "lab1-q5",
   "groupId": "lab1",
   "type": "output",
   "difficulty": 1,
   "code": "print(\"a\")\nprint()\nprint(\"b\")",
   "expected": "a\n\nb"
  },
  {
   "id": "lab1-q6",
   "groupId": "lab1",
   "type": "output",
   "difficulty": 2,
   "code": "print(1, 2, 3, sep=\"\")\nprint(\"x\", end=\"\")\nprint(\"y\")\nprint(\"A\", \"B\", sep=\"-\", end=\"!\")",
   "expected": "123\nxy\nA-B!"
  },
  {
   "id": "lab1-q7",
   "groupId": "lab1",
   "type": "output",
   "difficulty": 2,
   "code": "# Average algorithm: add up, count, divide\nnumbers = [4, 8, 6]\ntotal = 0\nfor n in numbers:\n    total = total + n\nprint(total / len(numbers))",
   "expected": "6.0"
  },
  {
   "id": "lab1-q8",
   "groupId": "lab1",
   "type": "output",
   "difficulty": 1,
   "code": "print(type(\"Hello World\"))\nprint(type(42))",
   "expected": "<class 'str'>\n<class 'int'>"
  },
  {
   "id": "lab2-q1",
   "groupId": "lab2",
   "type": "output",
   "difficulty": 1,
   "code": "a = \"25\"\nb = 25\nc = 25.0\nd = False\nprint(type(a), type(b), type(c), type(d))",
   "expected": "<class 'str'> <class 'int'> <class 'float'> <class 'bool'>"
  },
  {
   "id": "lab2-q2",
   "groupId": "lab2",
   "type": "output",
   "difficulty": 1,
   "code": "print(10 + 5)\nprint(\"10\" + \"5\")",
   "expected": "15\n105"
  },
  {
   "id": "lab2-q3",
   "groupId": "lab2",
   "type": "output",
   "difficulty": 2,
   "code": "x = 5\ny = x + 2\nx = y * 2\nprint(x, y)",
   "expected": "14 7"
  },
  {
   "id": "lab2-q4",
   "groupId": "lab2",
   "type": "output",
   "difficulty": 1,
   "code": "x = 7\ny = 2\nprint(x + y, x / y, x // y, x % y)",
   "expected": "9 3.5 3 1"
  },
  {
   "id": "lab2-q5",
   "groupId": "lab2",
   "type": "output",
   "difficulty": 3,
   "code": "print(-7 // 3, -7 % 3)\nprint(-10 // 3, -10 % 3)",
   "expected": "-3 2\n-4 2"
  },
  {
   "id": "lab2-q6",
   "groupId": "lab2",
   "type": "output",
   "difficulty": 2,
   "code": "print(-2 ** 2)\nprint((-2) ** 2)\nprint(2 ** 3 * 2)",
   "expected": "-4\n4\n16"
  },
  {
   "id": "lab2-q7",
   "groupId": "lab2",
   "type": "output",
   "difficulty": 2,
   "code": "print(2 + 3 * 4)\nprint((2 + 3) * 4)\nprint(20 / 5 + 2)\nprint(20 // 3 * 2)",
   "expected": "14\n20\n6.0\n12"
  },
  {
   "id": "lab2-q8",
   "groupId": "lab2",
   "type": "output",
   "difficulty": 2,
   "code": "print(bool(\"False\"), bool(\"\"), bool(0), bool(-1))\nprint(bool(\"0\"), bool(\" \"), bool([]), bool([0]))",
   "expected": "True False False True\nTrue True False True"
  },
  {
   "id": "lab2-q9",
   "groupId": "lab2",
   "type": "output",
   "difficulty": 3,
   "code": "print(0 and 5)\nprint(5 and 10)\nprint(0 or 5)\nprint(5 and 10 or 0)\nprint(0 and 5 or 0)",
   "expected": "0\n10\n5\n10\n0"
  },
  {
   "id": "lab2-q10",
   "groupId": "lab2",
   "type": "output",
   "difficulty": 2,
   "code": "x = 0\nprint(False and (10 / x))\nprint(True or (10 / x))",
   "expected": "False\nTrue"
  },
  {
   "id": "lab2-q11",
   "groupId": "lab2",
   "type": "output",
   "difficulty": 2,
   "code": "x = 15\nprint(10 <= x <= 20)\nprint(10 < x < 15)",
   "expected": "True\nFalse"
  },
  {
   "id": "lab2-q12",
   "groupId": "lab2",
   "type": "output",
   "difficulty": 3,
   "code": "print(0.1 + 0.2 == 0.3)\nprint(abs((0.1 + 0.2) - 0.3) < 1e-9)",
   "expected": "False\nTrue"
  },
  {
   "id": "lab2-q13",
   "groupId": "lab2",
   "type": "output",
   "difficulty": 1,
   "code": "student_count = 30\nStudent_count = 40\nprint(student_count, Student_count)\nj = 5\nk = 5.0\nprint(j == k, \"emre\" == \"Emre\")",
   "expected": "30 40\nTrue False"
  },
  {
   "id": "lab2-q14",
   "groupId": "lab2",
   "type": "output",
   "difficulty": 3,
   "code": "total_seconds = 3725\nhours = total_seconds // 3600\nminutes = (total_seconds % 3600) // 60\nseconds = total_seconds % 60\nprint(f\"{hours:02}:{minutes:02}:{seconds:02}\")",
   "expected": "01:02:05"
  },
  {
   "id": "lab2-q15",
   "groupId": "lab2",
   "type": "output",
   "difficulty": 2,
   "code": "print(2 + 3 * 4 > 10)\nprint(not 5 > 2)\nprint(5 > 2 and 8 < 10 or False)",
   "expected": "True\nFalse\nTrue"
  },
  {
   "id": "lab3-q1",
   "groupId": "lab3",
   "type": "output",
   "difficulty": 1,
   "code": "temperature = 22\nif temperature > 25:\n    print(\"Hot\")\nprint(\"Done\")",
   "expected": "Done"
  },
  {
   "id": "lab3-q2",
   "groupId": "lab3",
   "type": "output",
   "difficulty": 1,
   "code": "number = 12\nif number % 2 == 0:\n    print(\"Even\")\nif number > 10:\n    print(\"Greater than 10\")\nif 10 <= number <= 20:\n    print(\"Between 10 and 20\")",
   "expected": "Even\nGreater than 10\nBetween 10 and 20"
  },
  {
   "id": "lab3-q3",
   "groupId": "lab3",
   "type": "output",
   "difficulty": 2,
   "code": "score = 95\nif score >= 60:\n    print(\"D\")\nelif score >= 70:\n    print(\"C\")\nelif score >= 80:\n    print(\"B\")\nelif score >= 90:\n    print(\"A\")",
   "expected": "D"
  },
  {
   "id": "lab3-q4",
   "groupId": "lab3",
   "type": "output",
   "difficulty": 2,
   "code": "score = 70\nif score > 70:\n    print(\"High\")\nelif score >= 70:\n    print(\"Medium\")\nelse:\n    print(\"Low\")",
   "expected": "Medium"
  },
  {
   "id": "lab3-q5",
   "groupId": "lab3",
   "type": "output",
   "difficulty": 1,
   "code": "age = 17\nhas_permission = True\nif age >= 18 or has_permission:\n    print(\"Allowed\")\nelse:\n    print(\"Denied\")",
   "expected": "Allowed"
  },
  {
   "id": "lab3-q6",
   "groupId": "lab3",
   "type": "output",
   "difficulty": 2,
   "code": "x = 15\nif x > 10:\n    if x < 20:\n        print(\"A\")\n    else:\n        print(\"B\")\nelse:\n    print(\"C\")",
   "expected": "A"
  },
  {
   "id": "lab3-q7",
   "groupId": "lab3",
   "type": "output",
   "difficulty": 2,
   "code": "score = 85\nif score >= 50:\n    print(\"Passed\")\nif score >= 80:\n    print(\"High score\")\nprint(\"---\")\nif score >= 50:\n    print(\"Passed\")\nelif score >= 80:\n    print(\"High score\")",
   "expected": "Passed\nHigh score\n---\nPassed"
  },
  {
   "id": "lab3-q8",
   "groupId": "lab3",
   "type": "output",
   "difficulty": 3,
   "code": "temperature = 35\nif temperature > 30:\n    print(\"Hot\")\nif temperature > 20:\n    print(\"Warm\")\nelse:\n    print(\"Cold\")",
   "expected": "Hot\nWarm"
  },
  {
   "id": "lab3-q9",
   "groupId": "lab3",
   "type": "output",
   "difficulty": 2,
   "code": "age = 20\nhas_id = False\nif age >= 18:\n    if has_id:\n        print(\"Entry allowed\")\n    else:\n        print(\"ID required\")\n    print(\"This will always run when if condition is met.\")\nelse:\n    print(\"Too young\")",
   "expected": "ID required\nThis will always run when if condition is met."
  },
  {
   "id": "lab3-q10",
   "groupId": "lab3",
   "type": "output",
   "difficulty": 2,
   "code": "total = 75.0\nif total >= 100:\n    shipping = 0\nelif total >= 50:\n    shipping = 5\nelse:\n    shipping = 10\nprint(f\"Shipping: ${shipping:.2f}\")\nprint(f\"Total: ${total + shipping:.2f}\")",
   "expected": "Shipping: $5.00\nTotal: $80.00"
  },
  {
   "id": "lab3-q11",
   "groupId": "lab3",
   "type": "output",
   "difficulty": 2,
   "code": "name = \"\"\nif name:\n    print(f\"Hello, {name}!\")\nelse:\n    print(\"You did not enter a name.\")\nnumber = 0\nif number:\n    print(\"The number is non-zero.\")\nelse:\n    print(\"The number is zero.\")",
   "expected": "You did not enter a name.\nThe number is zero."
  },
  {
   "id": "lab3-q12",
   "groupId": "lab3",
   "type": "output",
   "difficulty": 3,
   "code": "a, b, c = 3, 3, 5\nif a <= 0 or b <= 0 or c <= 0:\n    print(\"invalid\")\nelif a + b <= c or a + c <= b or b + c <= a:\n    print(\"not a triangle\")\nelif a == b == c:\n    print(\"equilateral\")\nelif a == b or b == c or a == c:\n    print(\"isosceles\")\nelse:\n    print(\"scalene\")",
   "expected": "isosceles"
  },
  {
   "id": "lab4-q1",
   "groupId": "lab4",
   "type": "output",
   "difficulty": 1,
   "code": "for i in range(10, 0, -2):\n    print(i)",
   "expected": "10\n8\n6\n4\n2"
  },
  {
   "id": "lab4-q2",
   "groupId": "lab4",
   "type": "output",
   "difficulty": 1,
   "code": "total = 0\nfor i in range(1, 5):\n    total += i\nprint(total)",
   "expected": "10"
  },
  {
   "id": "lab4-q3",
   "groupId": "lab4",
   "type": "output",
   "difficulty": 2,
   "code": "total = 0\nfor i in range(1, 5):\n    total += i\n    print(\"i =\", i, \"total =\", total)",
   "expected": "i = 1 total = 1\ni = 2 total = 3\ni = 3 total = 6\ni = 4 total = 10"
  },
  {
   "id": "lab4-q4",
   "groupId": "lab4",
   "type": "output",
   "difficulty": 1,
   "code": "i = 3\nwhile i > 0:\n    print(i)\n    i -= 1",
   "expected": "3\n2\n1"
  },
  {
   "id": "lab4-q5",
   "groupId": "lab4",
   "type": "output",
   "difficulty": 1,
   "code": "for i in range(1, 6):\n    if i == 3:\n        continue\n    print(i)",
   "expected": "1\n2\n4\n5"
  },
  {
   "id": "lab4-q6",
   "groupId": "lab4",
   "type": "output",
   "difficulty": 2,
   "code": "for i in range(1, 10):\n    if i == 5:\n        break\n    print(i)\nprint(\"Loop ended\", i)",
   "expected": "1\n2\n3\n4\nLoop ended 5"
  },
  {
   "id": "lab4-q7",
   "groupId": "lab4",
   "type": "output",
   "difficulty": 2,
   "code": "for i in range(2):\n    for j in range(3):\n        print(i, j)",
   "expected": "0 0\n0 1\n0 2\n1 0\n1 1\n1 2"
  },
  {
   "id": "lab4-q8",
   "groupId": "lab4",
   "type": "output",
   "difficulty": 3,
   "code": "for i in range(1, 5):\n    print(i)\nelse:\n    print(\"Loop completed\")\nfor i in range(1, 5):\n    if i == 3:\n        break\n    print(i)\nelse:\n    print(\"This does not print\")",
   "expected": "1\n2\n3\n4\nLoop completed\n1\n2"
  },
  {
   "id": "lab4-q9",
   "groupId": "lab4",
   "type": "output",
   "difficulty": 2,
   "code": "total = 0\nfor i in range(1, 30):\n    if i % 2 == 0:\n        continue\n    total += i\nprint(total)",
   "expected": "225"
  },
  {
   "id": "lab4-q10",
   "groupId": "lab4",
   "type": "output",
   "difficulty": 2,
   "code": "for i in range(1, 6):\n    print(i)\nprint(i)",
   "expected": "1\n2\n3\n4\n5\n5"
  },
  {
   "id": "lab4-q11",
   "groupId": "lab4",
   "type": "output",
   "difficulty": 2,
   "code": "numbers = [4, 8, 15, 16, 23, 42]\ntarget = 20\nfor number in numbers:\n    if number == target:\n        print(\"Found\")\n        break\nelse:\n    print(\"Not found\")",
   "expected": "Not found"
  },
  {
   "id": "lab4-q12",
   "groupId": "lab4",
   "type": "output",
   "difficulty": 2,
   "code": "for i in range(1, 4):\n    for j in range(1, 4):\n        print(i * j, end=\" \")\n    print()",
   "expected": "1 2 3 \n2 4 6 \n3 6 9 "
  },
  {
   "id": "lab4-q13",
   "groupId": "lab4",
   "type": "output",
   "difficulty": 1,
   "code": "print(list(range(5, 5)))\nprint(list(range(5, 2)))\nprint(list(range(0, 10, 3)))",
   "expected": "[]\n[]\n[0, 3, 6, 9]"
  },
  {
   "id": "lab4-q14",
   "groupId": "lab4",
   "type": "output",
   "difficulty": 3,
   "code": "n = 17\nis_prime = True\nfor d in range(2, n):\n    if n % d == 0:\n        is_prime = False\n        break\nprint(n, is_prime)",
   "expected": "17 True"
  },
  {
   "id": "lab5-q1",
   "groupId": "lab5",
   "type": "output",
   "difficulty": 1,
   "code": "def greet():\n    print(\"Hello!\")\n\nprint(\"Before\")\ngreet()\nprint(\"Between\")\ngreet()\nprint(\"After\")",
   "expected": "Before\nHello!\nBetween\nHello!\nAfter"
  },
  {
   "id": "lab5-q2",
   "groupId": "lab5",
   "type": "output",
   "difficulty": 1,
   "code": "def show_line():\n    print(\"----------\")\n\ndef show_header():\n    show_line()\n    print(\"RESULTS\")\n    show_line()\n\nshow_header()\nprint(\"First Place\")",
   "expected": "----------\nRESULTS\n----------\nFirst Place"
  },
  {
   "id": "lab5-q3",
   "groupId": "lab5",
   "type": "output",
   "difficulty": 2,
   "code": "def show_sum(a, b):\n    print(a + b)\n\ndef calculate_sum(a, b):\n    return a + b\n\nx = show_sum(2, 3)\nprint(x)\ny = calculate_sum(2, 3)\nprint(y * 2)",
   "expected": "5\nNone\n10"
  },
  {
   "id": "lab5-q4",
   "groupId": "lab5",
   "type": "output",
   "difficulty": 2,
   "code": "def greet(name=\"Guest\", punctuation=\"!\"):\n    return f\"Hello, {name}{punctuation}\"\n\nprint(greet())\nprint(greet(\"Alice\"))\nprint(greet(\"Bob\", \"?\"))\nprint(greet(None, \"?\"))\nprint(greet(punctuation=\"?\"))",
   "expected": "Hello, Guest!\nHello, Alice!\nHello, Bob?\nHello, None?\nHello, Guest?"
  },
  {
   "id": "lab5-q5",
   "groupId": "lab5",
   "type": "output",
   "difficulty": 1,
   "code": "def power(base, exponent=2):\n    return base ** exponent\n\nprint(power(4))\nprint(power(4, 3))\nprint(power(exponent=3, base=4))",
   "expected": "16\n64\n64"
  },
  {
   "id": "lab5-q6",
   "groupId": "lab5",
   "type": "output",
   "difficulty": 3,
   "code": "def total(*numbers):\n    result = 0\n    for number in numbers:\n        print(\"Number,\", number)\n        result += number\n    return result\n\nprint(total(4, 6))\nprint(total())",
   "expected": "Number, 4\nNumber, 6\n10\n0"
  },
  {
   "id": "lab5-q7",
   "groupId": "lab5",
   "type": "output",
   "difficulty": 2,
   "code": "x = 10\ndef show_values():\n    x = 5\n    print(\"Inside:\", x)\n\nshow_values()\nprint(\"Outside:\", x)",
   "expected": "Inside: 5\nOutside: 10"
  },
  {
   "id": "lab5-q8",
   "groupId": "lab5",
   "type": "output",
   "difficulty": 2,
   "code": "counter = 0\ndef increase():\n    global counter\n    counter += 1\n\nincrease()\nincrease()\nprint(counter)",
   "expected": "2"
  },
  {
   "id": "lab5-q9",
   "groupId": "lab5",
   "type": "output",
   "difficulty": 2,
   "code": "def double(number):\n    return number * 2\n\ndef apply(function, value):\n    return function(value)\n\ndef make_multiplier(factor):\n    def multiply(number):\n        return number * factor\n    return multiply\n\noperation = double\nprint(operation(6))\nprint(apply(double, 7))\ntimes_three = make_multiplier(3)\nprint(times_three(5))",
   "expected": "12\n14\n15"
  },
  {
   "id": "lab5-q10",
   "groupId": "lab5",
   "type": "output",
   "difficulty": 2,
   "code": "def factorial(n):\n    if n == 0:\n        return 1\n    return n * factorial(n - 1)\n\ndef count(n):\n    if n == 0:\n        return 0\n    return 1 + count(n - 1)\n\nprint(factorial(4))\nprint(count(3))",
   "expected": "24\n3"
  },
  {
   "id": "lab5-q11",
   "groupId": "lab5",
   "type": "output",
   "difficulty": 3,
   "code": "def check(n):\n    if n < 0:\n        return \"negative\"\n    print(\"checking\")\n    return \"other\"\n\nprint(check(-2))\nprint(check(3))",
   "expected": "negative\nchecking\nother"
  },
  {
   "id": "lab5-q12",
   "groupId": "lab5",
   "type": "output",
   "difficulty": 3,
   "code": "def add(a, b):\n    print(a + b)\n\nadd(2, 3)\nadd(\"Ada \", \"Lovelace\")\nadd(True, False)\nadd([1], [2, 3])",
   "expected": "5\nAda Lovelace\n1\n[1, 2, 3]"
  },
  {
   "id": "lab5-q13",
   "groupId": "lab5",
   "type": "output",
   "difficulty": 2,
   "code": "def add_item(item, items=None):\n    if items is None:\n        items = []\n    items.append(item)\n    return items\n\nprint(add_item(\"pen\"))\nprint(add_item(\"book\"))",
   "expected": "['pen']\n['book']"
  },
  {
   "id": "lab5-q14",
   "groupId": "lab5",
   "type": "output",
   "difficulty": 2,
   "code": "students = [(\"Alice\", 82), (\"Bob\", 95), (\"Cara\", 74)]\nordered = sorted(students, key=lambda item: item[1])\nprint(ordered)\nsquare = lambda number: number * number\nprint(square(5))",
   "expected": "[('Cara', 74), ('Alice', 82), ('Bob', 95)]\n25"
  },
  {
   "id": "lab5-q15",
   "groupId": "lab5",
   "type": "output",
   "difficulty": 3,
   "code": "def classify_average(average):\n    if average >= 85:\n        return \"Excellent\"\n    elif average >= 60:\n        return \"Pass\"\n    else:\n        return \"Needs improvement\"\n\ndef calculate_average(*scores):\n    if len(scores) == 0:\n        return None\n    return sum(scores) / len(scores)\n\ndef print_report(name, *scores):\n    average = calculate_average(*scores)\n    if average is None:\n        print(f\"{name}: no scores provided\")\n    else:\n        print(f\"{name}: {average:.1f} - {classify_average(average)}\")\n\nprint_report(\"Alice\", 90, 80, 85)\nprint_report(\"Bob\", 55, 65)\nprint_report(\"Cara\")",
   "expected": "Alice: 85.0 - Excellent\nBob: 60.0 - Pass\nCara: no scores provided"
  },
  {
   "id": "lab5-q16",
   "groupId": "lab5",
   "type": "output",
   "difficulty": 1,
   "code": "def repeat(text, times=2):\n    return text * times\n\nprint(repeat(\"Go\"))\nprint(repeat(\"Hi\", 3))",
   "expected": "GoGo\nHiHiHi"
  },
  {
   "id": "lab6-q1",
   "groupId": "lab6",
   "type": "output",
   "difficulty": 1,
   "code": "items = [\"a\", \"b\", \"c\", \"d\"]\nprint(items[1], items[-2])",
   "expected": "b c"
  },
  {
   "id": "lab6-q2",
   "groupId": "lab6",
   "type": "output",
   "difficulty": 1,
   "code": "numbers = [0, 1, 2, 3, 4, 5]\nprint(numbers[1:5:2])\nvalues = [10, 20, 30, 40, 50, 60]\nprint(values[1:5:3])\nprint(values[::-1])",
   "expected": "[1, 3]\n[20, 50]\n[60, 50, 40, 30, 20, 10]"
  },
  {
   "id": "lab6-q3",
   "groupId": "lab6",
   "type": "output",
   "difficulty": 2,
   "code": "items = [1, 2, 3]\nitems.append(4)\nitems.insert(1, 9)\nitems.pop(2)\nprint(items)",
   "expected": "[1, 9, 3, 4]"
  },
  {
   "id": "lab6-q4",
   "groupId": "lab6",
   "type": "output",
   "difficulty": 2,
   "code": "values = [4, 1, 3]\nresult = values.sort()\nprint(values)\nprint(result)",
   "expected": "[1, 3, 4]\nNone"
  },
  {
   "id": "lab6-q5",
   "groupId": "lab6",
   "type": "output",
   "difficulty": 2,
   "code": "print([x * 2 for x in range(5) if x % 2 == 1])\nprint([x ** 2 for x in range(6)])",
   "expected": "[2, 6]\n[0, 1, 4, 9, 16, 25]"
  },
  {
   "id": "lab6-q6",
   "groupId": "lab6",
   "type": "output",
   "difficulty": 2,
   "code": "a = [10, 20]\nb = a\nb.append(30)\nprint(a)\nc = a.copy()\nc.append(40)\nprint(a, c)",
   "expected": "[10, 20, 30]\n[10, 20, 30] [10, 20, 30, 40]"
  },
  {
   "id": "lab6-q7",
   "groupId": "lab6",
   "type": "output",
   "difficulty": 2,
   "code": "a = (7)\nb = (7,)\nprint(type(a), type(b))",
   "expected": "<class 'int'> <class 'tuple'>"
  },
  {
   "id": "lab6-q8",
   "groupId": "lab6",
   "type": "output",
   "difficulty": 2,
   "code": "a, b, *rest = (5, 6, 7, 8)\nprint(a, b, rest)\nfirst, *middle, last = \"PYTHON\"\nprint(first, middle, last)",
   "expected": "5 6 [7, 8]\nP ['Y', 'T', 'H', 'O'] N"
  },
  {
   "id": "lab6-q9",
   "groupId": "lab6",
   "type": "output",
   "difficulty": 2,
   "code": "a = [1]\na.append([2, 3])\na.extend([4, 5])\nprint(a)\nprint(len(a))",
   "expected": "[1, [2, 3], 4, 5]\n4"
  },
  {
   "id": "lab6-q10",
   "groupId": "lab6",
   "type": "output",
   "difficulty": 2,
   "code": "a = [0, 1, 2, 3, 4]\na[1:4] = [9]\nprint(a)\nfruits = [\"apple\", \"banana\", \"cherry\"]\nfruits[0:2] = [\"\"]\nprint(fruits)",
   "expected": "[0, 9, 4]\n['', 'cherry']"
  },
  {
   "id": "lab6-q11",
   "groupId": "lab6",
   "type": "output",
   "difficulty": 3,
   "code": "grid = [[0] * 3 for _ in range(2)]\ngrid[0][0] = 1\nprint(grid)\nwrong = [[0] * 3] * 2\nwrong[0][0] = 1\nprint(wrong)",
   "expected": "[[1, 0, 0], [0, 0, 0]]\n[[1, 0, 0], [1, 0, 0]]"
  },
  {
   "id": "lab6-q12",
   "groupId": "lab6",
   "type": "output",
   "difficulty": 2,
   "code": "record = (\"Alice\", [70, 80])\nrecord[1].append(90)\nprint(record)",
   "expected": "('Alice', [70, 80, 90])"
  },
  {
   "id": "lab6-q13",
   "groupId": "lab6",
   "type": "output",
   "difficulty": 2,
   "code": "print([1, 2] == [1, 2])\nprint([1, 2] == (1, 2))\nprint([1, 3] > [1, 2])\nprint(bool([]), bool(()))",
   "expected": "True\nFalse\nTrue\nFalse False"
  },
  {
   "id": "lab6-q14",
   "groupId": "lab6",
   "type": "output",
   "difficulty": 1,
   "code": "repeated = [0, 1] * 4\nprint(repeated)\nprint(len(repeated))",
   "expected": "[0, 1, 0, 1, 0, 1, 0, 1]\n8"
  },
  {
   "id": "lab6-q15",
   "groupId": "lab6",
   "type": "output",
   "difficulty": 3,
   "code": "student1 = \"Alice\"\nstudent2 = \"Bob\"\nstudent3 = \"Charlie\"\nstudents = [\"Alice\", \"Bob\", \"Charlie\"]\nprint(students == student1, student2, student3)",
   "expected": "False Bob Charlie"
  },
  {
   "id": "lab6-q16",
   "groupId": "lab6",
   "type": "output",
   "difficulty": 2,
   "code": "names = [\"Zoe\", \"alex\", \"Bob\"]\nprint(sorted(names))\nprint(sorted(names, key=str.lower))\nwords = [\"pear\", \"watermelon\", \"fig\"]\nwords.sort(key=len)\nprint(words)",
   "expected": "['Bob', 'Zoe', 'alex']\n['alex', 'Bob', 'Zoe']\n['fig', 'pear', 'watermelon']"
  },
  {
   "id": "lab6-q17",
   "groupId": "lab6",
   "type": "output",
   "difficulty": 1,
   "code": "x, y = divmod(17, 5)\nprint(x, y)\nfor index, name in enumerate([\"Ada\", \"Ben\"], start=1):\n    print(index, name)",
   "expected": "3 2\n1 Ada\n2 Ben"
  },
  {
   "id": "lab6-q18",
   "groupId": "lab6",
   "type": "output",
   "difficulty": 2,
   "code": "numbers = [5, 2, 9, 1, 5, 6]\nnumbers.sort()\nnumbers.reverse()\nprint(numbers)\nprint(numbers.index(5), numbers.count(5), numbers.pop())",
   "expected": "[9, 6, 5, 5, 2, 1]\n2 2 1"
  },
  {
   "id": "lab7-q1",
   "groupId": "lab7",
   "type": "output",
   "difficulty": 1,
   "code": "d = {\"a\": 10}\nprint(d.get(\"b\"))\nprint(d.get(\"b\", 0))",
   "expected": "None\n0"
  },
  {
   "id": "lab7-q2",
   "groupId": "lab7",
   "type": "output",
   "difficulty": 1,
   "code": "d = {\"a\": 1, \"b\": 2}\nd[\"a\"] = 9\nprint(len(d), d[\"a\"])",
   "expected": "2 9"
  },
  {
   "id": "lab7-q3",
   "groupId": "lab7",
   "type": "output",
   "difficulty": 1,
   "code": "d = {\"red\": 5}\nprint(\"red\" in d)\nprint(5 in d)\nprint(5 in d.values())",
   "expected": "True\nFalse\nTrue"
  },
  {
   "id": "lab7-q4",
   "groupId": "lab7",
   "type": "output",
   "difficulty": 2,
   "code": "counts = {}\nfor x in [1, 2, 1, 1]:\n    counts[x] = counts.get(x, 0) + 1\nprint(counts)",
   "expected": "{1: 3, 2: 1}"
  },
  {
   "id": "lab7-q5",
   "groupId": "lab7",
   "type": "output",
   "difficulty": 1,
   "code": "values = {1, 1, 2, 2, 3}\nprint(len(values))\nprint(values)",
   "expected": "3\n{1, 2, 3}"
  },
  {
   "id": "lab7-q6",
   "groupId": "lab7",
   "type": "output",
   "difficulty": 2,
   "code": "a = {1, 2, 3}\nb = {3, 4}\nprint(a - b)\nprint(b - a)\nprint(a & b, a | b)",
   "expected": "{1, 2}\n{4}\n{3} {1, 2, 3, 4}"
  },
  {
   "id": "lab7-q7",
   "groupId": "lab7",
   "type": "output",
   "difficulty": 3,
   "code": "a = {1, 2}\nb = {1, 2}\nc = {1, 2, 3}\nprint(a <= b, a < b)\nprint(a < c, c.issuperset(a))",
   "expected": "True False\nTrue True"
  },
  {
   "id": "lab7-q8",
   "groupId": "lab7",
   "type": "output",
   "difficulty": 3,
   "code": "groups = {}\ngroups.setdefault(\"A\", []).append(\"Alice\")\ngroups.setdefault(\"A\", []).append(\"Bob\")\nprint(groups)",
   "expected": "{'A': ['Alice', 'Bob']}"
  },
  {
   "id": "lab7-q9",
   "groupId": "lab7",
   "type": "output",
   "difficulty": 2,
   "code": "settings = {\"theme\": \"dark\", \"volume\": 5}\nprint(settings.popitem())\nprint(settings)",
   "expected": "('volume', 5)\n{'theme': 'dark'}"
  },
  {
   "id": "lab7-q10",
   "groupId": "lab7",
   "type": "output",
   "difficulty": 2,
   "code": "squares = {n: n * n for n in range(1, 5)}\nprint(squares)\nevens = {n: n * n for n in range(6) if n % 2 == 0}\nprint(evens)",
   "expected": "{1: 1, 2: 4, 3: 9, 4: 16}\n{0: 0, 2: 4, 4: 16}"
  },
  {
   "id": "lab7-q11",
   "groupId": "lab7",
   "type": "output",
   "difficulty": 2,
   "code": "a = {\"x\": 1, \"y\": 2}\nb = {\"y\": 9, \"z\": 3}\nprint(a | b)\ncopy = a.copy()\ncopy[\"x\"] = 100\nprint(a[\"x\"])",
   "expected": "{'x': 1, 'y': 9, 'z': 3}\n1"
  },
  {
   "id": "lab7-q12",
   "groupId": "lab7",
   "type": "output",
   "difficulty": 2,
   "code": "prices = {\"apple\": 1.5, \"banana\": 2.0}\nprices[\"date\"] = 3.0\nprices[\"banana\"] = 2.2\ndel prices[\"apple\"]\nremoved = prices.pop(\"banana\")\nprint(removed)\nprint(prices)\nprint(prices.pop(\"kiwi\", \"not found\"))",
   "expected": "2.2\n{'date': 3.0}\nnot found"
  },
  {
   "id": "lab7-q13",
   "groupId": "lab7",
   "type": "output",
   "difficulty": 2,
   "code": "student = {\"name\": \"Bob\", \"age\": 20}\nstudent.update({\"age\": 21, \"major\": \"SE\"})\nprint(student)\nprint(list(student.keys()))",
   "expected": "{'name': 'Bob', 'age': 21, 'major': 'SE'}\n['name', 'age', 'major']"
  },
  {
   "id": "lab7-q14",
   "groupId": "lab7",
   "type": "output",
   "difficulty": 2,
   "code": "python = {\"Alice\", \"Bob\", \"Cem\"}\njava = {\"Bob\", \"Cem\", \"Deniz\"}\nprint(sorted(python & java))\nprint(sorted(python - java))\nprint(sorted(python ^ java))",
   "expected": "['Bob', 'Cem']\n['Alice']\n['Alice', 'Deniz']"
  },
  {
   "id": "lab7-q15",
   "groupId": "lab7",
   "type": "output",
   "difficulty": 3,
   "code": "lookup = {frozenset({1, 2}): \"group A\"}\nprint(lookup[frozenset({2, 1})])\nfixed = frozenset([1, 2, 3])\nprint(3 in fixed, len(fixed | {3, 4}))",
   "expected": "group A\nTrue 4"
  },
  {
   "id": "lab7-q16",
   "groupId": "lab7",
   "type": "output",
   "difficulty": 2,
   "code": "students = {\n    \"Alice\": {\"age\": 24, \"grade\": \"A\"},\n    \"Bob\": {\"age\": 22, \"grade\": \"B\"}\n}\nstudents[\"David\"] = {\"age\": 25, \"grade\": \"B\"}\nstudents[\"Bob\"][\"grade\"] = \"A\"\nfor name, info in students.items():\n    print(name, info[\"grade\"])",
   "expected": "Alice A\nBob A\nDavid B"
  },
  {
   "id": "lab7-q17",
   "groupId": "lab7",
   "type": "output",
   "difficulty": 2,
   "code": "grades = {\"Alice\": 92, \"Bob\": 57, \"Cem\": 74}\nfor score in grades.values():\n    pass\nprint(score)\nfor name, score in grades.items():\n    if score >= 60:\n        print(name, \"passed\")\n    else:\n        print(name, \"failed\")",
   "expected": "74\nAlice passed\nBob failed\nCem passed"
  },
  {
   "id": "lab7-q18",
   "groupId": "lab7",
   "type": "output",
   "difficulty": 3,
   "code": "a = {1, 2, 3}\na.update({3, 4})\na.intersection_update({2, 4, 6})\nprint(a)\na.symmetric_difference_update({4, 5})\nprint(a)",
   "expected": "{2, 4}\n{2, 5}"
  },
  {
   "id": "lab8-q1",
   "groupId": "lab8",
   "type": "output",
   "difficulty": 1,
   "code": "with open(\"message.txt\", \"w\", encoding=\"utf-8\") as file:\n    file.write(\"Welcome to Python!\\n\")\n\nwith open(\"message.txt\", \"r\", encoding=\"utf-8\") as file:\n    print(file.read())",
   "expected": "Welcome to Python!"
  },
  {
   "id": "lab8-q2",
   "groupId": "lab8",
   "type": "output",
   "difficulty": 2,
   "code": "with open(\"letters.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"ABCDEF\")\n\nwith open(\"letters.txt\", \"r\", encoding=\"utf-8\") as f:\n    print(f.read(2))\n    print(f.read(2))\n    print(f.read())",
   "expected": "AB\nCD\nEF"
  },
  {
   "id": "lab8-q3",
   "groupId": "lab8",
   "type": "output",
   "difficulty": 2,
   "code": "with open(\"notes.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"One\\nTwo\\n\")\n\nwith open(\"notes.txt\", \"r\", encoding=\"utf-8\") as f:\n    first = f.readline()\n    print(repr(first))\n    print(repr(f.readline()))\n    print(repr(f.readline()))",
   "expected": "'One\\n'\n'Two\\n'\n''"
  },
  {
   "id": "lab8-q4",
   "groupId": "lab8",
   "type": "output",
   "difficulty": 2,
   "code": "with open(\"notes.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"One\\nTwo\\nThree\\n\")\n\nwith open(\"notes.txt\", \"r\", encoding=\"utf-8\") as f:\n    lines = f.readlines()\nprint(lines)\nprint(len(lines))",
   "expected": "['One\\n', 'Two\\n', 'Three\\n']\n3"
  },
  {
   "id": "lab8-q5",
   "groupId": "lab8",
   "type": "output",
   "difficulty": 1,
   "code": "with open(\"log.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"Hi\\n\")\nwith open(\"log.txt\", \"a\", encoding=\"utf-8\") as f:\n    f.write(\"Bye\\n\")\nwith open(\"log.txt\", \"r\", encoding=\"utf-8\") as f:\n    print(f.read(), end=\"\")",
   "expected": "Hi\nBye"
  },
  {
   "id": "lab8-q6",
   "groupId": "lab8",
   "type": "output",
   "difficulty": 2,
   "code": "with open(\"out.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.writelines([\"A\", \"B\", \"C\"])\nwith open(\"out.txt\", \"r\", encoding=\"utf-8\") as f:\n    print(f.read())",
   "expected": "ABC"
  },
  {
   "id": "lab8-q7",
   "groupId": "lab8",
   "type": "output",
   "difficulty": 3,
   "code": "with open(\"sample.bin\", \"wb\") as file:\n    file.write(b\"ABCDE\")\n\nwith open(\"sample.bin\", \"rb\") as file:\n    print(file.tell())\n    print(file.read(2))\n    print(file.tell())\n    file.seek(0)\n    print(file.read(1))",
   "expected": "0\nb'AB'\n2\nb'A'"
  },
  {
   "id": "lab8-q8",
   "groupId": "lab8",
   "type": "output",
   "difficulty": 3,
   "code": "with open(\"sample.bin\", \"wb\") as file:\n    file.write(b\"ABCDE\")\n\nwith open(\"sample.bin\", \"rb\") as file:\n    file.seek(2, 0)\n    print(file.read(1))\n    file.seek(-1, 2)\n    print(file.read(1))\n    file.seek(3)\n    print(file.read(1))",
   "expected": "b'C'\nb'E'\nb'D'"
  },
  {
   "id": "lab8-q9",
   "groupId": "lab8",
   "type": "output",
   "difficulty": 2,
   "code": "with open(\"data.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"old data\")\nwith open(\"data.txt\", \"w\", encoding=\"utf-8\") as f:\n    pass\nwith open(\"data.txt\", \"r\", encoding=\"utf-8\") as f:\n    print(repr(f.read()))",
   "expected": "''"
  },
  {
   "id": "lab8-q10",
   "groupId": "lab8",
   "type": "output",
   "difficulty": 2,
   "code": "with open(\"notes.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"Python\\n\\n   \\nis fun\\n\")\n\ndef count_lines(path):\n    total = 0\n    nonempty = 0\n    with open(path, \"r\", encoding=\"utf-8\") as file:\n        for line in file:\n            total += 1\n            if line.strip():\n                nonempty += 1\n    return total, nonempty\n\nprint(count_lines(\"notes.txt\"))",
   "expected": "(4, 2)"
  },
  {
   "id": "lab8-q11",
   "groupId": "lab8",
   "type": "output",
   "difficulty": 2,
   "code": "import csv\nrows = [[\"Name\", \"Score\"], [\"Alice\", 85], [\"Bob\", 92]]\nwith open(\"students.csv\", \"w\", encoding=\"utf-8\", newline=\"\") as file:\n    writer = csv.writer(file)\n    writer.writerows(rows)\n\nwith open(\"students.csv\", \"r\", encoding=\"utf-8\", newline=\"\") as file:\n    for row in csv.reader(file):\n        print(row)",
   "expected": "['Name', 'Score']\n['Alice', '85']\n['Bob', '92']"
  },
  {
   "id": "lab8-q12",
   "groupId": "lab8",
   "type": "output",
   "difficulty": 1,
   "code": "try:\n    with open(\"missing_file_xyz.txt\", \"r\", encoding=\"utf-8\") as file:\n        print(file.read())\nexcept FileNotFoundError:\n    print(\"The file does not exist.\")",
   "expected": "The file does not exist."
  },
  {
   "id": "lab8-q13",
   "groupId": "lab8",
   "type": "output",
   "difficulty": 2,
   "code": "message = \"Hello\"\nraw = message.encode(\"utf-8\")\nprint(raw)\nprint(raw.decode(\"utf-8\"))\nprint(len(\"é\"), len(\"é\".encode(\"utf-8\")))",
   "expected": "b'Hello'\nHello\n1 2"
  },
  {
   "id": "lab8-q14",
   "groupId": "lab8",
   "type": "output",
   "difficulty": 2,
   "code": "import json\nstudent = {\"name\": \"Ada\", \"scores\": [80, 95]}\nwith open(\"student.json\", \"w\", encoding=\"utf-8\") as file:\n    json.dump(student, file)\nwith open(\"student.json\", \"r\", encoding=\"utf-8\") as file:\n    restored = json.load(file)\nprint(restored[\"scores\"])\nprint(restored == student)",
   "expected": "[80, 95]\nTrue"
  },
  {
   "id": "lab8-q15",
   "groupId": "lab8",
   "type": "output",
   "difficulty": 2,
   "code": "with open(\"colors.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.writelines([\"Red\\n\", \"Green\\n\", \"Blue\\n\"])\n\nwith open(\"colors.txt\", \"r\", encoding=\"utf-8\") as f:\n    for number, line in enumerate(f, start=1):\n        print(number, line.rstrip(\"\\n\"))",
   "expected": "1 Red\n2 Green\n3 Blue"
  },
  {
   "id": "lab8-q16",
   "groupId": "lab8",
   "type": "output",
   "difficulty": 3,
   "code": "with open(\"unique.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"1\")\ntry:\n    with open(\"unique.txt\", \"x\", encoding=\"utf-8\") as f:\n        f.write(\"2\")\nexcept FileExistsError as e:\n    print(type(e).__name__)",
   "expected": "FileExistsError"
  },
  {
   "id": "lab8-q17",
   "groupId": "lab8",
   "type": "output",
   "difficulty": 3,
   "code": "with open(\"score.txt\", \"w\", encoding=\"utf-8\") as f:\n    try:\n        f.write(98)\n    except TypeError:\n        print(\"TypeError\")\n    f.write(str(98))\nwith open(\"score.txt\", encoding=\"utf-8\") as f:\n    print(f.read())",
   "expected": "TypeError\n98"
  },
  {
   "id": "lab9-q1",
   "groupId": "lab9",
   "type": "output",
   "difficulty": 1,
   "code": "text = \"SE1003\"\nprint(text[2])\nprint(text[-1])",
   "expected": "1\n3"
  },
  {
   "id": "lab9-q2",
   "groupId": "lab9",
   "type": "output",
   "difficulty": 2,
   "code": "text = \"programming\"\nprint(text[0:7:2])\nprint(text[-4:])\nprint(text[::-1])",
   "expected": "porm\nming\ngnimmargorp"
  },
  {
   "id": "lab9-q3",
   "groupId": "lab9",
   "type": "output",
   "difficulty": 2,
   "code": "text = \"cat\"\nprint(text[1:100])\nprint(repr(text[100:]))",
   "expected": "at\n''"
  },
  {
   "id": "lab9-q4",
   "groupId": "lab9",
   "type": "output",
   "difficulty": 1,
   "code": "text = \"Python programming\"\nprint(\"Python\" in text)\nprint(\"python\" in text)\nprint(\"GRAM\" in text.upper())",
   "expected": "True\nFalse\nTrue"
  },
  {
   "id": "lab9-q5",
   "groupId": "lab9",
   "type": "output",
   "difficulty": 1,
   "code": "print(\"ha\" * 3 + \"!\")",
   "expected": "hahaha!"
  },
  {
   "id": "lab9-q6",
   "groupId": "lab9",
   "type": "output",
   "difficulty": 2,
   "code": "text = \" Python \"\nresult = text.strip()\nprint(repr(text))\nprint(repr(result))",
   "expected": "' Python '\n'Python'"
  },
  {
   "id": "lab9-q7",
   "groupId": "lab9",
   "type": "output",
   "difficulty": 2,
   "code": "text = \"banana\"\nprint(text.find(\"x\"))\ntry:\n    print(text.index(\"x\"))\nexcept ValueError:\n    print(\"ValueError\")\nprint(text.find(\"na\"), text.rfind(\"na\"), text.count(\"a\"))",
   "expected": "-1\nValueError\n2 4 3"
  },
  {
   "id": "lab9-q8",
   "groupId": "lab9",
   "type": "output",
   "difficulty": 1,
   "code": "words = \"one   two three\".split()\nprint(words)\nprint(\"-\".join(words))",
   "expected": "['one', 'two', 'three']\none-two-three"
  },
  {
   "id": "lab9-q9",
   "groupId": "lab9",
   "type": "output",
   "difficulty": 2,
   "code": "print(\"Room7\".isalnum())\nprint(\"Room 7\".isalnum())\nprint(\"\".isalpha())\nprint(\"2026\".isdigit())",
   "expected": "True\nFalse\nFalse\nTrue"
  },
  {
   "id": "lab9-q10",
   "groupId": "lab9",
   "type": "output",
   "difficulty": 3,
   "code": "name = \"Ada\"\nprint(f\"|{name:<6}|\")\nprint(f\"|{name:>6}|\")\nprint(f\"|{name:^7}|\")",
   "expected": "|Ada   |\n|   Ada|\n|  Ada  |"
  },
  {
   "id": "lab9-q11",
   "groupId": "lab9",
   "type": "output",
   "difficulty": 2,
   "code": "price = 12.5\nprint(f\"Price: {price:.2f}\")\nprint(f\"{12500:,}\")\nprint(f\"{0.875:.1%}\")",
   "expected": "Price: 12.50\n12,500\n87.5%"
  },
  {
   "id": "lab9-q12",
   "groupId": "lab9",
   "type": "output",
   "difficulty": 2,
   "code": "name = \"Bob\"\nage = 25\nprint(\"My name is {} and I am {}.\".format(name, age))\nprint(\"{1} is {0} years old.\".format(age, name))\nprint(\"Name: %s, age: %d\" % (name, age))",
   "expected": "My name is Bob and I am 25.\nBob is 25 years old.\nName: Bob, age: 25"
  },
  {
   "id": "lab9-q13",
   "groupId": "lab9",
   "type": "output",
   "difficulty": 1,
   "code": "original = \"banana\"\nchanged = original.replace(\"a\", \"o\")\nprint(original)\nprint(changed)",
   "expected": "banana\nbonono"
  },
  {
   "id": "lab9-q14",
   "groupId": "lab9",
   "type": "output",
   "difficulty": 2,
   "code": "code = \"00042\"\nprint(code.strip(\"0\"))\nfilename = \"report.txt\"\nprint(filename.removesuffix(\".txt\"))\nprint(filename.removeprefix(\"re\"))",
   "expected": "42\nreport\nport.txt"
  },
  {
   "id": "lab9-q15",
   "groupId": "lab9",
   "type": "output",
   "difficulty": 3,
   "code": "record = \"student=Alice\"\nkey, separator, value = record.partition(\"=\")\nprint(key, value)\nprint(\"no separator\".partition(\"=\"))",
   "expected": "student Alice\n('no separator', '', '')"
  },
  {
   "id": "lab9-q16",
   "groupId": "lab9",
   "type": "output",
   "difficulty": 2,
   "code": "text = \"Python\"\nprint(min(text), max(text))\nprint(sorted(text))\nprint(ord(\"A\"), chr(66))",
   "expected": "P y\n['P', 'h', 'n', 'o', 't', 'y']\n65 B"
  },
  {
   "id": "lab9-q17",
   "groupId": "lab9",
   "type": "output",
   "difficulty": 2,
   "code": "def count_vowels(text):\n    vowels = \"aeiou\"\n    count = 0\n    for char in text.lower():\n        if char in vowels:\n            count += 1\n    return count\n\nprint(count_vowels(\"Programming\"))\nprint(count_vowels(\"AEIOU xyz\"))",
   "expected": "3\n5"
  },
  {
   "id": "lab9-q18",
   "groupId": "lab9",
   "type": "output",
   "difficulty": 2,
   "code": "name = \" alice   \"\nname.strip()\nprint(repr(name))\nname = name.strip().title()\nprint(repr(name))",
   "expected": "' alice   '\n'Alice'"
  },
  {
   "id": "lab9-q19",
   "groupId": "lab9",
   "type": "output",
   "difficulty": 1,
   "code": "numbers = [1, 2, 3]\nprint(\"-\".join(str(n) for n in numbers))",
   "expected": "1-2-3"
  },
  {
   "id": "lab9-q20",
   "groupId": "lab9",
   "type": "output",
   "difficulty": 2,
   "code": "print(\"Ada\".ljust(8, \".\"))\nprint(\"Ada\".rjust(8, \".\"))\nprint(\"Ada\".center(8, \".\"))",
   "expected": "Ada.....\n.....Ada\n..Ada..."
  },
  {
   "id": "lab9-q21",
   "groupId": "lab9",
   "type": "output",
   "difficulty": 2,
   "code": "text = \"Hello, world!\"\ntext = \"h\" + text[1:]\nprint(text)\nprint(text.title())\nprint(text.swapcase())",
   "expected": "hello, world!\nHello, World!\nHELLO, WORLD!"
  },
  {
   "id": "lab9-q22",
   "groupId": "lab9",
   "type": "output",
   "difficulty": 3,
   "code": "def is_palindrome(text):\n    cleaned = \"\"\n    for char in text:\n        if char.isalnum():\n            cleaned += char.casefold()\n    return cleaned == cleaned[::-1]\n\nprint(is_palindrome(\"level\"))\nprint(is_palindrome(\"Hello\"))\nprint(is_palindrome(\"A man, a plan, a canal: Panama\"))",
   "expected": "True\nFalse\nTrue"
  },
  {
   "id": "kapsam-q1",
   "groupId": "kapsam",
   "type": "output",
   "difficulty": 2,
   "code": "a = 10\ndef f():\n    return a * 2\na = 7\nprint(f())",
   "expected": "14"
  },
  {
   "id": "kapsam-q2",
   "groupId": "kapsam",
   "type": "tf",
   "difficulty": 2,
   "prompt": "This code raises an error when it is run.",
   "code": "def g():\n    return 5 + \"x\"\nprint(\"start\")",
   "explanation": "It does not raise an error; the output is `start`. `g()` is never called, so the line `5 + \"x\"` inside it never runs. Python is dynamically typed: a type error only appears when that line runs.",
   "answer": false
  },
  {
   "id": "kapsam-q3",
   "groupId": "kapsam",
   "type": "output",
   "difficulty": 3,
   "code": "n = 1\ndef outer():\n    n = 2\n    def inner():\n        return n\n    return inner\nn = 3\nprint(outer()())",
   "expected": "2"
  },
  {
   "id": "lab6q-q1",
   "groupId": "lab6q",
   "type": "output",
   "difficulty": 1,
   "code": "items = [5, 10, 15, 20, 25]\nitems.insert(2, 99)\nx = items.pop()\nitems.remove(10)\nprint(items, x)",
   "expected": "[5, 99, 15, 20] 25"
  },
  {
   "id": "lab6q-q2",
   "groupId": "lab6q",
   "type": "output",
   "difficulty": 2,
   "code": "letters = [\"p\", \"y\", \"t\", \"h\", \"o\", \"n\"]\nprint(letters[-2], letters[1:-1])\nprint(letters[4:100])\nprint(letters[::-2])",
   "expected": "o ['y', 't', 'h', 'o']\n['o', 'n']\n['n', 'h', 'y']"
  },
  {
   "id": "lab6q-q3",
   "groupId": "lab6q",
   "type": "output",
   "difficulty": 2,
   "code": "nums = [10, 20, 30, 40, 50, 60, 70]\nprint(nums[1:6:2])\nprint(nums[-3:])\nprint(nums[5:2:-1])",
   "expected": "[20, 40, 60]\n[50, 60, 70]\n[60, 50, 40]"
  },
  {
   "id": "lab6q-q4",
   "groupId": "lab6q",
   "type": "output",
   "difficulty": 2,
   "code": "values = [4, 1, 3]\na = values.sort()\nb = sorted([9, 7, 8], reverse=True)\nprint(values, a, b)",
   "expected": "[1, 3, 4] None [9, 8, 7]"
  },
  {
   "id": "lab6q-q5",
   "groupId": "lab6q",
   "type": "mc",
   "difficulty": 2,
   "prompt": "What is printed? Which line raises an error, and which error?",
   "code": "L = [3, 5, 7]\nx = L.pop(1)\nL.remove(3)\nprint(x, L)\nL.remove(3)",
   "explanation": "`pop(1)` removes the 5 at index 1; `remove(3)` → [7]. The second `remove(3)` raises a ValueError because there is no 3 left.",
   "choices": [
    "3 [7]\nKeyError: 3",
    "7 [5]\nValueError: list.remove(x): x not in list",
    "5 [7]",
    "5 [7]\nValueError: list.remove(x): x not in list",
    "5 [5, 7]\nIndexError: list index out of range"
   ],
   "answer": 3
  },
  {
   "id": "lab6q-q6",
   "groupId": "lab6q",
   "type": "output",
   "difficulty": 1,
   "code": "words = [\"cat\", \"dog\"]\nprint(\"cat\" in words, \"do\" in words, \"bird\" not in words, \"a\" in \"cat\")",
   "expected": "True False True True"
  },
  {
   "id": "lab6q-q7",
   "groupId": "lab6q",
   "type": "output",
   "difficulty": 1,
   "code": "print([n * 10 for n in range(6) if n % 3 != 0])",
   "expected": "[10, 20, 40, 50]"
  },
  {
   "id": "lab6q-q8",
   "groupId": "lab6q",
   "type": "output",
   "difficulty": 2,
   "code": "a = [1, 2, 3]\nb = a\nc = a.copy()\nb.append(4)\nc[0] = 99\nprint(a, b, c)",
   "expected": "[1, 2, 3, 4] [1, 2, 3, 4] [99, 2, 3]"
  },
  {
   "id": "lab6q-q9",
   "groupId": "lab6q",
   "type": "output",
   "difficulty": 3,
   "code": "rows = [[0] * 2] * 3\nrows[1][0] = 5\ngrid = [[0] * 2 for _ in range(3)]\ngrid[1][0] = 5\nprint(rows)\nprint(grid)",
   "expected": "[[5, 0], [5, 0], [5, 0]]\n[[0, 0], [5, 0], [0, 0]]"
  },
  {
   "id": "lab6q-q10",
   "groupId": "lab6q",
   "type": "output",
   "difficulty": 2,
   "code": "a = (5)\nb = (5,)\nc = 5, 6\nprint(type(a), type(b), type(c), len(c))",
   "expected": "<class 'int'> <class 'tuple'> <class 'tuple'> 2"
  },
  {
   "id": "lab6q-q11",
   "groupId": "lab6q",
   "type": "output",
   "difficulty": 2,
   "code": "first, *middle, last = (1, 2, 3, 4, 5)\nprint(first, middle, last)\nx, y = 3, 8\nx, y = y, x + y\nprint(x, y)",
   "expected": "1 [2, 3, 4] 5\n8 11"
  },
  {
   "id": "lab6q-q12",
   "groupId": "lab6q",
   "type": "mc",
   "difficulty": 2,
   "prompt": "What is printed? If there is an error, on which line and which error?",
   "code": "t = (\"Ali\", [70, 80])\nt[1].append(90)\nprint(t)\nt[0] = \"Can\"",
   "explanation": "The list inside the tuple can change (append works), but changing an item of the tuple raises a TypeError.",
   "choices": [
    "TypeError: 'tuple' object does not support item assignment",
    "('Can', [70, 80, 90])",
    "('Ali', [70, 80, 90])\nAttributeError: 'tuple' object has no attribute 'append'",
    "('Ali', [70, 80])\nTypeError: 'tuple' object does not support item assignment",
    "('Ali', [70, 80, 90])\nTypeError: 'tuple' object does not support item assignment"
   ],
   "answer": 4
  },
  {
   "id": "lab6q-q13",
   "groupId": "lab6q",
   "type": "mc",
   "difficulty": 2,
   "prompt": "Which lines run and which raise an error?",
   "code": "d1 = {(1, 2): \"a\"}\nd2 = {[1, 2]: \"b\"}\nd3 = {(1, [2]): \"c\"}",
   "explanation": "A dictionary key must be hashable. A list is not hashable; a tuple containing a list is not hashable either.",
   "choices": [
    "None of them run",
    "d1 and d3 run; only d2 raises an error",
    "Only d2 runs",
    "All three run",
    "Only d1 runs; d2 and d3 raise `TypeError: unhashable type: 'list'`"
   ],
   "answer": 4
  },
  {
   "id": "lab6q-q14",
   "groupId": "lab6q",
   "type": "output",
   "difficulty": 3,
   "code": "print([1, 2, 3] < [1, 3], (2, 0) > (1, 9, 9), [1, 2] == (1, 2), bool([0]), bool([]))",
   "expected": "True True False True False"
  },
  {
   "id": "lab6q-q15",
   "groupId": "lab6q",
   "type": "output",
   "difficulty": 2,
   "code": "names = [\"bob\", \"Zed\", \"alice\"]\nprint(sorted(names))\nprint(sorted(names, key=str.lower))\nprint(sorted(names, key=len))",
   "expected": "['Zed', 'alice', 'bob']\n['alice', 'bob', 'Zed']\n['bob', 'Zed', 'alice']"
  },
  {
   "id": "lab6q-q16",
   "groupId": "lab6q",
   "type": "output",
   "difficulty": 2,
   "code": "names = [\"Ada\", \"Ben\", \"Cem\"]\nscores = [70, 85]\nfor i, name in enumerate(names, start=1):\n    print(i, name)\nprint(list(zip(names, scores)))",
   "expected": "1 Ada\n2 Ben\n3 Cem\n[('Ada', 70), ('Ben', 85)]"
  },
  {
   "id": "lab6q-q17",
   "groupId": "lab6q",
   "type": "output",
   "difficulty": 2,
   "code": "def classify_scores(scores):\n    results = []\n    for score in scores:\n        if score >= 90:\n            label = \"excellent\"\n        elif score >= 60:\n            label = \"passed\"\n        else:\n            label = \"failed\"\n        results.append((score, label))\n    return results\n\nprint(classify_scores([60, 59, 90]))",
   "expected": "[(60, 'passed'), (59, 'failed'), (90, 'excellent')]"
  },
  {
   "id": "lab6q-q18",
   "groupId": "lab6q",
   "type": "mc",
   "difficulty": 1,
   "prompt": "Which should be used to store a student's date of birth (day, month, year)?",
   "code": "",
   "explanation": "Extra advantage: tuples usually use less memory.",
   "choices": [
    "List: tuples can only hold numbers",
    "Tuple: it is a fixed record that will not change; being immutable it cannot change by mistake, and being hashable it can be a dictionary key",
    "Tuple: tuples have more methods than lists (append, sort...)",
    "List: tuples cannot be indexed",
    "It does not matter, the two are exactly the same"
   ],
   "answer": 1
  },
  {
   "id": "lab6q-q19",
   "groupId": "lab6q",
   "type": "mc",
   "difficulty": 2,
   "prompt": "Which code takes 3 numbers from the user with `input()`, adds them to a list as **integers**, then prints the list and its average?",
   "code": "",
   "explanation": "Without `int()` the list holds strings and `sum` raises a TypeError; `range(1, 3)` only takes 2 numbers; `nums = [...]` inside the loop resets the list every time.",
   "choices": [
    "`nums = []\nfor i in range(3):\n    nums.append(int(input(\"Number: \")))\nprint(nums, sum(nums) / len(nums))`",
    "`nums = []\nfor i in range(3):\n    nums.append(input(\"Number: \"))\nprint(nums, sum(nums) / len(nums))`",
    "`for i in range(3):\n    nums = [int(input(\"Number: \"))]\nprint(nums, sum(nums) / len(nums))`",
    "`nums = []\nfor i in range(3):\n    nums.append(int(input(\"Number: \")))\nprint(nums, sum(nums) / 2)`",
    "`nums = []\nfor i in range(1, 3):\n    nums.append(int(input(\"Number: \")))\nprint(nums, sum(nums) / len(nums))`"
   ],
   "answer": 0
  },
  {
   "id": "lab6q-q20",
   "groupId": "lab6q",
   "type": "mc",
   "difficulty": 1,
   "prompt": "What does this code print?",
   "code": "def average(L):\n    return sum(L) / len(L)\nprint(average([]))",
   "explanation": "`sum([])` = 0 and `len([])` = 0 → 0 / 0.",
   "choices": [
    "0.0",
    "IndexError: list index out of range",
    "ZeroDivisionError: division by zero",
    "0",
    "None"
   ],
   "answer": 2
  },
  {
   "id": "lab6q-q21",
   "groupId": "lab6q",
   "type": "mc",
   "difficulty": 2,
   "prompt": "Which code fixes the `average` function so that it returns `None` for an empty list?",
   "code": "",
   "explanation": "`if not L:` also works. An empty list is not `None`; `print(None)` does not return; the error is ZeroDivisionError, not TypeError.",
   "choices": [
    "`def average(L):\n    return sum(L) / len(L)\n    return None`",
    "`def average(L):\n    if len(L) == 0:\n        return None\n    return sum(L) / len(L)`",
    "`def average(L):\n    if L == None:\n        return None\n    return sum(L) / len(L)`",
    "`def average(L):\n    try:\n        return sum(L) / len(L)\n    except TypeError:\n        return None`",
    "`def average(L):\n    if len(L) == 0:\n        print(None)\n    return sum(L) / len(L)`"
   ],
   "answer": 1
  },
  {
   "id": "lab78q-q1",
   "groupId": "lab78q",
   "type": "output",
   "difficulty": 2,
   "code": "d = {\"a\": 1, \"b\": 2}\nd[\"c\"] = d.get(\"a\", 0) + d.get(\"z\", 10)\nd[\"a\"] = 5\nprint(d, len(d))",
   "expected": "{'a': 5, 'b': 2, 'c': 11} 3"
  },
  {
   "id": "lab78q-q2",
   "groupId": "lab78q",
   "type": "output",
   "difficulty": 2,
   "code": "d = {\"x\": 3, \"y\": 7}\nv = d.pop(\"x\")\nprint(v, \"x\" in d, 7 in d, d.get(\"x\", \"none\"))",
   "expected": "3 False False none"
  },
  {
   "id": "lab78q-q3",
   "groupId": "lab78q",
   "type": "mc",
   "difficulty": 2,
   "prompt": "What is printed? If there is an error, on which line and which error?",
   "code": "d = {\"a\": 1, \"b\": 2, \"c\": 3}\ndel d[\"b\"]\nd.update({\"a\": 10, \"d\": 4})\nprint(d)\nprint(d[\"b\"])",
   "explanation": "A key that is not in the dictionary raises a KeyError (FileNotFoundError is only for files).",
   "choices": [
    "{'a': 10, 'c': 3, 'd': 4}\nNone",
    "{'a': 10, 'c': 3, 'd': 4}\nKeyError: 'b'",
    "{'a': 10, 'b': 2, 'c': 3, 'd': 4}\n2",
    "{'a': 1, 'c': 3, 'd': 4}\nKeyError: 'b'",
    "{'a': 10, 'c': 3, 'd': 4}\nFileNotFoundError: 'b'"
   ],
   "answer": 1
  },
  {
   "id": "lab78q-q4",
   "groupId": "lab78q",
   "type": "output",
   "difficulty": 1,
   "code": "grades = {\"Ali\": 45, \"Can\": 80, \"Eda\": 60}\npassed = []\nfor name, score in grades.items():\n    if score >= 60:\n        passed.append(name)\nprint(passed, len(grades))",
   "expected": "['Can', 'Eda'] 3"
  },
  {
   "id": "lab78q-q5",
   "groupId": "lab78q",
   "type": "output",
   "difficulty": 2,
   "code": "text = \"banana\"\ncounts = {}\nfor ch in text:\n    counts[ch] = counts.get(ch, 0) + 1\nprint(counts)",
   "expected": "{'b': 1, 'a': 3, 'n': 2}"
  },
  {
   "id": "lab78q-q6",
   "groupId": "lab78q",
   "type": "output",
   "difficulty": 2,
   "code": "students = {\n    \"Ali\": {\"age\": 20, \"grade\": \"B\"},\n    \"Can\": {\"age\": 22, \"grade\": \"A\"}\n}\nstudents[\"Ali\"][\"grade\"] = \"A\"\nstudents[\"Eda\"] = {\"age\": 19, \"grade\": \"C\"}\nfor name, info in students.items():\n    if info[\"grade\"] == \"A\":\n        print(name, info[\"age\"])\nprint(len(students))",
   "expected": "Ali 20\nCan 22\n3"
  },
  {
   "id": "lab78q-q7",
   "groupId": "lab78q",
   "type": "output",
   "difficulty": 1,
   "code": "nums = [3, 1, 3, 2, 1, 3]\ns = set(nums)\ns.add(2)\ns.add(5)\nprint(len(nums), len(s), 3 in s)",
   "expected": "6 4 True"
  },
  {
   "id": "lab78q-q8",
   "groupId": "lab78q",
   "type": "output",
   "difficulty": 2,
   "code": "a = {1, 2, 3, 4}\nb = {3, 4, 5}\nprint(a & b == {3, 4})\nprint(a - b, b - a)\nprint(len(a | b), len(a ^ b))",
   "expected": "True\n{1, 2} {5}\n5 3"
  },
  {
   "id": "lab78q-q9",
   "groupId": "lab78q",
   "type": "mc",
   "difficulty": 3,
   "prompt": "What is printed? If there is an error, where and which error?",
   "code": "s = {10, 20, 30}\ns.discard(40)\ns.remove(20)\nprint(len(s), {10} <= s, {10, 40} < s)\ns.remove(40)\nprint(s)",
   "explanation": "`discard(40)` passes silently; `remove(40)` raises a KeyError because 40 is not there, and the last print never runs.",
   "choices": [
    "2 True True\nKeyError: 40",
    "3 True False\nKeyError: 40",
    "2 True False\n{10, 30}",
    "KeyError: 40",
    "2 True False\nKeyError: 40"
   ],
   "answer": 4
  },
  {
   "id": "lab78q-q10",
   "groupId": "lab78q",
   "type": "output",
   "difficulty": 2,
   "code": "a = set()\nb = {}\na.add(3)\nprint(type(a), type(b), a)\nfs = frozenset({1, 2})\nlookup = {fs: \"ok\"}\nprint(lookup[frozenset({2, 1})])",
   "expected": "<class 'set'> <class 'dict'> {3}\nok"
  },
  {
   "id": "lab78q-q11",
   "groupId": "lab78q",
   "type": "mc",
   "difficulty": 2,
   "prompt": "What would happen if we wrote `b.add(3)` for `b` in the previous question?",
   "code": "b = {}\nb.add(3)",
   "explanation": "`{}` is an empty **dictionary**, not a set. Use `set()` for an empty set.",
   "choices": [
    "AttributeError: 'dict' object has no attribute 'add'",
    "AttributeError: 'set' object has no attribute 'add'",
    "TypeError: 'dict' object is not callable",
    "KeyError: 3",
    "{3}"
   ],
   "answer": 0
  },
  {
   "id": "lab78q-q12",
   "groupId": "lab78q",
   "type": "output",
   "difficulty": 2,
   "code": "# setup: log.txt contains \"Hi\\n\"\nwith open(\"log.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"Hi\\n\")\n\nwith open(\"log.txt\", \"w\", encoding=\"utf-8\") as f:\n    pass\n\nwith open(\"log.txt\", \"r\", encoding=\"utf-8\") as f:\n    print(repr(f.read()))",
   "expected": "''"
  },
  {
   "id": "lab78q-q13",
   "groupId": "lab78q",
   "type": "output",
   "difficulty": 1,
   "code": "# setup: log.txt contains \"Hi\\n\"\nwith open(\"log.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"Hi\\n\")\n\nwith open(\"log.txt\", \"a\", encoding=\"utf-8\") as f:\n    f.write(\"Bye\\n\")\n\nwith open(\"log.txt\", \"r\", encoding=\"utf-8\") as f:\n    print(repr(f.read()))",
   "expected": "'Hi\\nBye\\n'"
  },
  {
   "id": "lab78q-q14",
   "groupId": "lab78q",
   "type": "output",
   "difficulty": 2,
   "code": "# setup: log.txt contains \"Hi\\n\"\nwith open(\"log.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"Hi\\n\")\n\ntry:\n    with open(\"log.txt\", \"x\", encoding=\"utf-8\") as f:\n        f.write(\"New\\n\")\nexcept Exception as e:\n    print(type(e).__name__)\n\nwith open(\"log.txt\", \"r\", encoding=\"utf-8\") as f:\n    print(repr(f.read()))",
   "expected": "FileExistsError\n'Hi\\n'"
  },
  {
   "id": "lab78q-q15",
   "groupId": "lab78q",
   "type": "output",
   "difficulty": 2,
   "code": "# setup: data.txt contains \"Python\\nRocks\\n\"\nwith open(\"data.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"Python\\nRocks\\n\")\n\nwith open(\"data.txt\", \"r\", encoding=\"utf-8\") as f:\n    a = f.read(4)\n    b = f.read(4)\n    c = f.read()\nprint(repr(a), repr(b), repr(c))",
   "expected": "'Pyth' 'on\\nR' 'ocks\\n'"
  },
  {
   "id": "lab78q-q16",
   "groupId": "lab78q",
   "type": "mc",
   "difficulty": 2,
   "prompt": "Why does this code raise an error?",
   "code": "with open(\"notes.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"A\\n\")\n    print(f.read())",
   "explanation": "Fix: first write with 'w', then open and read with 'r' in a separate `with` block. Or open with 'w+' and call `f.seek(0)` after writing.",
   "choices": [
    "print cannot be used inside a `with` block",
    "notes.txt does not exist, so a FileNotFoundError occurs",
    "'w' mode does not allow reading (`io.UnsupportedOperation: not readable`)",
    "The file is not closed yet, so the content is empty and `read()` returns None",
    "`write()` returns a number, so a TypeError occurs"
   ],
   "answer": 2
  },
  {
   "id": "lab78q-q17",
   "groupId": "lab78q",
   "type": "output",
   "difficulty": 2,
   "code": "# setup: t.txt contains \"One\\nTwo\\nThree\\n\"\nwith open(\"t.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"One\\nTwo\\nThree\\n\")\n\nwith open(\"t.txt\", \"r\", encoding=\"utf-8\") as f:\n    first = f.readline()\n    rest = f.readlines()\nprint(repr(first))\nprint(rest, len(rest))",
   "expected": "'One\\n'\n['Two\\n', 'Three\\n'] 2"
  },
  {
   "id": "lab78q-q18",
   "groupId": "lab78q",
   "type": "output",
   "difficulty": 2,
   "code": "# setup: ab.txt contains \"a\\nb\\n\"\nwith open(\"ab.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"a\\nb\\n\")\n\nwith open(\"ab.txt\", \"r\", encoding=\"utf-8\") as f:\n    for line in f:\n        print(line)",
   "expected": "a\n\nb"
  },
  {
   "id": "lab78q-q19",
   "groupId": "lab78q",
   "type": "mc",
   "difficulty": 1,
   "prompt": "How can the extra blank lines in the previous question be prevented?",
   "code": "",
   "explanation": "The line already ends with `\\n`; print adds its own `\\n` too. `end=\"\"` removes the second one. (`line.rstrip(\"\\n\")` also works.)",
   "choices": [
    "`print(line, sep=\"\")`",
    "`print(line, end=\"\")`",
    "`print(line + \"\\n\")`",
    "`print(line.upper())`",
    "`print(repr(line))`"
   ],
   "answer": 1
  },
  {
   "id": "lab78q-q20",
   "groupId": "lab78q",
   "type": "output",
   "difficulty": 2,
   "code": "with open(\"out.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"1\")\n    f.write(str(2) + \"\\n\")\n    f.writelines([\"x\", \"y\\n\", \"z\"])\n\nwith open(\"out.txt\", \"r\", encoding=\"utf-8\") as f:\n    print(f.read())",
   "expected": "12\nxy\nz"
  },
  {
   "id": "lab78q-q21",
   "groupId": "lab78q",
   "type": "output",
   "difficulty": 3,
   "code": "with open(\"s.bin\", \"wb\") as f:\n    f.write(b\"HELLO\")\n\nwith open(\"s.bin\", \"rb\") as f:\n    print(f.read(2))\n    print(f.tell())\n    f.seek(-2, 2)\n    print(f.read())\n    f.seek(1, 0)\n    print(f.read(3))",
   "expected": "b'HE'\n2\nb'LO'\nb'ELL'"
  },
  {
   "id": "lab78q-q22",
   "groupId": "lab78q",
   "type": "output",
   "difficulty": 2,
   "code": "raw = \"Hi\".encode(\"utf-8\")\nprint(raw, len(raw), raw.decode(\"utf-8\"))\nwith open(\"n.bin\", \"wb\") as f:\n    f.write(b\"\\x01\\x02\\xff\")\nwith open(\"n.bin\", \"rb\") as f:\n    data = f.read()\nprint(len(data))",
   "expected": "b'Hi' 2 Hi\n3"
  },
  {
   "id": "lab78q-q23",
   "groupId": "lab78q",
   "type": "mc",
   "difficulty": 2,
   "prompt": "What is the content of the file `s.csv` after this code runs?",
   "code": "import csv\nrows = [[\"Name\", \"Score\"], [\"Ali\", 50], [\"Can\", 80]]\nwith open(\"s.csv\", \"w\", encoding=\"utf-8\", newline=\"\") as f:\n    csv.writer(f).writerows(rows)",
   "explanation": "csv.writer writes each list on one line, separating the items with commas.",
   "choices": [
    "`Name Score\nAli 50\nCan 80`",
    "`['Name', 'Score']\n['Ali', 50]\n['Can', 80]`",
    "`Name,Score,Ali,50,Can,80`",
    "`\"Name\",\"Score\"\n\"Ali\",\"50\"\n\"Can\",\"80\"`",
    "`Name,Score\nAli,50\nCan,80`"
   ],
   "answer": 4
  },
  {
   "id": "lab78q-q24",
   "groupId": "lab78q",
   "type": "output",
   "difficulty": 2,
   "code": "import csv\nrows = [[\"Name\", \"Score\"], [\"Ali\", 50], [\"Can\", 80]]\nwith open(\"s.csv\", \"w\", encoding=\"utf-8\", newline=\"\") as f:\n    csv.writer(f).writerows(rows)\n\ntotal = 0\nwith open(\"s.csv\", \"r\", encoding=\"utf-8\", newline=\"\") as f:\n    for row in csv.DictReader(f):\n        total += int(row[\"Score\"])\n        print(row[\"Name\"], type(row[\"Score\"]))\nprint(total)",
   "expected": "Ali <class 'str'>\nCan <class 'str'>\n130"
  },
  {
   "id": "lab78q-q25",
   "groupId": "lab78q",
   "type": "mc",
   "difficulty": 1,
   "prompt": "The file `missing.txt` does not exist. Which error does this line raise?",
   "code": "open(\"missing.txt\", \"r\")",
   "explanation": "",
   "choices": [
    "TypeError",
    "AttributeError",
    "KeyError",
    "FileExistsError",
    "FileNotFoundError"
   ],
   "answer": 4
  },
  {
   "id": "lab78q-q26",
   "groupId": "lab78q",
   "type": "mc",
   "difficulty": 1,
   "prompt": "Which error does this line raise?",
   "code": "{\"a\": 1}[\"b\"]",
   "explanation": "A key that is not in the dictionary → `KeyError: 'b'`.",
   "choices": [
    "TypeError",
    "FileNotFoundError",
    "FileExistsError",
    "KeyError",
    "AttributeError"
   ],
   "answer": 3
  },
  {
   "id": "lab78q-q27",
   "groupId": "lab78q",
   "type": "mc",
   "difficulty": 2,
   "prompt": "`f` is open in text mode with 'w'. Which error does this line raise?",
   "code": "f.write(42)",
   "explanation": "`TypeError: write() argument must be str, not int`. It should be `f.write(str(42))`.",
   "choices": [
    "FileExistsError",
    "FileNotFoundError",
    "TypeError",
    "AttributeError",
    "KeyError"
   ],
   "answer": 2
  },
  {
   "id": "lab78q-q28",
   "groupId": "lab78q",
   "type": "mc",
   "difficulty": 1,
   "prompt": "`s.csv` already exists. Which error does this line raise?",
   "code": "open(\"s.csv\", \"x\")",
   "explanation": "'x' mode raises `FileExistsError` if the file exists.",
   "choices": [
    "KeyError",
    "TypeError",
    "AttributeError",
    "FileNotFoundError",
    "FileExistsError"
   ],
   "answer": 4
  },
  {
   "id": "lab78q-q29",
   "groupId": "lab78q",
   "type": "mc",
   "difficulty": 2,
   "prompt": "Which error does this line raise?",
   "code": "{1, 2}[0]",
   "explanation": "`TypeError: 'set' object is not subscriptable`. Sets have no indexes.",
   "choices": [
    "FileNotFoundError",
    "TypeError",
    "AttributeError",
    "KeyError",
    "IndexError"
   ],
   "answer": 1
  },
  {
   "id": "lab78q-q30",
   "groupId": "lab78q",
   "type": "mc",
   "difficulty": 2,
   "prompt": "Which error does this line raise?",
   "code": "frozenset({1}).add(2)",
   "explanation": "`AttributeError: 'frozenset' object has no attribute 'add'`. A frozenset cannot be changed.",
   "choices": [
    "TypeError",
    "FileExistsError",
    "FileNotFoundError",
    "AttributeError",
    "KeyError"
   ],
   "answer": 3
  },
  {
   "id": "tek1-q1",
   "groupId": "tek1",
   "type": "tf",
   "difficulty": 2,
   "prompt": "Random Search (pick a random item; if it is the one we want, return True; otherwise go back to step 1) solves the Search problem.",
   "code": "",
   "explanation": "It does not. If the item is **not** in the basket the algorithm never stops and never returns False; the specification asks for 'False if it is not there'. Also, even if the item is there, it is not known when it will be found.",
   "answer": false
  },
  {
   "id": "tek1-q2",
   "groupId": "tek1",
   "type": "mc",
   "difficulty": 2,
   "prompt": "Binary Search is looking for **13** in the list `[2, 4, 6, 8, 10, 12, 14]`. Which items are examined, in order?",
   "code": "",
   "explanation": "Look at 8: 13 > 8 → right half [10, 12, 14]. Look at 12: 13 > 12 → right half [14]. Look at 14: 13 ≠ 14, nothing left to search.",
   "choices": [
    "8 → 12 → 14",
    "2 → 4 → 6 → … → 14 (all of them)",
    "8 → 12",
    "6 → 12 → 14",
    "8 → 10 → 12"
   ],
   "answer": 0
  },
  {
   "id": "tek1-q3",
   "groupId": "tek1",
   "type": "mc",
   "difficulty": 2,
   "prompt": "In the same search (13, `[2, 4, 6, 8, 10, 12, 14]`), how many inspections are made and what is the result?",
   "code": "",
   "explanation": "",
   "choices": [
    "2 inspections, False",
    "3 inspections, True",
    "3 inspections, False",
    "4 inspections, False",
    "7 inspections, False"
   ],
   "answer": 2
  },
  {
   "id": "tek1-q4",
   "groupId": "tek1",
   "type": "mc",
   "difficulty": 1,
   "prompt": "In a sorted list of 100 items, how many items does **Linear Search** look at in the worst case?",
   "code": "",
   "explanation": "In the worst case (the item is at the end or not there at all) it looks at all of them.",
   "choices": [
    "100",
    "99",
    "7",
    "50",
    "10"
   ],
   "answer": 0
  },
  {
   "id": "tek1-q5",
   "groupId": "tek1",
   "type": "mc",
   "difficulty": 2,
   "prompt": "In a sorted list of 100 items, at most how many items does **Binary Search** look at? (Formula: `floor(log2 n) + 1`)",
   "code": "",
   "explanation": "floor(log2 100) + 1 = 6 + 1 = 7.",
   "choices": [
    "6",
    "50",
    "7",
    "100",
    "10"
   ],
   "answer": 2
  },
  {
   "id": "tek1-q6",
   "groupId": "tek1",
   "type": "tf",
   "difficulty": 1,
   "prompt": "Binary Search works correctly on the list `[7, 3, 9, 1, 5]`.",
   "code": "",
   "explanation": "Binary Search assumes a **sorted** list. If the list is not sorted, the 'right half / left half' decision is wrong.",
   "answer": false
  },
  {
   "id": "tek1-q7",
   "groupId": "tek1",
   "type": "mc",
   "difficulty": 3,
   "prompt": "`[5, 2, 8, 1]` is sorted with Selection Sort. What does the list look like after each pass?",
   "code": "",
   "explanation": "Pass 1: the smallest, 1, moves to the front (swapped with 5). Pass 2: the smallest of the rest, 2, is already in place. Pass 3: the smallest of the rest, 5, is swapped with 8.",
   "choices": [
    "[1, 2, 8, 5] → [1, 2, 5, 8]",
    "[1, 2, 8, 5] → [1, 2, 8, 5] → [1, 2, 5, 8]",
    "[1, 2, 5, 8] → [1, 2, 5, 8] → [1, 2, 5, 8]",
    "[1, 5, 2, 8] → [1, 2, 5, 8] → [1, 2, 5, 8]",
    "[2, 5, 8, 1] → [2, 5, 1, 8] → [1, 2, 5, 8]"
   ],
   "answer": 1
  },
  {
   "id": "tek1-q8",
   "groupId": "tek1",
   "type": "mc",
   "difficulty": 2,
   "prompt": "In the same sort (`[5, 2, 8, 1]`), how many passes and how many comparisons in total are made? (Formula: `n(n-1)/2`)",
   "code": "",
   "explanation": "n - 1 = 3 passes; 4 · 3 / 2 = 6 comparisons (3 + 2 + 1).",
   "choices": [
    "4 passes, 16 comparisons",
    "2 passes, 6 comparisons",
    "4 passes, 6 comparisons",
    "3 passes, 3 comparisons",
    "3 passes, 6 comparisons"
   ],
   "answer": 4
  },
  {
   "id": "tek1-q9",
   "groupId": "tek1",
   "type": "mc",
   "difficulty": 1,
   "prompt": "What is the difference between a specification and an algorithm?",
   "code": "",
   "explanation": "",
   "choices": [
    "A specification is only written for sorting problems",
    "The specification is the program's code; the algorithm is the test cases",
    "The specification solves the problem; the algorithm defines the problem",
    "The specification **defines** the problem (what the input is, what the output is); the algorithm **solves** the problem step by step",
    "They are the same thing"
   ],
   "answer": 3
  },
  {
   "id": "tek1-q10",
   "groupId": "tek1",
   "type": "mc",
   "difficulty": 2,
   "prompt": "What is the correct order of the program development methodology steps?",
   "code": "",
   "explanation": "Going back to a previous step is normal.",
   "choices": [
    "Translate to code → define the problem → decide on the algorithm",
    "Define the problem → translate to code → no algorithm needed",
    "Define the problem (spec + test cases) → decide on the algorithm (write it step by step, test it with pen and paper) → translate it to code (split into functions)",
    "Write test cases → translate to code → write the algorithm afterwards",
    "Decide on the algorithm → translate to code → define the problem"
   ],
   "answer": 2
  },
  {
   "id": "tek2-q1",
   "groupId": "tek2",
   "type": "output",
   "difficulty": 2,
   "code": "print(7 / 2, 7 // 2, -7 // 2, 7 % 3, -7 % 3)",
   "expected": "3.5 3 -4 1 2"
  },
  {
   "id": "tek2-q2",
   "groupId": "tek2",
   "type": "output",
   "difficulty": 3,
   "code": "print(2 ** 3 ** 2, -2 ** 2, (-2) ** 2, 10 - 4 - 3, 2 + 3 * 4 ** 2)",
   "expected": "512 -4 4 3 50"
  },
  {
   "id": "tek2-q3",
   "groupId": "tek2",
   "type": "mc",
   "difficulty": 2,
   "prompt": "What is printed? If there is an error, which line and which error?",
   "code": "print(int(7.9), int(\"12\") + 1, float(3), str(4) + \"5\", type(3.0))\nprint(int(\"3.5\"))",
   "explanation": "`int(7.9)` **truncates** → 7. `str(4) + \"5\"` is concatenation → '45'. The string `\"3.5\"` cannot be converted to int → ValueError.",
   "choices": [
    "7 13 3.0 45 <class 'float'>\nValueError: invalid literal for int() with base 10: '3.5'",
    "7 13 3.0 45 <class 'float'>\n3",
    "7 13 3 45 <class 'float'>\n3",
    "8 13 3.0 45 <class 'float'>\nValueError: invalid literal for int() with base 10: '3.5'",
    "7 13 3.0 9 <class 'float'>\nValueError: invalid literal for int() with base 10: '3.5'"
   ],
   "answer": 0
  },
  {
   "id": "tek2-q4",
   "groupId": "tek2",
   "type": "output",
   "difficulty": 3,
   "code": "print(3 or 0, 0 or \"\", 0 and 5, 4 and 9, not 0, bool(\"False\"), bool(\" \"))",
   "expected": "3  0 9 True True True"
  },
  {
   "id": "tek2-q5",
   "groupId": "tek2",
   "type": "output",
   "difficulty": 2,
   "code": "print(\"a\", \"b\", sep=\"-\", end=\"!\")\nprint(\"c\")\nprint(\"x\", \"y\", sep=\"\")",
   "expected": "a-b!c\nxy"
  },
  {
   "id": "tek2-q6",
   "groupId": "tek2",
   "type": "output",
   "difficulty": 1,
   "code": "x = 5\ny = x\nx = x + 1\nx += 2\nprint(x, y)",
   "expected": "8 5"
  },
  {
   "id": "tek2-q7",
   "groupId": "tek2",
   "type": "output",
   "difficulty": 2,
   "code": "import sys\n# As if the program was run with the command \"python prog.py 10 20\":\nsys.argv = [\"prog.py\", \"10\", \"20\"]\n\nprint(len(sys.argv), sys.argv[1] + sys.argv[2], sys.argv[0])",
   "expected": "3 1020 prog.py"
  },
  {
   "id": "tek2-q8",
   "groupId": "tek2",
   "type": "mc",
   "difficulty": 2,
   "prompt": "What is printed? If there is an error, which line and which error?",
   "code": "print(\"ab\" * 3, len(\"hi there\"), \"Mug\" + \"la\")\nprint(\"x\" + 1)",
   "explanation": "`len(\"hi there\")` is 8 including the space. A string and an int cannot be joined with `+`.",
   "choices": [
    "ab3 8 Mugla\nTypeError: can only concatenate str (not \"int\") to str",
    "ababab 8 Mugla\nx1",
    "ababab 7 Mugla\nTypeError: can only concatenate str (not \"int\") to str",
    "ababab 8 Mug la\nTypeError: can only concatenate str (not \"int\") to str",
    "ababab 8 Mugla\nTypeError: can only concatenate str (not \"int\") to str"
   ],
   "answer": 4
  },
  {
   "id": "tek3-q1",
   "groupId": "tek3",
   "type": "output",
   "difficulty": 1,
   "code": "x = 15\nif x > 10:\n    print(\"A\")\nelif x > 5:\n    print(\"B\")\nelse:\n    print(\"C\")\nif x % 3 == 0:\n    print(\"D\")",
   "expected": "A\nD"
  },
  {
   "id": "tek3-q2",
   "groupId": "tek3",
   "type": "output",
   "difficulty": 2,
   "code": "for i in range(2, 11, 3):\n    print(i, end=\" \")\nprint()\nprint(i)",
   "expected": "2 5 8 \n8"
  },
  {
   "id": "tek3-q3",
   "groupId": "tek3",
   "type": "output",
   "difficulty": 2,
   "code": "n = 1\ncount = 0\nwhile n < 50:\n    n *= 3\n    count += 1\nprint(n, count)",
   "expected": "81 4"
  },
  {
   "id": "tek3-q4",
   "groupId": "tek3",
   "type": "output",
   "difficulty": 2,
   "code": "for i in range(5):\n    if i == 1:\n        continue\n    if i == 3:\n        break\n    print(i)\nelse:\n    print(\"done\")\nprint(\"end\")",
   "expected": "0\n2\nend"
  },
  {
   "id": "tek3-q5",
   "groupId": "tek3",
   "type": "output",
   "difficulty": 2,
   "code": "for i in range(3):\n    pass\nelse:\n    print(\"else ran\", i)",
   "expected": "else ran 2"
  },
  {
   "id": "tek3-q6",
   "groupId": "tek3",
   "type": "output",
   "difficulty": 3,
   "code": "for i in range(3):\n    for j in range(3):\n        if j == i:\n            break\n        print(i, j)",
   "expected": "1 0\n2 0\n2 1"
  },
  {
   "id": "tek3-q7",
   "groupId": "tek3",
   "type": "output",
   "difficulty": 2,
   "code": "n = 10\nwhile n > 0:\n    n -= 4\n    if n == 2:\n        break\nelse:\n    print(\"no break\")\nprint(n)",
   "expected": "2"
  },
  {
   "id": "tek3-q8",
   "groupId": "tek3",
   "type": "output",
   "difficulty": 1,
   "code": "for i in range(3):\n    print(i, end=\",\")\nprint()\nprint(\"x\")",
   "expected": "0,1,2,\nx"
  },
  {
   "id": "tek4-q1",
   "groupId": "tek4",
   "type": "output",
   "difficulty": 1,
   "code": "def f(x):\n    print(x * 2)\ny = f(3)\nprint(y)",
   "expected": "6\nNone"
  },
  {
   "id": "tek4-q2",
   "groupId": "tek4",
   "type": "output",
   "difficulty": 2,
   "code": "def g(a, b=10, c=5):\n    return a + b * c\nprint(g(1), g(1, 2), g(1, c=2), g(c=1, a=2))",
   "expected": "51 11 21 12"
  },
  {
   "id": "tek4-q3",
   "groupId": "tek4",
   "type": "output",
   "difficulty": 2,
   "code": "def h(*args):\n    return len(args), sum(args)\nprint(h(1, 2, 3))\nt = (4, 5)\nprint(h(*t), h())",
   "expected": "(3, 6)\n(2, 9) (0, 0)"
  },
  {
   "id": "tek4-q4",
   "groupId": "tek4",
   "type": "output",
   "difficulty": 2,
   "code": "x = 5\ndef f():\n    x = 10\n    return x\nprint(f(), x)\ndef g():\n    global x\n    x = 20\ng()\nprint(x)",
   "expected": "10 5\n20"
  },
  {
   "id": "tek4-q5",
   "groupId": "tek4",
   "type": "mc",
   "difficulty": 3,
   "prompt": "What is printed? If there is an error, which error and why?",
   "code": "count = 0\ndef inc():\n    count += 1\n    return count\nprint(\"start\")\ninc()",
   "explanation": "Because `count += 1` is an **assignment**, `count` is treated as local in the whole function and is read before it has a value. \"start\" is printed first, because the error only happens when `inc()` is called. Fix: `global count` at the start of the function.",
   "choices": [
    "start",
    "start\n1",
    "start\nUnboundLocalError: cannot access local variable 'count' where it is not associated with a value",
    "start\nNameError: name 'count' is not defined",
    "UnboundLocalError: cannot access local variable 'count' where it is not associated with a value"
   ],
   "answer": 2
  },
  {
   "id": "tek4-q6",
   "groupId": "tek4",
   "type": "output",
   "difficulty": 3,
   "code": "def make_counter():\n    c = 0\n    def step():\n        nonlocal c\n        c += 1\n        return c\n    return step\ns = make_counter()\ns()\ns()\nprint(s(), make_counter()())",
   "expected": "3 1"
  },
  {
   "id": "tek4-q7",
   "groupId": "tek4",
   "type": "output",
   "difficulty": 2,
   "code": "def make_multiplier(n):\n    return lambda x: x * n\ntimes3 = make_multiplier(3)\nprint(times3(4), make_multiplier(2)(make_multiplier(5)(1)))",
   "expected": "12 10"
  },
  {
   "id": "tek4-q8",
   "groupId": "tek4",
   "type": "output",
   "difficulty": 2,
   "code": "def square(x):\n    return x * x\nf = square\nprint(f(5))\nprint(square(f(2)))\nprint(type(f))",
   "expected": "25\n16\n<class 'function'>"
  },
  {
   "id": "tek4-q9",
   "groupId": "tek4",
   "type": "output",
   "difficulty": 2,
   "code": "add = lambda a, b=1: a + b\nprint(add(3), (lambda x: x * x)(4), sorted([\"ccc\", \"a\", \"bb\"], key=lambda w: len(w)))",
   "expected": "4 16 ['a', 'bb', 'ccc']"
  },
  {
   "id": "tek4-q10",
   "groupId": "tek4",
   "type": "output",
   "difficulty": 1,
   "code": "def fact(n):\n    if n <= 1:\n        return 1\n    return n * fact(n - 1)\nprint(fact(4))\n\ndef countdown(n):\n    if n == 0:\n        print(\"Go\")\n        return\n    print(n)\n    countdown(n - 1)\ncountdown(3)",
   "expected": "24\n3\n2\n1\nGo"
  },
  {
   "id": "tek4-q11",
   "groupId": "tek4",
   "type": "output",
   "difficulty": 3,
   "code": "x = \"global\"\ndef show():\n    return x\ndef test():\n    x = \"local\"\n    return show()\nprint(test())",
   "expected": "global"
  },
  {
   "id": "tek5-q1",
   "groupId": "tek5",
   "type": "output",
   "difficulty": 3,
   "code": "def add_item(L):\n    L.append(4)\n    L = [0]\n    L.append(5)\nnums = [1, 2, 3]\nadd_item(nums)\nprint(nums)",
   "expected": "[1, 2, 3, 4]"
  },
  {
   "id": "tek5-q2",
   "groupId": "tek5",
   "type": "output",
   "difficulty": 3,
   "code": "a = [1, [2, 3]]\nb = a.copy()\nb[0] = 9\nb[1].append(4)\nprint(a, b)",
   "expected": "[1, [2, 3, 4]] [9, [2, 3, 4]]"
  },
  {
   "id": "tek5-q3",
   "groupId": "tek5",
   "type": "output",
   "difficulty": 3,
   "code": "t = [1, 2]\nu = t\nt += [3]\nt = t + [4]\nprint(t, u)",
   "expected": "[1, 2, 3, 4] [1, 2, 3]"
  },
  {
   "id": "tek5-q4",
   "groupId": "tek5",
   "type": "output",
   "difficulty": 2,
   "code": "L = [\"a\", 1, \"b\"]\nprint(L, L[0], len(L))\nprint(L[0] * 2, [L[0]] * 2)",
   "expected": "['a', 1, 'b'] a 3\naa ['a', 'a']"
  },
  {
   "id": "tek5-q5",
   "groupId": "tek5",
   "type": "output",
   "difficulty": 2,
   "code": "L = [10, 20, 30, 40]\nprint(L[1], L[1:2], L[-1:], L[:-1])",
   "expected": "20 [20] [40] [10, 20, 30]"
  },
  {
   "id": "tek5-q6",
   "groupId": "tek5",
   "type": "output",
   "difficulty": 3,
   "code": "print([\"even\" if n % 2 == 0 else n for n in range(5) if n != 3])",
   "expected": "['even', 1, 'even', 'even']"
  },
  {
   "id": "tek5-q7",
   "groupId": "tek5",
   "type": "output",
   "difficulty": 2,
   "code": "L = [1, 2, 3]\nfor x in L:\n    x *= 2\nprint(L)\nfor i in range(len(L)):\n    L[i] *= 2\nprint(L)",
   "expected": "[1, 2, 3]\n[2, 4, 6]"
  },
  {
   "id": "tek5-q8",
   "groupId": "tek5",
   "type": "output",
   "difficulty": 2,
   "code": "s = \"a,b,,c\"\nparts = s.split(\",\")\nprint(parts, len(parts), \"-\".join(parts))",
   "expected": "['a', 'b', '', 'c'] 4 a-b--c"
  },
  {
   "id": "tek5-q9",
   "groupId": "tek5",
   "type": "output",
   "difficulty": 1,
   "code": "q, r = divmod(17, 5)\nprint(q, r, list(zip(\"ab\", [1, 2, 3])))",
   "expected": "3 2 [('a', 1), ('b', 2)]"
  },
  {
   "id": "tek5-q10",
   "groupId": "tek5",
   "type": "output",
   "difficulty": 2,
   "code": "words = [\"pear\", \"fig\", \"apple\", \"kiwi\"]\nprint(sorted(words, key=len)[-1], sorted(words)[0])",
   "expected": "apple apple"
  },
  {
   "id": "tek6-q1",
   "groupId": "tek6",
   "type": "mc",
   "difficulty": 2,
   "prompt": "Which of the following are **statements**?\n(a) `x = 5`  (b) `3 + 4`  (c) `if x > 2:`  (d) `len(\"abc\")`  (e) `del L[0]`  (f) `x > 2 and y < 3`",
   "code": "",
   "explanation": "A statement **does** something and produces no value: (a), (c), (e). An expression produces a **value**: (b) → 7, (d) → 3, (f) → True/False.",
   "choices": [
    "(b), (d), (f)",
    "All of them",
    "(a), (c), (d), (e)",
    "(a), (b), (c)",
    "(a), (c), (e)"
   ],
   "answer": 4
  },
  {
   "id": "tek6-q2",
   "groupId": "tek6",
   "type": "output",
   "difficulty": 3,
   "code": "import copy\na = [[1, 2], [3]]\nb = a\nc = a.copy()\nd = copy.deepcopy(a)\na[0].append(9)\na.append([4])\nprint(b)\nprint(c)\nprint(d)",
   "expected": "[[1, 2, 9], [3], [4]]\n[[1, 2, 9], [3]]\n[[1, 2], [3]]"
  },
  {
   "id": "tek6-q3",
   "groupId": "tek6",
   "type": "mc",
   "difficulty": 2,
   "prompt": "Which choice fills in the blanks correctly?\n\"Python is a ___ language, it is ___ typed and uses ___ scoping. C++ is a ___ language and is ___ typed. In a statically typed language type errors are caught at ___ time, in Python at ___ time.\"",
   "code": "",
   "explanation": "Python: interpreted, dynamically typed, static (lexical) scoping. C++: compiled, statically typed. In a statically typed language type errors are caught at compile time, in Python at run time.",
   "choices": [
    "interpreted, dynamic, dynamic · compiled, static · run, compile",
    "compiled, static, dynamic · interpreted, dynamic · run, compile",
    "compiled, dynamic, static · compiled, static · compile, compile",
    "interpreted, dynamic, static · compiled, static · compile, run",
    "interpreted, static, dynamic · compiled, dynamic · compile, run"
   ],
   "answer": 3
  },
  {
   "id": "tek6-q4",
   "groupId": "tek6",
   "type": "output",
   "difficulty": 2,
   "code": "x = 5\nx = \"5\" * 2\nx = len(x) + 0.5\nprint(x, type(x))",
   "expected": "2.5 <class 'float'>"
  },
  {
   "id": "tek6-q5",
   "groupId": "tek6",
   "type": "mc",
   "difficulty": 3,
   "prompt": "What is printed? If there is an error, which line, which error and why?",
   "code": "def len_plus(list):\n    return len(list) + 1\nprint(len_plus([1, 2]))\nlist = [3, 4]\nprint(list(range(2)))",
   "explanation": "The `list` parameter of the function shadows the built-in only inside the function; no problem. But writing `list = [3, 4]` at global level shadows the built-in `list()` function; now `list` is a list, so it cannot be called.",
   "choices": [
    "3\n[0, 1]",
    "2\n[0, 1]",
    "TypeError: 'list' object is not callable",
    "3\nNameError: name 'list' is not defined",
    "3\nTypeError: 'list' object is not callable"
   ],
   "answer": 4
  },
  {
   "id": "tek6-q6",
   "groupId": "tek6",
   "type": "mc",
   "difficulty": 1,
   "prompt": "Which are the **formal parameters** in the definition `def area(w, h=2):`?",
   "code": "def area(w, h=2):\n    return w * h\nprint(area(5, h=3), area(5))",
   "explanation": "",
   "choices": [
    "Only `h`",
    "`w` and `h`",
    "`w * h`",
    "Only `w`",
    "`5` and `3`"
   ],
   "answer": 1
  },
  {
   "id": "tek6-q7",
   "groupId": "tek6",
   "type": "mc",
   "difficulty": 1,
   "prompt": "Which are the **actual arguments** in the call `area(5, h=3)`?",
   "code": "def area(w, h=2):\n    return w * h\nprint(area(5, h=3), area(5))",
   "explanation": "",
   "choices": [
    "`15`",
    "`5` and `2`",
    "Only `5`",
    "`w` and `h`",
    "`5` and `3`"
   ],
   "answer": 4
  },
  {
   "id": "tek6-q8",
   "groupId": "tek6",
   "type": "mc",
   "difficulty": 1,
   "prompt": "In the call `area(5, h=3)`, which one is a **keyword argument**?",
   "code": "def area(w, h=2):\n    return w * h\nprint(area(5, h=3), area(5))",
   "explanation": "",
   "choices": [
    "`h=2`",
    "There is no keyword argument",
    "`5`",
    "`h=3`",
    "`w`"
   ],
   "answer": 3
  },
  {
   "id": "tek6-q9",
   "groupId": "tek6",
   "type": "mc",
   "difficulty": 1,
   "prompt": "Which parameter has a **default** value?",
   "code": "def area(w, h=2):\n    return w * h\nprint(area(5, h=3), area(5))",
   "explanation": "",
   "choices": [
    "`h` (3)",
    "Neither of them",
    "Both of them",
    "`h` (2)",
    "`w` (5)"
   ],
   "answer": 3
  },
  {
   "id": "tek6-q10",
   "groupId": "tek6",
   "type": "output",
   "difficulty": 1,
   "code": "def area(w, h=2):\n    return w * h\nprint(area(5, h=3), area(5))",
   "expected": "15 10"
  },
  {
   "id": "tek6-q11",
   "groupId": "tek6",
   "type": "output",
   "difficulty": 3,
   "code": "for v in [0, \"0\", [], [0], None, \" \"]:\n    if v:\n        print(repr(v), end=\" \")\nprint(\"|\")",
   "expected": "'0' [0] ' ' |"
  },
  {
   "id": "tek6-q12",
   "groupId": "tek6",
   "type": "output",
   "difficulty": 3,
   "code": "def process(nums):\n    result = []\n    for n in nums:\n        if n < 0:\n            continue\n        if n > 10:\n            break\n        result.append(n * 2 if n % 2 else n)\n    return result\nprint(process([3, -1, 4, 12, 5]))",
   "expected": "[6, 4]"
  },
  {
   "id": "tek6-q13",
   "groupId": "tek6",
   "type": "output",
   "difficulty": 2,
   "code": "def stats(L):\n    return min(L), max(L), sum(L) / len(L)\nlo, hi, avg = stats([4, 8, 6])\nprint(lo, hi, avg)\nprint(stats([1]))",
   "expected": "4 8 6.0\n(1, 1, 1.0)"
  },
  {
   "id": "tek6-q14",
   "groupId": "tek6",
   "type": "output",
   "difficulty": 2,
   "code": "def a(x):\n    return x + 1\ndef b(x):\n    print(a(x))\nprint(b(a(1)))",
   "expected": "3\nNone"
  },
  {
   "id": "tek6-q15",
   "groupId": "tek6",
   "type": "output",
   "difficulty": 2,
   "code": "s = \"\"\ni = 0\nwhile i < 5:\n    i += 2\n    s += str(i)\nprint(s, i)",
   "expected": "246 6"
  },
  {
   "id": "tek6-q16",
   "groupId": "tek6",
   "type": "mc",
   "difficulty": 2,
   "prompt": "What is printed? If there is an error, which line and which error?",
   "code": "L = [2, 4, 2, 6]\nprint(L.index(2), L.count(2), 4 in L)\nprint(L.index(5))",
   "explanation": "`index` gives the position of the first match; if it finds nothing it raises an **error** (`count` would return 0). The message depends on the Python version: 3.12 and earlier `ValueError: 5 is not in list`, 3.13 and later `ValueError: list.index(x): x not in list`.",
   "choices": [
    "2 2 True\nValueError (last line)",
    "0 1 True\nValueError (last line)",
    "0 2 True\nValueError (last line)",
    "0 2 True\nIndexError (last line)",
    "0 2 True\n-1"
   ],
   "answer": 2
  }
 ]
};
