export class Rocket {
    name;
    totalCapacityKg;
    cargoItems = [];
    astronauts = [];
    constructor(name, totalCapacityKg) {
        this.name = name;
        this.totalCapacityKg = totalCapacityKg;
    }
    sumMass(items) {
        let total = 0;
        for (let item of items) {
            total = total + item.massKg;
        }
        return total;
    }
    currentMassKg() {
        let allItems = [];
        for (let astronaut of this.astronauts) {
            allItems.push(astronaut);
        }
        for (let cargo of this.cargoItems) {
            allItems.push(cargo);
        }
        return this.sumMass(allItems);
    }
    canAdd(item) {
        return this.currentMassKg() + item.massKg <= this.totalCapacityKg;
    }
    addCargo(cargo) {
        if (this.canAdd(cargo)) {
            this.cargoItems.push(cargo);
            return true;
        }
        return false;
    }
    addAstronaut(astronaut) {
        if (this.canAdd(astronaut)) {
            this.astronauts.push(astronaut);
            return true;
        }
        return false;
    }
}
