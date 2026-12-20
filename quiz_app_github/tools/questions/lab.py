# Lab Sessions (SE1003 Lab) — from the lab_N PDFs and the kodNlab.txt notes.
# Her quiz: (id, başlık, [(zorluk, kod), ...])

QUIZZES = [
("lab1", "Lab 1 · Introduction, print() & input()", [
(1, '''
print("Hello", "World")
print("Hello" + "World")
'''),
(1, '''
name = "Emre"
print("Hello", name)
print(type(name))
'''),
(2, '''
print("Name:", "Ada", "Age:", 20, sep=" | ")
print("Loading", end="...")
print("done")
'''),
(1, '''
# print("hidden")
print("visible")  # print("also hidden")
"""
print("this is a string, it does not run")
"""
print("end")
'''),
(1, '''
print("a")
print()
print("b")
'''),
(2, '''
print(1, 2, 3, sep="")
print("x", end="")
print("y")
print("A", "B", sep="-", end="!")
'''),
(2, '''
# Average algorithm: add up, count, divide
numbers = [4, 8, 6]
total = 0
for n in numbers:
    total = total + n
print(total / len(numbers))
'''),
(1, '''
print(type("Hello World"))
print(type(42))
'''),
]),

("lab2", "Lab 2 · Values, Variables & Logic", [
(1, '''
a = "25"
b = 25
c = 25.0
d = False
print(type(a), type(b), type(c), type(d))
'''),
(1, '''
print(10 + 5)
print("10" + "5")
'''),
(2, '''
x = 5
y = x + 2
x = y * 2
print(x, y)
'''),
(1, '''
x = 7
y = 2
print(x + y, x / y, x // y, x % y)
'''),
(3, '''
print(-7 // 3, -7 % 3)
print(-10 // 3, -10 % 3)
'''),
(2, '''
print(-2 ** 2)
print((-2) ** 2)
print(2 ** 3 * 2)
'''),
(2, '''
print(2 + 3 * 4)
print((2 + 3) * 4)
print(20 / 5 + 2)
print(20 // 3 * 2)
'''),
(2, '''
print(bool("False"), bool(""), bool(0), bool(-1))
print(bool("0"), bool(" "), bool([]), bool([0]))
'''),
(3, '''
print(0 and 5)
print(5 and 10)
print(0 or 5)
print(5 and 10 or 0)
print(0 and 5 or 0)
'''),
(2, '''
x = 0
print(False and (10 / x))
print(True or (10 / x))
'''),
(2, '''
x = 15
print(10 <= x <= 20)
print(10 < x < 15)
'''),
(3, '''
print(0.1 + 0.2 == 0.3)
print(abs((0.1 + 0.2) - 0.3) < 1e-9)
'''),
(1, '''
student_count = 30
Student_count = 40
print(student_count, Student_count)
j = 5
k = 5.0
print(j == k, "emre" == "Emre")
'''),
(3, '''
total_seconds = 3725
hours = total_seconds // 3600
minutes = (total_seconds % 3600) // 60
seconds = total_seconds % 60
print(f"{hours:02}:{minutes:02}:{seconds:02}")
'''),
(2, '''
print(2 + 3 * 4 > 10)
print(not 5 > 2)
print(5 > 2 and 8 < 10 or False)
'''),
]),

("lab3", "Lab 3 · Conditional Statements", [
(1, '''
temperature = 22
if temperature > 25:
    print("Hot")
print("Done")
'''),
(1, '''
number = 12
if number % 2 == 0:
    print("Even")
if number > 10:
    print("Greater than 10")
if 10 <= number <= 20:
    print("Between 10 and 20")
'''),
(2, '''
score = 95
if score >= 60:
    print("D")
elif score >= 70:
    print("C")
elif score >= 80:
    print("B")
elif score >= 90:
    print("A")
'''),
(2, '''
score = 70
if score > 70:
    print("High")
elif score >= 70:
    print("Medium")
else:
    print("Low")
'''),
(1, '''
age = 17
has_permission = True
if age >= 18 or has_permission:
    print("Allowed")
else:
    print("Denied")
'''),
(2, '''
x = 15
if x > 10:
    if x < 20:
        print("A")
    else:
        print("B")
else:
    print("C")
'''),
(2, '''
score = 85
if score >= 50:
    print("Passed")
if score >= 80:
    print("High score")
print("---")
if score >= 50:
    print("Passed")
elif score >= 80:
    print("High score")
'''),
(3, '''
temperature = 35
if temperature > 30:
    print("Hot")
if temperature > 20:
    print("Warm")
else:
    print("Cold")
'''),
(2, '''
age = 20
has_id = False
if age >= 18:
    if has_id:
        print("Entry allowed")
    else:
        print("ID required")
    print("This will always run when if condition is met.")
else:
    print("Too young")
'''),
(2, '''
total = 75.0
if total >= 100:
    shipping = 0
elif total >= 50:
    shipping = 5
else:
    shipping = 10
print(f"Shipping: ${shipping:.2f}")
print(f"Total: ${total + shipping:.2f}")
'''),
(2, '''
name = ""
if name:
    print(f"Hello, {name}!")
else:
    print("You did not enter a name.")
number = 0
if number:
    print("The number is non-zero.")
else:
    print("The number is zero.")
'''),
(3, '''
a, b, c = 3, 3, 5
if a <= 0 or b <= 0 or c <= 0:
    print("invalid")
elif a + b <= c or a + c <= b or b + c <= a:
    print("not a triangle")
elif a == b == c:
    print("equilateral")
elif a == b or b == c or a == c:
    print("isosceles")
else:
    print("scalene")
'''),
]),

("lab4", "Lab 4 · Loops", [
(1, '''
for i in range(10, 0, -2):
    print(i)
'''),
(1, '''
total = 0
for i in range(1, 5):
    total += i
print(total)
'''),
(2, '''
total = 0
for i in range(1, 5):
    total += i
    print("i =", i, "total =", total)
'''),
(1, '''
i = 3
while i > 0:
    print(i)
    i -= 1
'''),
(1, '''
for i in range(1, 6):
    if i == 3:
        continue
    print(i)
'''),
(2, '''
for i in range(1, 10):
    if i == 5:
        break
    print(i)
print("Loop ended", i)
'''),
(2, '''
for i in range(2):
    for j in range(3):
        print(i, j)
'''),
(3, '''
for i in range(1, 5):
    print(i)
else:
    print("Loop completed")
for i in range(1, 5):
    if i == 3:
        break
    print(i)
else:
    print("This does not print")
'''),
(2, '''
total = 0
for i in range(1, 30):
    if i % 2 == 0:
        continue
    total += i
print(total)
'''),
(2, '''
for i in range(1, 6):
    print(i)
print(i)
'''),
(2, '''
numbers = [4, 8, 15, 16, 23, 42]
target = 20
for number in numbers:
    if number == target:
        print("Found")
        break
else:
    print("Not found")
'''),
(2, '''
for i in range(1, 4):
    for j in range(1, 4):
        print(i * j, end=" ")
    print()
'''),
(1, '''
print(list(range(5, 5)))
print(list(range(5, 2)))
print(list(range(0, 10, 3)))
'''),
(3, '''
n = 17
is_prime = True
for d in range(2, n):
    if n % d == 0:
        is_prime = False
        break
print(n, is_prime)
'''),
]),

("lab5", "Lab 5 · Functions", [
(1, '''
def greet():
    print("Hello!")

print("Before")
greet()
print("Between")
greet()
print("After")
'''),
(1, '''
def show_line():
    print("----------")

def show_header():
    show_line()
    print("RESULTS")
    show_line()

show_header()
print("First Place")
'''),
(2, '''
def show_sum(a, b):
    print(a + b)

def calculate_sum(a, b):
    return a + b

x = show_sum(2, 3)
print(x)
y = calculate_sum(2, 3)
print(y * 2)
'''),
(2, '''
def greet(name="Guest", punctuation="!"):
    return f"Hello, {name}{punctuation}"

print(greet())
print(greet("Alice"))
print(greet("Bob", "?"))
print(greet(None, "?"))
print(greet(punctuation="?"))
'''),
(1, '''
def power(base, exponent=2):
    return base ** exponent

print(power(4))
print(power(4, 3))
print(power(exponent=3, base=4))
'''),
(3, '''
def total(*numbers):
    result = 0
    for number in numbers:
        print("Number,", number)
        result += number
    return result

print(total(4, 6))
print(total())
'''),
(2, '''
x = 10
def show_values():
    x = 5
    print("Inside:", x)

show_values()
print("Outside:", x)
'''),
(2, '''
counter = 0
def increase():
    global counter
    counter += 1

increase()
increase()
print(counter)
'''),
(2, '''
def double(number):
    return number * 2

def apply(function, value):
    return function(value)

def make_multiplier(factor):
    def multiply(number):
        return number * factor
    return multiply

operation = double
print(operation(6))
print(apply(double, 7))
times_three = make_multiplier(3)
print(times_three(5))
'''),
(2, '''
def factorial(n):
    if n == 0:
        return 1
    return n * factorial(n - 1)

def count(n):
    if n == 0:
        return 0
    return 1 + count(n - 1)

print(factorial(4))
print(count(3))
'''),
(3, '''
def check(n):
    if n < 0:
        return "negative"
    print("checking")
    return "other"

print(check(-2))
print(check(3))
'''),
(3, '''
def add(a, b):
    print(a + b)

add(2, 3)
add("Ada ", "Lovelace")
add(True, False)
add([1], [2, 3])
'''),
(2, '''
def add_item(item, items=None):
    if items is None:
        items = []
    items.append(item)
    return items

print(add_item("pen"))
print(add_item("book"))
'''),
(2, '''
students = [("Alice", 82), ("Bob", 95), ("Cara", 74)]
ordered = sorted(students, key=lambda item: item[1])
print(ordered)
square = lambda number: number * number
print(square(5))
'''),
(3, '''
def classify_average(average):
    if average >= 85:
        return "Excellent"
    elif average >= 60:
        return "Pass"
    else:
        return "Needs improvement"

def calculate_average(*scores):
    if len(scores) == 0:
        return None
    return sum(scores) / len(scores)

def print_report(name, *scores):
    average = calculate_average(*scores)
    if average is None:
        print(f"{name}: no scores provided")
    else:
        print(f"{name}: {average:.1f} - {classify_average(average)}")

print_report("Alice", 90, 80, 85)
print_report("Bob", 55, 65)
print_report("Cara")
'''),
(1, '''
def repeat(text, times=2):
    return text * times

print(repeat("Go"))
print(repeat("Hi", 3))
'''),
]),

("lab6", "Lab 6 · Lists & Tuples", [
(1, '''
items = ["a", "b", "c", "d"]
print(items[1], items[-2])
'''),
(1, '''
numbers = [0, 1, 2, 3, 4, 5]
print(numbers[1:5:2])
values = [10, 20, 30, 40, 50, 60]
print(values[1:5:3])
print(values[::-1])
'''),
(2, '''
items = [1, 2, 3]
items.append(4)
items.insert(1, 9)
items.pop(2)
print(items)
'''),
(2, '''
values = [4, 1, 3]
result = values.sort()
print(values)
print(result)
'''),
(2, '''
print([x * 2 for x in range(5) if x % 2 == 1])
print([x ** 2 for x in range(6)])
'''),
(2, '''
a = [10, 20]
b = a
b.append(30)
print(a)
c = a.copy()
c.append(40)
print(a, c)
'''),
(2, '''
a = (7)
b = (7,)
print(type(a), type(b))
'''),
(2, '''
a, b, *rest = (5, 6, 7, 8)
print(a, b, rest)
first, *middle, last = "PYTHON"
print(first, middle, last)
'''),
(2, '''
a = [1]
a.append([2, 3])
a.extend([4, 5])
print(a)
print(len(a))
'''),
(2, '''
a = [0, 1, 2, 3, 4]
a[1:4] = [9]
print(a)
fruits = ["apple", "banana", "cherry"]
fruits[0:2] = [""]
print(fruits)
'''),
(3, '''
grid = [[0] * 3 for _ in range(2)]
grid[0][0] = 1
print(grid)
wrong = [[0] * 3] * 2
wrong[0][0] = 1
print(wrong)
'''),
(2, '''
record = ("Alice", [70, 80])
record[1].append(90)
print(record)
'''),
(2, '''
print([1, 2] == [1, 2])
print([1, 2] == (1, 2))
print([1, 3] > [1, 2])
print(bool([]), bool(()))
'''),
(1, '''
repeated = [0, 1] * 4
print(repeated)
print(len(repeated))
'''),
(3, '''
student1 = "Alice"
student2 = "Bob"
student3 = "Charlie"
students = ["Alice", "Bob", "Charlie"]
print(students == student1, student2, student3)
'''),
(2, '''
names = ["Zoe", "alex", "Bob"]
print(sorted(names))
print(sorted(names, key=str.lower))
words = ["pear", "watermelon", "fig"]
words.sort(key=len)
print(words)
'''),
(1, '''
x, y = divmod(17, 5)
print(x, y)
for index, name in enumerate(["Ada", "Ben"], start=1):
    print(index, name)
'''),
(2, '''
numbers = [5, 2, 9, 1, 5, 6]
numbers.sort()
numbers.reverse()
print(numbers)
print(numbers.index(5), numbers.count(5), numbers.pop())
'''),
]),

("lab7", "Lab 7 · Dictionaries & Sets", [
(1, '''
d = {"a": 10}
print(d.get("b"))
print(d.get("b", 0))
'''),
(1, '''
d = {"a": 1, "b": 2}
d["a"] = 9
print(len(d), d["a"])
'''),
(1, '''
d = {"red": 5}
print("red" in d)
print(5 in d)
print(5 in d.values())
'''),
(2, '''
counts = {}
for x in [1, 2, 1, 1]:
    counts[x] = counts.get(x, 0) + 1
print(counts)
'''),
(1, '''
values = {1, 1, 2, 2, 3}
print(len(values))
print(values)
'''),
(2, '''
a = {1, 2, 3}
b = {3, 4}
print(a - b)
print(b - a)
print(a & b, a | b)
'''),
(3, '''
a = {1, 2}
b = {1, 2}
c = {1, 2, 3}
print(a <= b, a < b)
print(a < c, c.issuperset(a))
'''),
(3, '''
groups = {}
groups.setdefault("A", []).append("Alice")
groups.setdefault("A", []).append("Bob")
print(groups)
'''),
(2, '''
settings = {"theme": "dark", "volume": 5}
print(settings.popitem())
print(settings)
'''),
(2, '''
squares = {n: n * n for n in range(1, 5)}
print(squares)
evens = {n: n * n for n in range(6) if n % 2 == 0}
print(evens)
'''),
(2, '''
a = {"x": 1, "y": 2}
b = {"y": 9, "z": 3}
print(a | b)
copy = a.copy()
copy["x"] = 100
print(a["x"])
'''),
(2, '''
prices = {"apple": 1.5, "banana": 2.0}
prices["date"] = 3.0
prices["banana"] = 2.2
del prices["apple"]
removed = prices.pop("banana")
print(removed)
print(prices)
print(prices.pop("kiwi", "not found"))
'''),
(2, '''
student = {"name": "Bob", "age": 20}
student.update({"age": 21, "major": "SE"})
print(student)
print(list(student.keys()))
'''),
(2, '''
python = {"Alice", "Bob", "Cem"}
java = {"Bob", "Cem", "Deniz"}
print(sorted(python & java))
print(sorted(python - java))
print(sorted(python ^ java))
'''),
(3, '''
lookup = {frozenset({1, 2}): "group A"}
print(lookup[frozenset({2, 1})])
fixed = frozenset([1, 2, 3])
print(3 in fixed, len(fixed | {3, 4}))
'''),
(2, '''
students = {
    "Alice": {"age": 24, "grade": "A"},
    "Bob": {"age": 22, "grade": "B"}
}
students["David"] = {"age": 25, "grade": "B"}
students["Bob"]["grade"] = "A"
for name, info in students.items():
    print(name, info["grade"])
'''),
(2, '''
grades = {"Alice": 92, "Bob": 57, "Cem": 74}
for score in grades.values():
    pass
print(score)
for name, score in grades.items():
    if score >= 60:
        print(name, "passed")
    else:
        print(name, "failed")
'''),
(3, '''
a = {1, 2, 3}
a.update({3, 4})
a.intersection_update({2, 4, 6})
print(a)
a.symmetric_difference_update({4, 5})
print(a)
'''),
]),

("lab8", "Lab 8 · File I/O", [
(1, '''
with open("message.txt", "w", encoding="utf-8") as file:
    file.write("Welcome to Python!\\n")

with open("message.txt", "r", encoding="utf-8") as file:
    print(file.read())
'''),
(2, '''
with open("letters.txt", "w", encoding="utf-8") as f:
    f.write("ABCDEF")

with open("letters.txt", "r", encoding="utf-8") as f:
    print(f.read(2))
    print(f.read(2))
    print(f.read())
'''),
(2, '''
with open("notes.txt", "w", encoding="utf-8") as f:
    f.write("One\\nTwo\\n")

with open("notes.txt", "r", encoding="utf-8") as f:
    first = f.readline()
    print(repr(first))
    print(repr(f.readline()))
    print(repr(f.readline()))
'''),
(2, '''
with open("notes.txt", "w", encoding="utf-8") as f:
    f.write("One\\nTwo\\nThree\\n")

with open("notes.txt", "r", encoding="utf-8") as f:
    lines = f.readlines()
print(lines)
print(len(lines))
'''),
(1, '''
with open("log.txt", "w", encoding="utf-8") as f:
    f.write("Hi\\n")
with open("log.txt", "a", encoding="utf-8") as f:
    f.write("Bye\\n")
with open("log.txt", "r", encoding="utf-8") as f:
    print(f.read(), end="")
'''),
(2, '''
with open("out.txt", "w", encoding="utf-8") as f:
    f.writelines(["A", "B", "C"])
with open("out.txt", "r", encoding="utf-8") as f:
    print(f.read())
'''),
(3, '''
with open("sample.bin", "wb") as file:
    file.write(b"ABCDE")

with open("sample.bin", "rb") as file:
    print(file.tell())
    print(file.read(2))
    print(file.tell())
    file.seek(0)
    print(file.read(1))
'''),
(3, '''
with open("sample.bin", "wb") as file:
    file.write(b"ABCDE")

with open("sample.bin", "rb") as file:
    file.seek(2, 0)
    print(file.read(1))
    file.seek(-1, 2)
    print(file.read(1))
    file.seek(3)
    print(file.read(1))
'''),
(2, '''
with open("data.txt", "w", encoding="utf-8") as f:
    f.write("old data")
with open("data.txt", "w", encoding="utf-8") as f:
    pass
with open("data.txt", "r", encoding="utf-8") as f:
    print(repr(f.read()))
'''),
(2, '''
with open("notes.txt", "w", encoding="utf-8") as f:
    f.write("Python\\n\\n   \\nis fun\\n")

def count_lines(path):
    total = 0
    nonempty = 0
    with open(path, "r", encoding="utf-8") as file:
        for line in file:
            total += 1
            if line.strip():
                nonempty += 1
    return total, nonempty

print(count_lines("notes.txt"))
'''),
(2, '''
import csv
rows = [["Name", "Score"], ["Alice", 85], ["Bob", 92]]
with open("students.csv", "w", encoding="utf-8", newline="") as file:
    writer = csv.writer(file)
    writer.writerows(rows)

with open("students.csv", "r", encoding="utf-8", newline="") as file:
    for row in csv.reader(file):
        print(row)
'''),
(1, '''
try:
    with open("missing_file_xyz.txt", "r", encoding="utf-8") as file:
        print(file.read())
except FileNotFoundError:
    print("The file does not exist.")
'''),
(2, '''
message = "Hello"
raw = message.encode("utf-8")
print(raw)
print(raw.decode("utf-8"))
print(len("é"), len("é".encode("utf-8")))
'''),
(2, '''
import json
student = {"name": "Ada", "scores": [80, 95]}
with open("student.json", "w", encoding="utf-8") as file:
    json.dump(student, file)
with open("student.json", "r", encoding="utf-8") as file:
    restored = json.load(file)
print(restored["scores"])
print(restored == student)
'''),
(2, '''
with open("colors.txt", "w", encoding="utf-8") as f:
    f.writelines(["Red\\n", "Green\\n", "Blue\\n"])

with open("colors.txt", "r", encoding="utf-8") as f:
    for number, line in enumerate(f, start=1):
        print(number, line.rstrip("\\n"))
'''),
(3, '''
with open("unique.txt", "w", encoding="utf-8") as f:
    f.write("1")
try:
    with open("unique.txt", "x", encoding="utf-8") as f:
        f.write("2")
except FileExistsError as e:
    print(type(e).__name__)
'''),
(3, '''
with open("score.txt", "w", encoding="utf-8") as f:
    try:
        f.write(98)
    except TypeError:
        print("TypeError")
    f.write(str(98))
with open("score.txt", encoding="utf-8") as f:
    print(f.read())
'''),
]),

("lab9", "Lab 9 · Strings", [
(1, '''
text = "SE1003"
print(text[2])
print(text[-1])
'''),
(2, '''
text = "programming"
print(text[0:7:2])
print(text[-4:])
print(text[::-1])
'''),
(2, '''
text = "cat"
print(text[1:100])
print(repr(text[100:]))
'''),
(1, '''
text = "Python programming"
print("Python" in text)
print("python" in text)
print("GRAM" in text.upper())
'''),
(1, '''
print("ha" * 3 + "!")
'''),
(2, '''
text = " Python "
result = text.strip()
print(repr(text))
print(repr(result))
'''),
(2, '''
text = "banana"
print(text.find("x"))
try:
    print(text.index("x"))
except ValueError:
    print("ValueError")
print(text.find("na"), text.rfind("na"), text.count("a"))
'''),
(1, '''
words = "one   two three".split()
print(words)
print("-".join(words))
'''),
(2, '''
print("Room7".isalnum())
print("Room 7".isalnum())
print("".isalpha())
print("2026".isdigit())
'''),
(3, '''
name = "Ada"
print(f"|{name:<6}|")
print(f"|{name:>6}|")
print(f"|{name:^7}|")
'''),
(2, '''
price = 12.5
print(f"Price: {price:.2f}")
print(f"{12500:,}")
print(f"{0.875:.1%}")
'''),
(2, '''
name = "Bob"
age = 25
print("My name is {} and I am {}.".format(name, age))
print("{1} is {0} years old.".format(age, name))
print("Name: %s, age: %d" % (name, age))
'''),
(1, '''
original = "banana"
changed = original.replace("a", "o")
print(original)
print(changed)
'''),
(2, '''
code = "00042"
print(code.strip("0"))
filename = "report.txt"
print(filename.removesuffix(".txt"))
print(filename.removeprefix("re"))
'''),
(3, '''
record = "student=Alice"
key, separator, value = record.partition("=")
print(key, value)
print("no separator".partition("="))
'''),
(2, '''
text = "Python"
print(min(text), max(text))
print(sorted(text))
print(ord("A"), chr(66))
'''),
(2, '''
def count_vowels(text):
    vowels = "aeiou"
    count = 0
    for char in text.lower():
        if char in vowels:
            count += 1
    return count

print(count_vowels("Programming"))
print(count_vowels("AEIOU xyz"))
'''),
(2, '''
name = " alice   "
name.strip()
print(repr(name))
name = name.strip().title()
print(repr(name))
'''),
(1, '''
numbers = [1, 2, 3]
print("-".join(str(n) for n in numbers))
'''),
(2, '''
print("Ada".ljust(8, "."))
print("Ada".rjust(8, "."))
print("Ada".center(8, "."))
'''),
(2, '''
text = "Hello, world!"
text = "h" + text[1:]
print(text)
print(text.title())
print(text.swapcase())
'''),
(3, '''
def is_palindrome(text):
    cleaned = ""
    for char in text:
        if char.isalnum():
            cleaned += char.casefold()
    return cleaned == cleaned[::-1]

print(is_palindrome("level"))
print(is_palindrome("Hello"))
print(is_palindrome("A man, a plan, a canal: Panama"))
'''),
]),
]
