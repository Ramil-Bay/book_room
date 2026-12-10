import {
  IsBoolean,
  IsEnum,
  IsInt,
  IsNumber,
  Min,
  Validate,
} from 'class-validator';

import { ROOM_TYPE } from '../../enums/type.enum.js';
import { RoomPriceByTypeValidator } from '../../validation/room-price.validator.js';

export class RoomSaveDto {
  @IsInt({
    message: 'Room number must be a whole number',
  })
  @Min(1, {
    message: 'Room number must be greater than 0',
  })
  number: number;

  @IsBoolean({
    message: 'Please specify whether the room is booked',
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

  @Min(1, {
    message: 'Number of rooms must be greater than 0',
  })
  numberOfRooms: number;

  @IsEnum(ROOM_TYPE, {
    message: 'Type must be STANDARD, PREMIUM or LUX',
  })
  type: ROOM_TYPE;
}
