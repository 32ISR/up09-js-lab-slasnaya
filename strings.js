sentence = "  javascript — это просто!  "
trimmed = sentence.trim()
console.log(trimmed[0].toUpperCase() + trimmed.slice(1))

lastName = "Сласная"
Name = "Арина"
group = "ИСР-32"
avg = 4.75
console.log(`Студент ${lastName} ${Name}, группа ${group}, средний балл: ${avg}`)

date = "2025-03-15".split("-")
console.log(`${date[2]}.${date[1]}.${date[0]}`)

text = "Node.js разработчик"
console.log(text.startsWith("Node"))   
console.log(text.endsWith("разработчик"))

check = 42
console.log(String(check).padStart(8, "0"))

