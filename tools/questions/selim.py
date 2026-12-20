# Selim Lectures (SE1003 theory) — from the lecN PDFs. lec7 is a copy of lec4, so they share one quiz.

QUIZZES = [
("sel1", "Lecture 1 · Introduction to Algorithms", [
(1, '''
def linear_search(basket, item):
    for x in basket:
        if x == item:
            return True
    return False

fruits = ["apple", "lime", "kiwi"]
print(linear_search(fruits, "lime"))
print(linear_search(fruits, "plum"))
'''),
(2, '''
def linear_search(basket, item):
    checks = 0
    for x in basket:
        checks += 1
        if x == item:
            return checks
    return checks

basket = [3, 8, 1, 9, 4]
print(linear_search(basket, 9))
print(linear_search(basket, 7))
'''),
(3, '''
def binary_search(items, target):
    low, high = 0, len(items) - 1
    inspections = 0
    while low <= high:
        mid = (low + high) // 2
        inspections += 1
        if items[mid] == target:
            return True, inspections
        elif items[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return False, inspections

numbers = [1, 3, 4, 5, 7, 8, 9]
print(binary_search(numbers, 3))
print(binary_search(numbers, 6))
'''),
(3, '''
def binary_search(items, target):
    low, high = 0, len(items) - 1
    inspections = 0
    while low <= high:
        mid = (low + high) // 2
        inspections += 1
        if items[mid] == target:
            return inspections
        elif items[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return inspections

numbers = [1, 3, 4, 5, 7, 8, 9, 11, 12, 14, 16]
print(binary_search(numbers, 8))
print(binary_search(numbers, 16))
'''),
(3, '''
def selection_sort(items):
    for i in range(len(items)):
        smallest = i
        for j in range(i + 1, len(items)):
            if items[j] < items[smallest]:
                smallest = j
        items[i], items[smallest] = items[smallest], items[i]
        print(items)

selection_sort([5, 2, 4, 1])
'''),
(2, '''
def is_sorted(items):
    for i in range(len(items) - 1):
        if items[i] > items[i + 1]:
            return False
    return True

print(is_sorted([1, 3, 4, 5]))
print(is_sorted([1, 5, 4]))
print(is_sorted([]))
'''),
(1, '''
# Problem: INPUT X and Y, OUTPUT Z = X + Y
def add(x, y):
    z = x + y
    return z

print(add(2, 3))
print(add(-1, 1))
'''),
]),

("sel2", "Lecture 2 · Introduction to Python & Expressions", [
(2, '''
print((72 - 32) / 9.0 * 5)
print((72 - 32) / (9.0 * 5))
'''),
(1, '''
x = 2
y = x
z = x + 1
x = 5
print(x, y, z)
'''),
(2, '''
ruler1 = '1'
ruler2 = ruler1 + ' 2 ' + ruler1
ruler3 = ruler2 + ' 3 ' + ruler2
print(ruler1)
print(ruler2)
print(ruler3)
'''),
(2, '''
print(15 / 4)
print(15 // 4)
print(15.0 // 4)
print(15 // 4.0)
'''),
(2, '''
print(float(15))
print(int(15.5))
print(int("15"))
print(str(15.5) + "!")
print(float(15) / 4)
'''),
(2, '''
x = 1
y = 2
print(20 + 2, 7 * 3, 4 * 5)
print("The sum of", x, end="")
print(" and", y, "is", x + y)
'''),
(1, '''
temp = 72
water_is_liquid = (temp > 32 and temp < 212)
print(water_is_liquid)
print(not (temp >= 200))
'''),
(3, '''
print(2 ** 3 ** 2)
print((2 ** 3) ** 2)
print(100 / 10 / 5)
'''),
(1, '''
myString = "SE1003-Introduction to Programming I"
print("a" in myString)
print(len(myString))
print("Mugla" + " " + "S. K. University")
'''),
(1, '''
print(3.0 + 4.0)
print(3 + 4)
print(3 + 4.0)
print("3" + "4")
'''),
]),

("sel3", "Lecture 3 · Control Flow & Functions", [
(1, '''
for i in [3, 4, 5]:
    print("Start body")
    print(i)
    print(i * i)
'''),
(2, '''
for i in [0, 1]:
    print("Outer", i)
    for j in [2, 3]:
        print(" Inner", j)
        print(" Sum", i + j)
    print("Outer", i)
'''),
(2, '''
for i in [0, 1]:
    print(i)
print(i)
'''),
(3, '''
i = 5
for i in []:
    print(i)
print(i)
'''),
(3, '''
for i in [0, 1]:
    print("Outer", i)
    for i in [2, 3]:
        print(" Inner", i)
    print("Outer", i)
'''),
(2, '''
result = 0
for element in range(5, 1, -1):
    result = result + element
print("The sum is:", result)
result = 0
for element in range(0, 8, 2):
    result = result + element
print("The sum is:", result)
'''),
(1, '''
a, b = 5, 9
total = 0
for x in range(a, b + 1):
    total += x
print(total)
'''),
(1, '''
n = 100
s = 0
counter = 1
while counter <= n:
    s = s + counter
    counter += 1
print("Sum of 1 until " + str(n) + ": " + str(s))
'''),
(2, '''
val = 3
if val < 0:
    result = - val
    print("val is negative!")
else:
    for i in range(val):
        print("val is positive!")
    result = val
print(result)
'''),
(2, '''
for height in [10, 30, 75, 150]:
    if height > 100:
        print("space")
    elif height > 50:
        print("mesosphere")
    elif height > 20:
        print("stratosphere")
    else:
        print("troposphere")
'''),
(2, '''
for letter in 'hollywood':
    if letter == 'l':
        break
    print('Current Letter :', letter)
'''),
(2, '''
for letter in 'hollywood':
    if letter == 'l':
        continue
    print('Current Letter :', letter)
'''),
(1, '''
def square(x):
    return x * x

print(square(3) + square(4))
print(square(square(3)))
'''),
(2, '''
def fahr_to_cent(fahr):
    return (fahr - 32) / 9.0 * 5

def cent_to_fahr(cent):
    return cent / 5.0 * 9 + 32

print(cent_to_fahr(20))
print(fahr_to_cent(cent_to_fahr(20)))
'''),
(2, '''
stored = 0
def store_it(arg):
    stored = arg
    return stored

y = store_it(22)
print(y)
print(stored)
'''),
(3, '''
x = 22
stored = 100
def lookup():
    x = 42
    return stored + x

print(lookup())
x = 5
stored = 200
print(lookup())
'''),
(3, '''
myvar = 1
def outer():
    myvar = 1000
    return inner()

def inner():
    return myvar

print(outer())
'''),
(3, '''
def c_to_f(c):
    print("c_to_f")
    return c / 5.0 * 9 + 32

def make_message(temp):
    print("make_message")
    return "The temperature is " + str(temp)

for tempc in [-40, 0, 37]:
    tempf = c_to_f(tempc)
    message = make_message(tempf)
    print(message)
'''),
(2, '''
greeting = "Hello"
def change_greeting(new_greeting):
    global greeting
    greeting = new_greeting

def greeting_world():
    world = "World"
    print(greeting, world)

greeting_world()
change_greeting("Hi")
greeting_world()
'''),
(3, '''
def outer():
    first_num = 1
    def inner():
        nonlocal first_num
        first_num = 0
        second_num = 1
        print("inner - second_num is:", second_num)
    inner()
    print("outer - first_num is:", first_num)

outer()
'''),
(3, '''
def f(x):
    def g():
        x = "abc"
        print("x =", x)
    def h():
        z = x
        print("z =", z)
    x = x + 1
    print("x =", x)
    h()
    g()
    print("x =", x)
    return g

x = 3
z = f(x)
print("x =", x)
z()
'''),
(2, '''
double = lambda x: x * 2
print(double(5))
print((lambda x, y: x + y)(4, 5))

def doubler():
    return double
print(doubler()(2.25))
'''),
(1, '''
def myfunc(n):
    total = 0
    for i in range(n):
        total = total + i
    return total

print(myfunc(4))
'''),
(2, '''
def round_up(x):
    fraction = x - int(x)
    if fraction >= .5:
        return int(x) + 1
    else:
        return int(x)

print(round_up(2.7), round_up(2.2), round_up(3.5))
'''),
]),

("sel4", "Lecture 4 · Arrays & Lists", [
(2, '''
print(["four", "score", "and", "seven", "years"][2])
print(["four", "score", "and", "seven", "years"][[0, 2, 3][1]])
'''),
(1, '''
def index(somelist, value):
    i = 0
    for c in somelist:
        if c == value:
            return i
        i = i + 1
    return None

gettysburg = ["four", "score", "and", "seven", "years", "ago"]
print(index(gettysburg, "and"))
print(index(gettysburg, "years"))
print(index(gettysburg, "now"))
print(gettysburg.count("seven"))
'''),
(2, '''
list1 = [1, 2, 3]
list1.append(4)
list1.insert(2, 5)
list2 = [10, 20]
list1.extend(list2)
list1.append(list2)
print(list1)
print(list1[7][0])
'''),
(2, '''
list1 = [1, 2, 3]
list1.remove(2)
list2 = list1.copy()
list1.extend(list2)
print(list1)
list1.remove(3)
list1.pop()
print(list1)
'''),
(3, '''
list1 = [1, 2, 3]
list1[len(list1) - 1] = 9
print(list1)
list2 = [5, 6]
list1[1:2] = list2
print(list1)
list1[1:3] = []
print(list1)
'''),
(2, '''
def findDivisors(n1, n2):
    divisors = []
    for i in range(1, min(n1, n2) + 1):
        if n1 % i == 0 and n2 % i == 0:
            divisors = divisors + [i]
    return divisors

divisors = findDivisors(20, 100)
print(divisors)
print(sum(divisors))
'''),
(2, '''
def findExtremeDivisors(n1, n2):
    minVal = None
    maxVal = None
    for i in range(2, min(n1, n2) + 1):
        if n1 % i == 0 and n2 % i == 0:
            if minVal == None or i < minVal:
                minVal = i
            if maxVal == None or i > maxVal:
                maxVal = i
    return [[minVal], [maxVal]]

print(findExtremeDivisors(100, 200))
'''),
(1, '''
test_list = ['e0', 'e1', 'e2', 'e3', 'e4', 'e5', 'e6']
print(test_list[2:])
print(test_list[-4:])
print(test_list[:-3])
'''),
(2, '''
hamlet = "to be or not to be".split()
print(sorted(hamlet))
print(hamlet.sort())
print(hamlet)
'''),
(2, '''
print(sorted([125, 5, 3125, 625, 25]))
print(sorted(["125", "5", "3125", "625", "25"]))
'''),
(2, '''
def last_name(name):
    return name.split(" ")[1]

names = ["Isaac Newton", "Marie Curie", "Niels Bohr"]
print(sorted(names))
print(sorted(names, key=last_name))
print(sorted(names, key=len))
'''),
(1, '''
print([2 ** i for i in range(6)])
nums = [3, 1, 4, 1, 5, 9, 2, 6, 5]
print([num for num in nums if num % 2 == 0])
'''),
(2, '''
the_list = ['even' if i % 2 == 0 else 'odd' for i in range(5)]
print(the_list)
x = 7
flag = True if x > 5 else False
print(flag)
'''),
(3, '''
pairs = [(x, y) for x in [1, 2, 3] for y in [1, 2, 3] if x != y and x < y]
print(pairs)
'''),
(1, '''
Techs = ['MIT', 'Caltech']
Ivys = ['Harvard', 'Yale', 'Brown']
Univs = [Techs, Ivys]
Univs1 = [['MIT', 'Caltech'], ['Harvard', 'Yale', 'Brown']]
print(Univs == Univs1)
print(Univs[1][0])
'''),
(3, '''
a = [1, 2, 3]
b = a
c = a[:]
a[0] = 99
print(b)
print(c)
print(b is a, c is a)
'''),
]),

("sel5", "Lecture 5 · Tuples, Sets & Dictionaries", [
(2, '''
t1 = (1, 'two', 3)
t2 = (t1, 3.25)
print(t2)
print(t1 + t2)
print((t1 + t2)[3])
print((t1 + t2)[2:5])
'''),
(2, '''
julia = ("Julia", "Roberts", 1967, "Duplicity", 2009, "Actress", "Atlanta, Georgia")
print(julia[2])
print(len(julia))
julia = julia[:3] + ("Eat Pray Love", 2010) + julia[5:]
print(julia[2:6])
'''),
(3, '''
print((1, 2, 3) < (2, 2, 3))
print((2, 2, 20) <= (2, 2, 2))
print((1, 2, 3) < (1, 2, 3, 4))
print(('cat', 'dog', 'goat') > ('dog', 'cat', 'goat'))
print((1, 'cat', (1, 2, 3)) > (0, 'bird', (1, 2, 0)))
'''),
(1, '''
a = 10
b = 5
(a, b) = (b, a)
print(a, b)
'''),
(2, '''
(x, y, z) = 'cat'
print(x, y, z)
(x, y, z) = (2 * 'cat', 0.5, [1, 2, 3])
print(x, y, z)
'''),
(1, '''
email = 'person@email.edu.tr'
print(email.split('@'))
(user, domain) = email.split('@')
print(user)
print(domain)
'''),
(2, '''
def five_numbers(t):
    t.sort()
    n = len(t)
    return (t[0], t[n // 4], t[n // 2], t[(3 * n) // 4], t[-1])

print(five_numbers([7, 1, 5, 3, 2, 6, 4]))
'''),
(2, '''
t = divmod(13, 4)
print(t)
(quotient, remainder) = divmod(13, 4)
print(quotient, remainder)
pair = (13, 4)
print(divmod(*pair))
'''),
(2, '''
def findDivisors(n1, n2):
    divisors = ()
    for i in range(1, min(n1, n2) + 1):
        if n1 % i == 0 and n2 % i == 0:
            divisors = divisors + (i,)
    return divisors

divisors = findDivisors(20, 100)
print(divisors)
total = 0
for d in divisors:
    total += d
print(total)
'''),
(2, '''
def my_min(*args):
    return min(args)

def print_all(*args):
    print(args)

print(my_min(4, 5, 6, 10))
print_all('cat', 'dog', 'bird')
print_all()
'''),
(2, '''
for tup in zip(['a', 'b', 'c'], [1, 2, 3, 4]):
    print(tup)
print(list(zip([1, 2], 'xy', [True, False])))
'''),
(2, '''
def count_matches(s, t):
    cnt = 0
    for (a, b) in zip(s, t):
        if a == b:
            cnt += 1
    return cnt

print(count_matches([1, 1, 2, 3, 5], [1, 2, 3, 4, 5]))
print(count_matches([1, 2, 3, 4, 5], [1, 2, 3]))
'''),
(1, '''
for t in enumerate('goat'):
    print(t)
'''),
(2, '''
odd = set([1, 3, 5])
prime = set([2, 3, 5])
print(4 in prime)
print(odd | prime)
print(odd & prime)
print(odd - prime)
print(odd ^ prime)
'''),
(2, '''
z = set([5, 6, 7, 8])
y = set([1, 2, 3, "foo", 1, 5])
k = z & y
j = z | y
m = y - z
z.add(9)
print(k)
print(len(j), len(y))
print("foo" in m, 5 in m)
print(z)
'''),
(1, '''
msku2name = dict()
msku2name['aeinstein'] = 'Albert Einstein'
msku2name['enoether'] = 'Emmy Noether'
msku2name['cshannon'] = 'Claude Shannon'
msku2name['enoether'] = 'Amalie Emmy Noether'
print(msku2name['enoether'])
print(len(msku2name))
print('akolmogorov' in msku2name)
'''),
(2, '''
times_table = dict()
for x in range(1, 13):
    if x not in times_table:
        times_table[x] = dict()
    for y in range(1, 13):
        times_table[x][y] = x * y
print(times_table[7][9])
print(len(times_table), len(times_table[3]))
'''),
(2, '''
d = dict()
animals = ['cat', 'dog', 'bird']
try:
    d[animals] = 1.61803
except TypeError:
    print("TypeError")
d[tuple(animals)] = 1.61803
print(d)
'''),
(3, '''
s = 'goat'
for i in range(len(s)):
    print((i, s[i]), end=" ")
print()
print(list(enumerate(s)) == [(i, s[i]) for i in range(len(s))])
'''),
]),

("sel6", "Lecture 6 · Higher-Order Functions", [
(2, '''
from math import pi, sqrt

def area(r, shape_constant):
    return r * r * shape_constant

def area_square(r):
    return area(r, 1)

def area_circle(r):
    return area(r, pi)

print(area_square(3))
print(round(area_circle(1), 2))
'''),
(2, '''
def summation(n, term):
    total, k = 0, 1
    while k <= n:
        total, k = total + term(k), k + 1
    return total

def identity(k):
    return k

def cube(k):
    return pow(k, 3)

print(summation(5, cube))
print(summation(5, identity))
'''),
(1, '''
def make_adder(n):
    def adder(k):
        return k + n
    return adder

add_three = make_adder(3)
print(add_three(4))
print(make_adder(10)(5))
'''),
(1, '''
square = lambda x: x * x
print(square(4))
add = lambda x, y: x + y
print(add(2, 3))
'''),
(1, '''
odds = filter(lambda x: x % 2 != 0, range(11))
print(list(odds))
'''),
(2, '''
def is_prime(n):
    if n < 2:
        return False
    for d in range(2, n):
        if n % d == 0:
            return False
    return True

primes = filter(is_prime, range(11))
print(list(primes))
'''),
(1, '''
squares = map(lambda x: x ** 2, range(6))
print([i for i in squares])
'''),
(2, '''
import functools
total = functools.reduce(lambda x, y: x + y, range(11))
print(total)
product = functools.reduce(lambda x, y: x * y, [1, 2, 3, 4])
print(product)
'''),
(3, '''
print(round(1.23))
print(round(1.23, 1))
print(round(1.23, 0))
print(round(2.5), round(3.5))
'''),
(2, '''
def sum_naturals(n):
    total, k = 0, 1
    while k <= n:
        total, k = total + k, k + 1
    return total

def sum_cubes(n):
    total, k = 0, 1
    while k <= n:
        total, k = total + pow(k, 3), k + 1
    return total

print(sum_naturals(5), sum_cubes(5))
'''),
(2, '''
print(list(map(lambda x, y: x + y, [1, 2, 3], [10, 20, 30])))
print(list(map(str.upper, ["a", "b"])))
'''),
(2, '''
def make_adder(n):
    return lambda k: n + k

adders = [make_adder(i) for i in range(3)]
print([f(10) for f in adders])
'''),
(3, '''
def compose(f, g):
    return lambda x: f(g(x))

inc = lambda x: x + 1
double = lambda x: x * 2
print(compose(inc, double)(5))
print(compose(double, inc)(5))
'''),
]),

("sel10", "Lecture 10 · File I/O", [
(1, '''
f = open('animals.txt', 'w')
f.write('cat\\n')
f.write('dog\\n')
f.write('bird\\n')
f.close()
f = open('animals.txt', 'r')
for line in f:
    print(line, end='')
f.close()
'''),
(2, '''
f = open('animals.txt', 'w')
print(f.write('cat\\n'))
print(f.write('goat\\n'))
f.close()
'''),
(2, '''
with open('demo.txt', 'w') as f:
    f.write('This is a demo file.\\n')
    f.write('Here is the second line.\\n')

f = open('demo.txt')
print(repr(f.readline()))
print(repr(f.readline()))
print(repr(f.readline()))
f.close()
'''),
(2, '''
with open('thesis.txt', 'w') as f:
    f.write('Python is fun.\\nFiles store data,\\nfor later use.\\n')

myfile = open('thesis.txt')
num_words = 0
for line_of_text in myfile:
    word_list = line_of_text.split()
    num_words += len(word_list)
myfile.close()
print("Total words in file:", num_words)
'''),
(3, '''
with open('data.txt', 'w') as f:
    f.write('a\\nb\\nc\\n')

myfile = open('data.txt')
first = 0
for line in myfile:
    first += 1
second = 0
for line in myfile:
    second += 1
myfile.close()
print(first, second)
'''),
(2, '''
nameHandle = open('characters.txt', 'w')
nameHandle.write('Jerry\\n')
nameHandle.write('Beth\\n')
nameHandle.close()
nameHandle = open('characters.txt', 'a')
nameHandle.write('Rick\\n')
nameHandle.write('Morty\\n')
nameHandle.close()
nameHandle = open('characters.txt', 'r')
for line in nameHandle:
    print(line[:-1])
nameHandle.close()
'''),
(2, '''
x = 23
print('x = %d' % x)
animal = 'unicorn'
print('My pet %s' % animal)
a = 2.718
b = 1.618
print('%.3f divided by %.3f is %.2f' % (a, b, a / b))
'''),
(3, '''
f = open("digits.txt", "w")
f.write("0\\n1\\n2\\n3\\n4\\n5\\n6\\n7\\n8\\n9\\n")
f.close()
f = open("digits.txt", "r")
line = f.readline()
print(f.tell())
f.seek(10)
print(f.readline(), end="")
print(f.tell())
f.close()
'''),
(2, '''
import os
with open('exists_demo.txt', 'w') as f:
    f.write('hi')
print(os.path.exists('exists_demo.txt'))
print(os.path.exists('no_such_file_123.txt'))
print(os.path.isfile('exists_demo.txt'))
'''),
(2, '''
f = open('lines.txt', 'w')
f.writelines(['one\\n', 'two\\n', 'three\\n'])
f.close()
f = open('lines.txt', 'r')
print(f.readlines())
f.close()
'''),
(3, '''
x, y = 2.0, 4.0
try:
    print('%f divided by %f is %f' % (x, y))
except TypeError:
    print('TypeError')
print('%.1f / %.1f = %.2f' % (x, y, x / y))
'''),
(3, '''
f = open('animals.txt', 'w')
try:
    f.read()
except Exception as e:
    print(type(e).__name__)
f.close()
'''),
]),

("sel11", "Lecture 11 · Errors & Exceptions", [
(1, '''
numSuccesses = 5
numFailures = 0
try:
    successFailureRatio = numSuccesses / numFailures
    print('The S/F ratio is', successFailureRatio)
except ZeroDivisionError:
    print('No failures, so the S/F is undefined.')
print('Now here')
'''),
(1, '''
try:
    dividend = 5
    divisor = 0
    division = dividend / divisor
except IOError:
    print("I can't open the file!")
except ZeroDivisionError:
    print("You can't divide by zero!")
'''),
(2, '''
try:
    x = int("42")
except ValueError:
    print("not a number")
else:
    print("ok", x)
finally:
    print("finally runs")
'''),
(2, '''
try:
    x = int("abc")
except ValueError:
    print("not a number")
else:
    print("ok", x)
finally:
    print("finally runs")
'''),
(1, '''
try:
    print("A")
    test = [1, 2, 3]
    test[3]
    print("B")
except IndexError:
    print("C")
print("D")
'''),
(3, '''
def getRatios(vect1, vect2):
    ratios = []
    for index in range(len(vect1)):
        try:
            ratios.append(vect1[index] / vect2[index])
        except ZeroDivisionError:
            ratios.append(float('nan'))
        except:
            raise ValueError('getRatios called with bad arguments')
    return ratios

try:
    print(getRatios([1.0, 2.0, 7.0, 6.0], [1.0, 2.0, 0.0, 3.0]))
    print(getRatios([], []))
    print(getRatios([1.0, 2.0], [3.0]))
except ValueError as msg:
    print(msg)
'''),
(3, '''
def demo_bad_catch():
    try:
        raise ValueError('a hidden bug')
        raise Exception('expected')
    except Exception as error:
        print('caught this error: ' + repr(error))

demo_bad_catch()
'''),
(3, '''
class ValueTooSmallError(Exception):
    pass

class ValueTooLargeError(Exception):
    pass

number = 10
for i_num in [5, 15, 10]:
    try:
        if i_num < number:
            raise ValueTooSmallError
        elif i_num > number:
            raise ValueTooLargeError
        print("Congratulations! You guessed it correctly.")
    except ValueTooSmallError:
        print("This value is too small, try again!")
    except ValueTooLargeError:
        print("This value is too large, try again!")
'''),
(3, '''
try:
    try:
        print(10 / 0)
    except ValueError:
        print("inner")
    print("after inner")
except ArithmeticError:
    print("outer")
print("end")
'''),
(2, '''
for value in ["5", "abc", None]:
    try:
        print(int(value))
    except (ValueError, TypeError) as e:
        print(type(e).__name__)
'''),
(2, '''
def check_age(age):
    if age < 0:
        raise ValueError("age cannot be negative")
    return age

try:
    print(check_age(20))
    print(check_age(-1))
    print(check_age(30))
except ValueError as e:
    print("Error:", e)
'''),
(2, '''
print(issubclass(ZeroDivisionError, ArithmeticError))
print(issubclass(ValueError, Exception))
print(issubclass(Exception, ValueError))
'''),
(3, '''
def f():
    try:
        return "try"
    finally:
        print("finally")

print(f())
'''),
]),

("sel12", "Lecture 12 · Recursion", [
(1, '''
def f(n):
    return n + (n - 1)

def g(n):
    return n + f(n - 1)

print(f(4))
print(g(4))
'''),
(1, '''
def f(n):
    if n == 0:
        return 0
    else:
        return 1 + f(n - 1)

print(f(3))
print(f(0))
'''),
(1, '''
def iterMul(a, b):
    result = 0
    while b > 0:
        result += a
        b -= 1
    return result

def recurMul(a, b):
    if b == 1:
        return a
    else:
        return a + recurMul(a, b - 1)

print(iterMul(3, 4))
print(recurMul(2, 3))
'''),
(2, '''
def split(n):
    return n // 10, n % 10

def sum_digits(n):
    if n < 10:
        return n
    else:
        all_but_last, last = split(n)
        return sum_digits(all_but_last) + last

print(split(123))
print(sum_digits(2013))
'''),
(1, '''
def fact(n):
    if n == 0:
        return 1
    else:
        return n * fact(n - 1)

def fact_iter(n):
    total, k = 1, 1
    while k <= n:
        total, k = total * k, k + 1
    return total

print(fact(5), fact_iter(5))
'''),
(2, '''
def toChars(s):
    s = s.lower()
    ans = ''
    for c in s:
        if c in 'abcdefghijklmnopqrstuvwxyz':
            ans = ans + c
    return ans

def isPal(s):
    if len(s) <= 1:
        return True
    else:
        return s[0] == s[-1] and isPal(s[1:-1])

def isPalindrome(s):
    return isPal(toChars(s))

print(toChars("Able was I"))
print(isPalindrome("Able was I ere I saw Elba"))
print(isPalindrome("Python"))
'''),
(2, '''
def even(n):
    if n == 0:
        return True
    else:
        return odd(n - 1)

def odd(n):
    if n == 0:
        return False
    else:
        return even(n - 1)

print(even(4), even(3), odd(7))
'''),
(2, '''
def fib(n):
    if n == 0:
        return 0
    elif n == 1:
        return 1
    else:
        return fib(n - 2) + fib(n - 1)

print([fib(i) for i in range(8)])
'''),
(3, '''
calls = 0
def fib(n):
    global calls
    calls += 1
    if n < 2:
        return n
    return fib(n - 2) + fib(n - 1)

print(fib(5))
print(calls)
'''),
(1, '''
def countdown(n):
    if n == 0:
        print("Liftoff")
    else:
        print(n)
        countdown(n - 1)

countdown(3)
'''),
(3, '''
def f(n):
    if n == 0:
        return
    print("in", n)
    f(n - 1)
    print("out", n)

f(2)
'''),
(2, '''
def rev(s):
    if len(s) <= 1:
        return s
    return rev(s[1:]) + s[0]

def total(lst):
    if not lst:
        return 0
    return lst[0] + total(lst[1:])

print(rev("abc"))
print(total([1, 2, 3, 4]))
'''),
(3, '''
def power(base, exp):
    if exp == 0:
        return 1
    half = power(base, exp // 2)
    if exp % 2 == 0:
        return half * half
    return base * half * half

print(power(2, 10), power(3, 3))
'''),
]),

("sel13", "Lecture 13 · Classes", [
(1, '''
class Account:
    def __init__(self, account_holder):
        self.balance = 0
        self.holder = account_holder

    def deposit(self, amount):
        self.balance = self.balance + amount
        return self.balance

    def withdraw(self, amount):
        if amount > self.balance:
            return 'Insufficient funds'
        self.balance = self.balance - amount
        return self.balance

a = Account('John')
print(a.holder, a.balance)
print(a.deposit(15))
print(a.withdraw(10))
print(a.withdraw(10))
'''),
(1, '''
class Clown:
    nose = 'big and red'
    def dance():
        return 'No thanks'

print(Clown.nose)
print(Clown.dance())
'''),
(2, '''
class Account:
    def __init__(self, account_holder):
        self.balance = 0
        self.holder = account_holder

a = Account('John')
b = Account('Jack')
c = a
print(a is a)
print(a is not b)
print(c is a)
print(b.holder)
'''),
(2, '''
class Account:
    interest = 0.02
    def __init__(self, account_holder):
        self.balance = 0
        self.holder = account_holder

tom_account = Account('Tom')
jim_account = Account('Jim')
print(tom_account.interest)
print(jim_account.interest)
'''),
(3, '''
class Account:
    interest = 0.02
    def __init__(self, holder):
        self.holder = holder
        self.balance = 0

tom_account = Account('Tom')
jim_account = Account('Jim')
Account.interest = 0.04
print(tom_account.interest, jim_account.interest)
jim_account.interest = 0.08
print(tom_account.interest, jim_account.interest)
Account.interest = 0.05
print(tom_account.interest, jim_account.interest)
'''),
(2, '''
class Account:
    def __init__(self, holder):
        self.holder = holder
        self.balance = 0
    def deposit(self, amount):
        self.balance = self.balance + amount
        return self.balance

tom_account = Account('Tom')
tom_account.deposit(100)
print(getattr(tom_account, 'balance'))
print(hasattr(tom_account, 'deposit'))
print(hasattr(tom_account, 'withdraw'))
'''),
(2, '''
class Account:
    def __init__(self, holder):
        self.holder = holder
        self.balance = 0
    def deposit(self, amount):
        self.balance = self.balance + amount
        return self.balance

tom_account = Account('Tom')
tom_account.deposit(10)
print(Account.deposit(tom_account, 1001))
print(tom_account.deposit(1004))
'''),
(3, '''
class Account:
    def __init__(self, holder):
        self.holder = holder
    def deposit(self, amount):
        return amount

tom_account = Account('Tom')
print(type(Account.deposit).__name__)
print(type(tom_account.deposit).__name__)
'''),
(1, '''
class Account:
    def __init__(self, holder):
        self.holder = holder
        self.balance = 0
    def deposit(self, amount):
        self.balance += amount

a = Account('Ali')
b = Account('Jane')
a.deposit(50)
b.deposit(20)
a.deposit(5)
print(a.holder, a.balance)
print(b.holder, b.balance)
'''),
(2, '''
class Counter:
    count = 0
    def __init__(self):
        Counter.count += 1
        self.id = Counter.count

c1 = Counter()
c2 = Counter()
c3 = Counter()
print(c1.id, c2.id, c3.id)
print(Counter.count)
'''),
(2, '''
class Rectangle:
    def __init__(self, width, height=1):
        self.width = width
        self.height = height
    def area(self):
        return self.width * self.height
    def describe(self):
        return "area = " + str(self.area())

print(Rectangle(3, 4).describe())
print(Rectangle(5).describe())
'''),
(3, '''
class Account:
    interest = 0.02
    def __init__(self, holder):
        self.holder = holder

a = Account('A')
a.interest = 0.1
del a.interest
print(a.interest)
print('interest' in a.__dict__, 'holder' in a.__dict__)
'''),
]),
]
