const User: { name: string; age: number } = {
  name: "KIM",
  age: 22,
};

type Person = {
  name: string;
  age: number;
  email?: string;
};
const person1: Person = { name: "LEE", age: 22 };
const person3: Person = { name: "JAE", age: 28, email: "abc234@iav.com" };

const printPerson = (per: Person) => {
  return `name:${per.name} , age:${per.age}`;
};
const person2 = printPerson({ name: "KAE", age: 25 });

//*******************************************************************
type MyType = string | number;
function exampleFunction(value: MyType): void {
  if (typeof value === "string") {
    console.log(value.toUpperCase());
  } else {
    console.log(value.toFixed(2));
  }
}
exampleFunction("hello");
exampleFunction(2);

//*******************************************************************
class Dog {
  bark(): void {
    console.log("Woff");
  }
}
class Cat {
  meow(): void {
    console.log("Meow");
  }
}
function animalSound(animal: Dog | Cat): void {
  if (animal instanceof Dog) {
    animal.bark();
  } else {
    animal.meow();
  }
}
const myDog = new Dog();
const myCat = new Cat();
animalSound(myDog);
animalSound(myCat);

//*******************************************************************
type Employee = {
  id: number;
  name: string;
};
type Manager = {
  department: string;
  role: string;
};
type ManagerWithEmployeeInfo = Employee & Manager;
const manager: ManagerWithEmployeeInfo = {
  id: 31002,
  name: "John",
  department: "Enginnering",
  role: "Team Lead",
};
console.log(manager.id);
console.log(manager.name);
console.log(manager.department);
console.log(manager.role);
