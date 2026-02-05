//介面Interface------------------------------------
// interface Computer {
//   name: string;
//   ram: number;
//   hdd: number;
// }
// const computerExample: Computer = {
//   name: "i7",
//   ram: 8,
//   hdd: 100,
// };
// console.log(computerExample); // { name: 'i7', ram: 8, hdd: 100 }
// //*********************
// interface Movie {
//   readonly name: string;
//   ratings: number;
//   genra?: string;
// }
// const movie1: Movie = {
//   name: "Star Wars",
//   ratings: 8.9,
//   genra: "Action",
// };
// console.log(movie1); // { name: 'Star Wars', ratings: 8.9, genra: 'Action' }
// //*********************
// interface MathOperation {
//   (x: number, y: number): number; //Callable Interface可呼叫介面
// }
// const add: MathOperation = (a, b) => a + b;
// const subtract: MathOperation = (a, b) => a - b;
// console.log(add(3, 7)); // 10
// console.log(subtract(5, 7)); // -2
// //*********************
// interface Person {
//   first: string;
//   last: string;
//   age: number;
//   hello(): void;
// }
// function greet(person: Person) {
//   console.log(`hello ${person.first} ${person.last}`);
//   person.hello();
// }
// const john: Person = {
//   first: "John",
//   last: "Doe",
//   age: 34,
//   hello() {
//     console.log("hi");
//   },
// };
// greet(john);
// //*********************
// interface Song {
//   name: string;
//   singer: string;
//   printSongInfo(name: string, singer: string): string;
// }
// const song1: Song = {
//   name: "nature",
//   singer: "FAT",
//   printSongInfo: (name, singer) => {
//     return `Song: ${name}, Singer: ${singer}`;
//   },
// };
// console.log(song1.printSongInfo("nature", "FAT"));
// //*********************
// interface MovieDetails {
//   readonly name: string;
//   ratings: number;
//   printMovieInfo(name: string, price: number, ratings: number): string | number;
// }
// interface MovieGenra extends MovieDetails {
//   genra: string;
// }
// const movie1: MovieGenra = {
//   name: "Star Wars",
//   genra: "Action",
//   ratings: 6.4,
//   printMovieInfo(
//     name: string,
//     price: number,
//     ratings: number,
//   ): string | number {
//     return `Movie name: ${name} Price: ${price} Ratings: ${ratings}`;
//   },
// };
// console.log(movie1.printMovieInfo("John Wick", 100, 7.2));
// //*********************
// interface Vehicle {
//   start(): void;
//   stop(): void;
// }
// class Car implements Vehicle {
//   start(): void {
//     console.log("car is staring");
//   }
//   stop(): void {
//     console.log("car is stopped");
//   }
// }
// const myCar = new Car();
// myCar.start();
// myCar.stop();
// //*********************
// interface Car {
//   brand: string;
//   start(): void;
// }
// interface Car {
//   model: string;
//   stop(): void;
// }
// const myCar: Car = {
//   brand: "BMW",
//   start(): void {
//     console.log("start");
//   },
//   model: "M3",
//   stop(): void {
//     console.log("stop");
//   },
// };
