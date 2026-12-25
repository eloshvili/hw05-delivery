### 1. პატარა შეკვეთა
```js
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;
```
Order: 42, Distance: 6 km, Member: false -> Paid delivery (6), Total to pay: 48

### 2. წევრი
```js
const orderTotal = 42;
const distanceKm = 6;
const isMember = true;
```
Order: 42, Distance: 6 km, Member: true -> Free delivery (0), Total to pay: 42

### 3. დიდი შეკვეთა
```js
const orderTotal = 60;
const distanceKm = 6;
const isMember = false;
```
Order: 60, Distance: 6 km, Member: false -> Free delivery (0), Total to pay: 60

### შეცდომის ტიპი და გასწორება
console.log-ში სისწრაფეში ცვლადის სახელი ამერია
${totalToPay} ---- ${totalPay}

შეცდომის ტიპის და შეცდომის ხაზის პოვნის შემდეგ მარტივად გავასწორე
ReferenceError: totalPay is not defined
delivery.js:31:125
