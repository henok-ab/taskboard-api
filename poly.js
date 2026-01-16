class User {
  access() {
    console.log("User access");
  }
}

class Admin extends User {
  access() {
    console.log("Admin access");
  }
}

const people = [new User(), new Admin()];
people.forEach(p => p.access());
// This demonstrates polymorphism where the access method behaves differently based on the object type.