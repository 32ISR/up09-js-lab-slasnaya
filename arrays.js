grad = [4, 5, 3, 5, 2, 4, 5, 3]
average = grad.reduce((acc, g) => acc + g, 0) / grad.length
console.log(average.toFixed(2))

good = grad.filter(g => g > 3)
labels = good.map(g => `Оценка: ${g}`)
console.log(good)
console.log(labels)

fruits = ["банан", "яблоко", "вишня", "абрикос", "груша"]
sort = fruits.sort()
console.log(sort.join(", "))

products = [
{ name: "Ноутбук", price: 75000 },
{ name: "Мышь", price: 1500 },
{ name: "Монитор", price: 32000 },
{ name: "Клавиатура", price: 3500 },
{ name: "Наушники", price: 8000 }
]

sorts = products.filter(p => p.price < 10000)
console.log(sorts)

names = products.map(p => p.name)
console.log(names)

total = products.reduce((num, p) => num + p.price, 0)
console.log(`Суммарная стоимость: ${total} ₽`)

nums = [12, 45, 7, 33, 18]
console.log(nums.some(n => n > 40))
console.log(nums.every(n => n > 5))