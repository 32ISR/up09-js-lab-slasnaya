book = {
title: "Мастер и Маргарита",
author: "Булгаков М.А.",
year: 1967,
pages: 480,
available: true,
info() {
    return `«${this.title}», ${this.author}, ${this.year} г., ${this.pages} стр.`}
}
console.log(book.info())

let { title, author, rating = 0 } = book 
console.log(title, author, rating)

students = [
{ name: "Анна", grade: 4.8, passed: true },
{ name: "Борис", grade: 2.9, passed: false },
{ name: "Вера", grade: 3.5, passed: true },
{ name: "Григорий", grade: 4.1, passed: true },
{ name: "Дарья", grade: 2.5, passed: false },
]

passedNames = students.filter(s => s.passed).map(s => s.name)
console.log(passedNames)

top = students.find(s => s.grade > 4.5)
console.log(top)

groupAvg = students.reduce((acc, s) => acc + s.grade, 0) / students.length
console.log(groupAvg.toFixed(2))

function mergeUsers(user1, user2) {
return { ...user1, ...user2 }
}
u1 = { name: "Иван", age: 20, city: "Казань" }
u2 = { name: "Иван Петров", email: "ivan@mail.ru", city: "Москва" }
console.log(mergeUsers(u1, u2))

function countByField(arr, field) {
return arr.reduce((counter, item) => {
    key = item[field]
    counter[key] = (counter[key] || 0) + 1
    return counter
}, {})
}

console.log(countByField(students, "passed"))