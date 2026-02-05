//泛型Generics-------------------------------------
// function uniqueDataTypes<T>(item: T, defaultValue: T): [T, T] {
//   return [item, defaultValue];
// }
// console.log(uniqueDataTypes<String>("fd", "23"));
// console.log(uniqueDataTypes<Number>(34, 12));

// interface Dog {
//   name: string;
//   breed: string;
// }
// const dog1 = uniqueDataTypes<Dog>(
//   { name: "gas", breed: "fsdf" },
//   { name: "sfa1", breed: "erws" },
// );
// console.log(dog1);

//**************************************************
//obj是物件，鍵key要字串，值value要符合T
// function getRandomKeyValuePair<T>(obj: { [key: string]: T }): {
//   //回傳型別是物件 key要字串 value要符合T
//   key: string;
//   value: T;
// } {
//   const keys = Object.keys(obj);
//   const randKey = keys[Math.floor(Math.random() * keys.length)];
//   return { key: randKey, value: obj[randKey] };
// }
// const stringObject = { a: "apple", b: "banana", c: "cherry" };
// const randomStringPair = getRandomKeyValuePair<string>(stringObject);
// console.log(randomStringPair);
// const numberObject = { one: 243, two: 53, three: 12 };
// const randomNumberPair = getRandomKeyValuePair<number>(numberObject);
// console.log(randomNumberPair);

//**************************************************
// //array是一個T型陣列
// //condition是函數 參數item是T型 回傳是布林值
// //filterArray最終回傳T型陣列
// function filterArray<T>(array: T[], condition: (item: T) => boolean): T[] {
//   return array.filter((item) => condition(item));
// }
// const numberArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// //array: numberArray, condition: (num)=>num % 2 ===0
// //evenNumber回傳經過condition函數處理後的資料
// const evenNumber = filterArray<number>(numberArray, (num) => num % 2 === 0);
// console.log(evenNumber);

// const stringArray = ["apple", "banana", "cherry", "date"];
// const shortWords = filterArray<string>(stringArray, (word) => word.length < 6);
// console.log(shortWords);

// interface Fruit {
//   name: string;
//   color: string;
// }
// const fruitArray: Fruit[] = [
//   { name: "Apple", color: "red" },
//   { name: "Banana", color: "yellow" },
//   { name: "Cherry", color: "red" },
// ];
// const redFruits = filterArray<Fruit>(
//   fruitArray,
//   (fruit) => fruit.color === "red",
// );
// console.log(redFruits);

//**************************************************
// function reversePair<T, U>(value1: T, value2: U): [U, T] {
//   return [value2, value1];
// }
// const reversedPair = reversePair("hello", 20);
// console.log(reversedPair);

//**************************************************
// class Box<T> {
//   private content: T;
//   constructor(initialContent: T) {
//     this.content = initialContent;
//   }
//   getContent(): T {
//     return this.content;
//   }
//   setContent(newContent: T): void {
//     this.content = newContent;
//   }
// }
// const stringBox = new Box<String>("hello ts");
// console.log(stringBox.getContent());
// stringBox.setContent("new Context");
// console.log(stringBox.getContent());

// const numberBox = new Box<number>(20);
// console.log(numberBox.getContent());
// numberBox.setContent(100);
// console.log(numberBox.getContent());
