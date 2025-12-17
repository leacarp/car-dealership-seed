import { v4 as uuid } from 'uuid';
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { Car } from './interfaces/car.interface';
import { CreateCarDto, UpdateCarDto } from './dtos';

@Injectable()
export class CarsService {
  private cars: Car[] = [];

  findAll() {
    return this.cars;
  }

  findOneById(id: string) {
    const cars = this.cars.find((car) => car.id === id);
    if (!cars)
      throw new NotFoundException(`Car with id: ${id} not found or not exists`);
    return cars;
  }

  createCar(createCarDto: CreateCarDto) {
    const car: Car = {
      id: uuid(),
      brand: createCarDto.brand,
      model: createCarDto.model,
    };
    this.cars.push(car);
    return car;
  }

  updateCar(id: string, updateCarDto: UpdateCarDto) {
    let carDB = this.findOneById(id);

    if (updateCarDto.id && updateCarDto.id !== id)
      throw new BadRequestException(`The ID ${id} is invalid or not exists`);

    this.cars = this.cars.map((car) => {
      if (car.id === id) {
        carDB = { ...carDB, ...updateCarDto, id };
        return carDB;
      }

      return car;
    });

    return carDB;
  }

  deleteCar(id: string) {
    const index = this.cars.findIndex((car) => car.id === id);
    if (index === -1) {
      throw new BadRequestException(`The car with ID ${id} was not found.`);
    }
    this.cars.splice(index, 1);
  }

  fillCarsWithSeedData(cars: Car[]) {
    this.cars = cars;
  }
}
