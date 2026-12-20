# Practice Quizzes — questions from SE1003_quizler.txt (lab quizzes).
# Code outputs and error choices are verified by running the code at build time.
from qtypes import TF, MC, MCE, OUT

ERR_CHOICES = ["FileNotFoundError", "KeyError", "TypeError", "FileExistsError", "AttributeError"]

QUIZZES = [
("kapsam", "Static & Dynamic Scoping", [
OUT(2, '''
a = 10
def f():
    return a * 2
a = 7
print(f())
'''),
TF(2, "This code raises an error when it is run.", False,
   "It does not raise an error; the output is `start`. `g()` is never called, so the line `5 + \"x\"` inside it never runs. "
   "Python is dynamically typed: a type error only appears when that line runs.",
   code='''
def g():
    return 5 + "x"
print("start")
'''),
OUT(3, '''
n = 1
def outer():
    n = 2
    def inner():
        return n
    return inner
n = 3
print(outer()())
'''),
]),

("lab6q", "Lab 6 Quiz · Lists & Tuples", [
OUT(1, '''
items = [5, 10, 15, 20, 25]
items.insert(2, 99)
x = items.pop()
items.remove(10)
print(items, x)
'''),
OUT(2, '''
letters = ["p", "y", "t", "h", "o", "n"]
print(letters[-2], letters[1:-1])
print(letters[4:100])
print(letters[::-2])
'''),
OUT(2, '''
nums = [10, 20, 30, 40, 50, 60, 70]
print(nums[1:6:2])
print(nums[-3:])
print(nums[5:2:-1])
'''),
OUT(2, '''
values = [4, 1, 3]
a = values.sort()
b = sorted([9, 7, 8], reverse=True)
print(values, a, b)
'''),
MCE(2, "What is printed? Which line raises an error, and which error?", '''
L = [3, 5, 7]
x = L.pop(1)
L.remove(3)
print(x, L)
L.remove(3)
''', ["5 [7]\nValueError: list.remove(x): x not in list", "5 [7]", "7 [5]\nValueError: list.remove(x): x not in list",
      "5 [5, 7]\nIndexError: list index out of range", "3 [7]\nKeyError: 3"],
    "`pop(1)` removes the 5 at index 1; `remove(3)` → [7]. The second `remove(3)` raises a ValueError because there is no 3 left."),
OUT(1, '''
words = ["cat", "dog"]
print("cat" in words, "do" in words, "bird" not in words, "a" in "cat")
'''),
OUT(1, '''
print([n * 10 for n in range(6) if n % 3 != 0])
'''),
OUT(2, '''
a = [1, 2, 3]
b = a
c = a.copy()
b.append(4)
c[0] = 99
print(a, b, c)
'''),
OUT(3, '''
rows = [[0] * 2] * 3
rows[1][0] = 5
grid = [[0] * 2 for _ in range(3)]
grid[1][0] = 5
print(rows)
print(grid)
'''),
OUT(2, '''
a = (5)
b = (5,)
c = 5, 6
print(type(a), type(b), type(c), len(c))
'''),
OUT(2, '''
first, *middle, last = (1, 2, 3, 4, 5)
print(first, middle, last)
x, y = 3, 8
x, y = y, x + y
print(x, y)
'''),
MCE(2, "What is printed? If there is an error, on which line and which error?", '''
t = ("Ali", [70, 80])
t[1].append(90)
print(t)
t[0] = "Can"
''', ["('Ali', [70, 80, 90])\nTypeError: 'tuple' object does not support item assignment",
      "('Ali', [70, 80])\nTypeError: 'tuple' object does not support item assignment",
      "('Can', [70, 80, 90])", "TypeError: 'tuple' object does not support item assignment",
      "('Ali', [70, 80, 90])\nAttributeError: 'tuple' object has no attribute 'append'"],
    "The list inside the tuple can change (append works), but changing an item of the tuple raises a TypeError."),
MC(2, "Which lines run and which raise an error?",
   ["Only d1 runs; d2 and d3 raise `TypeError: unhashable type: 'list'`", "All three run",
    "d1 and d3 run; only d2 raises an error", "Only d2 runs", "None of them run"], 0,
   "A dictionary key must be hashable. A list is not hashable; a tuple containing a list is not hashable either.",
   code='''
d1 = {(1, 2): "a"}
d2 = {[1, 2]: "b"}
d3 = {(1, [2]): "c"}
'''),
OUT(3, '''
print([1, 2, 3] < [1, 3], (2, 0) > (1, 9, 9), [1, 2] == (1, 2), bool([0]), bool([]))
'''),
OUT(2, '''
names = ["bob", "Zed", "alice"]
print(sorted(names))
print(sorted(names, key=str.lower))
print(sorted(names, key=len))
'''),
OUT(2, '''
names = ["Ada", "Ben", "Cem"]
scores = [70, 85]
for i, name in enumerate(names, start=1):
    print(i, name)
print(list(zip(names, scores)))
'''),
OUT(2, '''
def classify_scores(scores):
    results = []
    for score in scores:
        if score >= 90:
            label = "excellent"
        elif score >= 60:
            label = "passed"
        else:
            label = "failed"
        results.append((score, label))
    return results

print(classify_scores([60, 59, 90]))
'''),
MC(1, "Which should be used to store a student's date of birth (day, month, year)?",
   ["Tuple: it is a fixed record that will not change; being immutable it cannot change by mistake, and being hashable it can be a dictionary key",
    "List: tuples cannot be indexed", "List: tuples can only hold numbers",
    "Tuple: tuples have more methods than lists (append, sort...)", "It does not matter, the two are exactly the same"], 0,
   "Extra advantage: tuples usually use less memory."),
MC(2, "Which code takes 3 numbers from the user with `input()`, adds them to a list as **integers**, then prints the list and its average?",
   ['`nums = []\nfor i in range(3):\n    nums.append(int(input("Number: ")))\nprint(nums, sum(nums) / len(nums))`',
    '`nums = []\nfor i in range(3):\n    nums.append(input("Number: "))\nprint(nums, sum(nums) / len(nums))`',
    '`for i in range(3):\n    nums = [int(input("Number: "))]\nprint(nums, sum(nums) / len(nums))`',
    '`nums = []\nfor i in range(1, 3):\n    nums.append(int(input("Number: ")))\nprint(nums, sum(nums) / len(nums))`',
    '`nums = []\nfor i in range(3):\n    nums.append(int(input("Number: ")))\nprint(nums, sum(nums) / 2)`'], 0,
   "Without `int()` the list holds strings and `sum` raises a TypeError; `range(1, 3)` only takes 2 numbers; `nums = [...]` inside the loop resets the list every time."),
MCE(1, "What does this code print?", '''
def average(L):
    return sum(L) / len(L)
print(average([]))
''', ["ZeroDivisionError: division by zero", "None", "0", "IndexError: list index out of range", "0.0"],
    "`sum([])` = 0 and `len([])` = 0 → 0 / 0."),
MC(2, "Which code fixes the `average` function so that it returns `None` for an empty list?",
   ['`def average(L):\n    if len(L) == 0:\n        return None\n    return sum(L) / len(L)`',
    '`def average(L):\n    return sum(L) / len(L)\n    return None`',
    '`def average(L):\n    if L == None:\n        return None\n    return sum(L) / len(L)`',
    '`def average(L):\n    if len(L) == 0:\n        print(None)\n    return sum(L) / len(L)`',
    '`def average(L):\n    try:\n        return sum(L) / len(L)\n    except TypeError:\n        return None`'], 0,
   "`if not L:` also works. An empty list is not `None`; `print(None)` does not return; the error is ZeroDivisionError, not TypeError."),
]),

("lab78q", "Lab 7 + 8 Quiz · Dictionaries, Sets & File I/O", [
OUT(2, '''
d = {"a": 1, "b": 2}
d["c"] = d.get("a", 0) + d.get("z", 10)
d["a"] = 5
print(d, len(d))
'''),
OUT(2, '''
d = {"x": 3, "y": 7}
v = d.pop("x")
print(v, "x" in d, 7 in d, d.get("x", "none"))
'''),
MCE(2, "What is printed? If there is an error, on which line and which error?", '''
d = {"a": 1, "b": 2, "c": 3}
del d["b"]
d.update({"a": 10, "d": 4})
print(d)
print(d["b"])
''', ["{'a': 10, 'c': 3, 'd': 4}\nKeyError: 'b'", "{'a': 10, 'b': 2, 'c': 3, 'd': 4}\n2",
      "{'a': 10, 'c': 3, 'd': 4}\nFileNotFoundError: 'b'", "{'a': 1, 'c': 3, 'd': 4}\nKeyError: 'b'", "{'a': 10, 'c': 3, 'd': 4}\nNone"],
    "A key that is not in the dictionary raises a KeyError (FileNotFoundError is only for files)."),
OUT(1, '''
grades = {"Ali": 45, "Can": 80, "Eda": 60}
passed = []
for name, score in grades.items():
    if score >= 60:
        passed.append(name)
print(passed, len(grades))
'''),
OUT(2, '''
text = "banana"
counts = {}
for ch in text:
    counts[ch] = counts.get(ch, 0) + 1
print(counts)
'''),
OUT(2, '''
students = {
    "Ali": {"age": 20, "grade": "B"},
    "Can": {"age": 22, "grade": "A"}
}
students["Ali"]["grade"] = "A"
students["Eda"] = {"age": 19, "grade": "C"}
for name, info in students.items():
    if info["grade"] == "A":
        print(name, info["age"])
print(len(students))
'''),
OUT(1, '''
nums = [3, 1, 3, 2, 1, 3]
s = set(nums)
s.add(2)
s.add(5)
print(len(nums), len(s), 3 in s)
'''),
OUT(2, '''
a = {1, 2, 3, 4}
b = {3, 4, 5}
print(a & b == {3, 4})
print(a - b, b - a)
print(len(a | b), len(a ^ b))
'''),
MCE(3, "What is printed? If there is an error, where and which error?", '''
s = {10, 20, 30}
s.discard(40)
s.remove(20)
print(len(s), {10} <= s, {10, 40} < s)
s.remove(40)
print(s)
''', ["2 True False\nKeyError: 40", "2 True False\n{10, 30}", "2 True True\nKeyError: 40", "3 True False\nKeyError: 40", "KeyError: 40"],
    "`discard(40)` passes silently; `remove(40)` raises a KeyError because 40 is not there, and the last print never runs."),
OUT(2, '''
a = set()
b = {}
a.add(3)
print(type(a), type(b), a)
fs = frozenset({1, 2})
lookup = {fs: "ok"}
print(lookup[frozenset({2, 1})])
'''),
MCE(2, "What would happen if we wrote `b.add(3)` for `b` in the previous question?", '''
b = {}
b.add(3)
''', ["AttributeError: 'dict' object has no attribute 'add'", "{3}", "TypeError: 'dict' object is not callable",
      "KeyError: 3", "AttributeError: 'set' object has no attribute 'add'"],
    "`{}` is an empty **dictionary**, not a set. Use `set()` for an empty set."),
OUT(2, '''
# setup: log.txt contains "Hi\\n"
with open("log.txt", "w", encoding="utf-8") as f:
    f.write("Hi\\n")

with open("log.txt", "w", encoding="utf-8") as f:
    pass

with open("log.txt", "r", encoding="utf-8") as f:
    print(repr(f.read()))
'''),
OUT(1, '''
# setup: log.txt contains "Hi\\n"
with open("log.txt", "w", encoding="utf-8") as f:
    f.write("Hi\\n")

with open("log.txt", "a", encoding="utf-8") as f:
    f.write("Bye\\n")

with open("log.txt", "r", encoding="utf-8") as f:
    print(repr(f.read()))
'''),
OUT(2, '''
# setup: log.txt contains "Hi\\n"
with open("log.txt", "w", encoding="utf-8") as f:
    f.write("Hi\\n")

try:
    with open("log.txt", "x", encoding="utf-8") as f:
        f.write("New\\n")
except Exception as e:
    print(type(e).__name__)

with open("log.txt", "r", encoding="utf-8") as f:
    print(repr(f.read()))
'''),
OUT(2, '''
# setup: data.txt contains "Python\\nRocks\\n"
with open("data.txt", "w", encoding="utf-8") as f:
    f.write("Python\\nRocks\\n")

with open("data.txt", "r", encoding="utf-8") as f:
    a = f.read(4)
    b = f.read(4)
    c = f.read()
print(repr(a), repr(b), repr(c))
'''),
MC(2, "Why does this code raise an error?",
   ["'w' mode does not allow reading (`io.UnsupportedOperation: not readable`)", "The file is not closed yet, so the content is empty and `read()` returns None",
    "`write()` returns a number, so a TypeError occurs", "notes.txt does not exist, so a FileNotFoundError occurs", "print cannot be used inside a `with` block"], 0,
   "Fix: first write with 'w', then open and read with 'r' in a separate `with` block. Or open with 'w+' and call `f.seek(0)` after writing.",
   code='''
with open("notes.txt", "w", encoding="utf-8") as f:
    f.write("A\\n")
    print(f.read())
'''),
OUT(2, '''
# setup: t.txt contains "One\\nTwo\\nThree\\n"
with open("t.txt", "w", encoding="utf-8") as f:
    f.write("One\\nTwo\\nThree\\n")

with open("t.txt", "r", encoding="utf-8") as f:
    first = f.readline()
    rest = f.readlines()
print(repr(first))
print(rest, len(rest))
'''),
OUT(2, '''
# setup: ab.txt contains "a\\nb\\n"
with open("ab.txt", "w", encoding="utf-8") as f:
    f.write("a\\nb\\n")

with open("ab.txt", "r", encoding="utf-8") as f:
    for line in f:
        print(line)
'''),
MC(1, "How can the extra blank lines in the previous question be prevented?",
   ['`print(line, end="")`', "`print(line.upper())`", '`print(line + "\\n")`', "`print(repr(line))`", '`print(line, sep="")`'], 0,
   "The line already ends with `\\n`; print adds its own `\\n` too. `end=\"\"` removes the second one. (`line.rstrip(\"\\n\")` also works.)"),
OUT(2, '''
with open("out.txt", "w", encoding="utf-8") as f:
    f.write("1")
    f.write(str(2) + "\\n")
    f.writelines(["x", "y\\n", "z"])

with open("out.txt", "r", encoding="utf-8") as f:
    print(f.read())
'''),
OUT(3, '''
with open("s.bin", "wb") as f:
    f.write(b"HELLO")

with open("s.bin", "rb") as f:
    print(f.read(2))
    print(f.tell())
    f.seek(-2, 2)
    print(f.read())
    f.seek(1, 0)
    print(f.read(3))
'''),
OUT(2, '''
raw = "Hi".encode("utf-8")
print(raw, len(raw), raw.decode("utf-8"))
with open("n.bin", "wb") as f:
    f.write(b"\\x01\\x02\\xff")
with open("n.bin", "rb") as f:
    data = f.read()
print(len(data))
'''),
MC(2, "What is the content of the file `s.csv` after this code runs?",
   ["`Name,Score\nAli,50\nCan,80`", "`['Name', 'Score']\n['Ali', 50]\n['Can', 80]`", "`Name Score\nAli 50\nCan 80`",
    "`Name,Score,Ali,50,Can,80`", "`\"Name\",\"Score\"\n\"Ali\",\"50\"\n\"Can\",\"80\"`"], 0,
   "csv.writer writes each list on one line, separating the items with commas.",
   code='''
import csv
rows = [["Name", "Score"], ["Ali", 50], ["Can", 80]]
with open("s.csv", "w", encoding="utf-8", newline="") as f:
    csv.writer(f).writerows(rows)
'''),
OUT(2, '''
import csv
rows = [["Name", "Score"], ["Ali", 50], ["Can", 80]]
with open("s.csv", "w", encoding="utf-8", newline="") as f:
    csv.writer(f).writerows(rows)

total = 0
with open("s.csv", "r", encoding="utf-8", newline="") as f:
    for row in csv.DictReader(f):
        total += int(row["Score"])
        print(row["Name"], type(row["Score"]))
print(total)
'''),
MC(1, "The file `missing.txt` does not exist. Which error does this line raise?", ERR_CHOICES, 0, code='open("missing.txt", "r")'),
MC(1, "Which error does this line raise?", ERR_CHOICES, 1, "A key that is not in the dictionary → `KeyError: 'b'`.", code='{"a": 1}["b"]'),
MC(2, "`f` is open in text mode with 'w'. Which error does this line raise?", ERR_CHOICES, 2,
   "`TypeError: write() argument must be str, not int`. It should be `f.write(str(42))`.", code='f.write(42)'),
MC(1, "`s.csv` already exists. Which error does this line raise?", ERR_CHOICES, 3, "'x' mode raises `FileExistsError` if the file exists.", code='open("s.csv", "x")'),
MC(2, "Which error does this line raise?", ["FileNotFoundError", "KeyError", "TypeError", "IndexError", "AttributeError"], 2,
   "`TypeError: 'set' object is not subscriptable`. Sets have no indexes.", code='{1, 2}[0]'),
MC(2, "Which error does this line raise?", ERR_CHOICES, 4,
   "`AttributeError: 'frozenset' object has no attribute 'add'`. A frozenset cannot be changed.", code='frozenset({1}).add(2)'),
]),
]
