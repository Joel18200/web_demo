import { Astronaut } from "./astronaut.js";
import { Cargo } from "./cargo.js";
import  { Rocket } from "./rocket.js";


// Create Rocket
const rocket = new Rocket("Falcon 9", 500);

// Create Astronauts
const astronaut1 = new Astronaut(75, "Joel");
const astronaut2 = new Astronaut(80, "Alex");

// Create Cargo
const cargo1 = new Cargo(100, "Food");
const cargo2 = new Cargo(150, "Equipment");

// Add items
console.log(rocket.addAstronaut(astronaut1));
console.log(rocket.addAstronaut(astronaut2));

console.log(rocket.addCargo(cargo1));
console.log(rocket.addCargo(cargo2));

// Display details
console.log("Current Mass:", rocket.currentMassKg());