import { IsBoolean, IsInt, IsNumber, Min, Validate } from 'class-validator';
import { RoomPriceByTypeValidator } from '../../validation/room-price.validator.js';

export class RoomUpdateDto {
  @IsInt({
    message: 'Room number must be a whole number',
  })
  @Min(1, {
    message: 'Room number must be greater than 0',
  })
  number: number;

  @IsBoolean({
    message: 'isBooked must be true or false',
  })
  isBooked: boolean;

  @Validate(RoomPriceByTypeValidator)
  @IsNumber(
    {},
    {
      message: 'Price per night must be a valid number',
    },
  )
  @Min(1, {
    message: 'Price per night must be greater than 0',
  })
  pricePerNight: number;
}
