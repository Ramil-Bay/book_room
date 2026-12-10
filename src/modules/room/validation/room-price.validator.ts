import {
  ValidatorConstraintInterface,
  ValidatorConstraint,
  ValidationArguments,
} from 'class-validator';

import { RoomSaveDto } from '../dto/requests/room.save-dto.js';
import { ROOM_TYPE } from '../enums/type.enum.js';

@ValidatorConstraint({ name: 'isValidRoomPrice' })
export class RoomPriceByTypeValidator implements ValidatorConstraintInterface {
  validate(pricePerNight: number, args: ValidationArguments): boolean {
    const room = args.object as RoomSaveDto;

    switch (room.type) {
    case ROOM_TYPE.STANDARD:
      return pricePerNight >= 100;

    case ROOM_TYPE.PREMIUM:
      return pricePerNight >= 300;

    case ROOM_TYPE.LUX:
      return pricePerNight >= 500;

    default:
      return false;
  }
}

  defaultMessage(): string {
    return 'Price is too low for selected room type';
  }
}
