interface ICar {
  model: string;
  year: number;
  readonly description: string;
}

//  Create base class
abstract class Car implements ICar {
  constructor(
    public model: string,
    public year: number,
    protected price: number,
  ) {}

  get description(): string {
    return `this car ${this.model} is ${this.year} and it costs ${this.price} $`;
  }
}
// type of Car 1
class BMW extends Car {
  constructor() {
    super("BMW", 2020, 23000);
  }
}

const bmw = new BMW();
console.log(bmw.description);

//type of Car 2

class Reno extends Car {
  constructor() {
    super("Reno", 2016, 6000);
  }
}

const reno = new Reno();
console.log(reno.description);

//type of Car 3

class Nisan extends Car {
  constructor() {
    super("Nisan", 2019, 8000);
  }
}
const nisan = new Nisan();
console.log(nisan.description);
