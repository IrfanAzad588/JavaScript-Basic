// Classes***************
console.log("*****Classes*****");

class User_2 {
  constructor(name, role) {
    // `this` refers to the new object created with `new User_2(...)`.
    this.name = name;
    this.role = role;
  }
  intro() {
    return `${this.name} is a ${this.role}`;
  }
}

const user_2 = new User_2("Irfan", "Developer");
console.log(user_2.intro());

// Inheritance***************
console.log("*****Inheritance*****");

class Person {
  constructor(name) {
    this.name = name;
  }

  callName() {
    return `Hi, ${this.name}!`;
  }
}

class Developer extends Person {
  // `extends` gives Developer access to Person's properties and methods.
  currentState() {
    return `You Are Learning JavaScript!`;
  }
}

const developer = new Developer("Irfan");
console.log(developer.callName());
console.log(developer.currentState());
