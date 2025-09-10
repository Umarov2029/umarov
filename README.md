## 📚 JavaScript: Conditions, Loops & Functions
##### Добро пожаловать в краткое руководство по основам JavaScript! Здесь вы узнаете, как управлять логикой программы с помощью условий, циклов и функций.


##  1. 🔀 Условные операторы (Conditions)
##### Условные конструкции позволяют выполнять код в зависимости от логических условий.
### 📌 Виды Conditions:

#### <li>if(else if, else)</li>
#### <li>Ternary Operator</li>
#### <li>Switch Case</li>

## 1.if(else if, else)
### 🔹 Что такое if / else if / else?
##### Эта конструкция позволяет выполнять разные блоки кода в зависимости от разных условий.

### 📌 Синтаксис:
 ```Js
 if (условие1) {
  // выполняется, если условие1 истинно
} else if (условие2) {
  // выполняется, если условие1 ложно, но условие2 истинно
} else {
  // выполняется, если все условия выше ложны
}
```

## 2.Ternary Operator
##### Он состоит из трёх частей:

##### 1.Условие (перед `?` )

##### 2.Что вернуть, если условие истинно ( `:` )

##### 3.Что вернуть, если условие ложно

### 📌 Синтаксис:

```js
let score = 85;
let grade = score >= 90 ? "A" :
            score >= 80 ? "B" :
            score >= 70 ? "C" : "F";
console.log(grade); // B
```

## 3.Switch Case

#### 🔀 Что такое switch...case?
##### switch проверяет значение выражения и выполняет код, соответствующий первому совпавшему case. Если ни один case не совпадает — выполняется default.

```js
let day = 3;

switch (day) {
  case 1:
    console.log("Понедельник");
    break;
  case 2:
    console.log("Вторник");
    break;
  case 3:
    console.log("Среда");
    break;
  case 4:
    console.log("Четверг");
    break;
  case 5:
    console.log("Пятница");
    break;
  default:
    console.log("Выходной");
}
```


## 2.Loop (Циклы)

### 🔁 Основные типы циклов
|Тип цикла|Описание|
|---|---|
|`for`|Используется, когда известно количество повторений|
|`while`|Повторяет, пока условие истинно|
|`do...while`|Гарантирует хотя бы одно выполнение перед проверкой условия|

## 1.for


### 🍎 Пример с массивом
```js

const fruits = ["apple", "banana", "cherry"];
for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}

```
### 🔹 Этот код выведет:
```

apple
banana
cherry
```

## 2.While

### 🔁 Цикл while в JavaScript
##### Цикл while выполняет блок кода до тех пор, пока условие остаётся истинным.

### ✅ Пример:
```js
let n = 0;
while (n < 3) {
  console.log("n равно " + n);
  n++;
}
```
### 🔹 Этот код выведет:
```js brauzer
n равно 0
n равно 1
n равно 2

```

## 3.  do...while

### 🔁 Синтаксис do...while
```js

do {
  // код, который выполнится хотя бы один раз
} while (условие);

```
#### 📌 В отличие от обычного while, здесь условие проверяется после выполнения тела цикла.
---
### ✅ Простой пример

```js
let i = 0;
do {
  console.log("Итерация №" + i);
  i++;
} while (i < 3);
```
#### 🔹 Вывод:
```js brauzer
Итерация №0
Итерация №1
Итерация №2
```
# 3.Function

### 1.Function DeClaration
### 2.Function eXPRESSION:
### 1.Anonymous
### 2.arrow
## 3.Immediately InvokedFunction Expression (IIFE)

## 1.Function DeClaration

### 🔹 Что такое Function Declaration?
##### Function Declaration — это способ объявить именованную функцию с помощью ключевого слова function. Такая функция доступна во всей области видимости, даже до её объявления, благодаря механизму hoisting (подъём переменных).

### 📌 Синтаксис:

```js
function имяФункции(параметры) {
  // тело функции
}
```
### ✅ Пример:
```js
function greet(name) {
  return "Привет, " + name + "!";
}

console.log(greet("Али")); // Привет, Али!
```
### 🔁 Особенности:
##### <li>Именованная функция — имя используется для вызова и отладки.</li>

##### <li>Hoisting — можно вызвать функцию до её объявления:</li>


## 2.Function eXPRESSION:Anonymous & arrow

### 🔹 1. Анонимная функция (Anonymous Function)
##### Анонимная функция — это функция без имени, которую обычно присваивают переменной или используют как аргумент.

### 📌 Синтаксис:
```js
const sayHello = function() {
  console.log("Привет!");
};
sayHello(); // Привет!
```
#### 🔸 Используется часто в:
###### <li>Колбэках (setTimeout, addEventListener)</li>
###### <li>IIFE (немедленно вызываемые функции)</li>
###### <li>Внутри других функций</li>


### 1.Arrow

```js
let arrow = (num1, num2) => {
  return num1 + num2;
};

console.log(arrow(2, 3)); // 5
```
### 2.Anonymous
```js
let anonym = function(str) {
  return str;
};

console.log(anonym("Hello World")); // Hello World
```





