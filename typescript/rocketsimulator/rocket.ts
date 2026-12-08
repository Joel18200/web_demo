import type { Payload } from "./payload.js";
import { Cargo } from "./cargo.js";
import { Astronaut } from "./astronaut.js";

export class Rocket{
    name: string;
    totalCapacityKg: number;
    cargoItems: Cargo[]=[];
    astronauts: Astronaut[]=[];

    constructor(name:string, totalCapacityKg:number){
        this.name=name;
        this.totalCapacityKg = totalCapacityKg;
    }

    sumMass(items:Payload[]):number{
        let total = 0;
        for(let item of items){
            total=total+item.massKg;
        }
        return total;
    }
    currentMassKg(): number {
        let allItems: Payload[] = [];
        for (let astronaut of this.astronauts) {
            allItems.push(astronaut);
        }
        for (let cargo of this.cargoItems) {
            allItems.push(cargo);
        }
        return this.sumMass(allItems);
    }
    canAdd(item:Payload):boolean{

        return this.currentMassKg() + item.massKg <= this.totalCapacityKg;
    }
    addCargo(cargo: Cargo): boolean {
        if(this.canAdd(cargo)){
            this.cargoItems.push(cargo);
            return true;
        }
        return false;
    }
    addAstronaut(astronaut: Astronaut): boolean{
        if(this.canAdd(astronaut)){
            this.astronauts.push(astronaut);
            return true;
        }
        return false;
    }

}