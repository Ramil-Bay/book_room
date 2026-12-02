import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from '@nestjs/common';

import { RoomsService } from './rooms.service.js';
import { RoomSaveDto } from './dto/requests/room.save-dto.js';
import { RoomUpdateDto } from './dto/requests/room.update-dto.js';
import { RoomDto } from './dto/responses/room.dto.js';

@Controller('rooms')
export class RoomController {
  constructor(private readonly service: RoomsService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createRoomRequest(@Body() roomSaveDto: RoomSaveDto): Promise<RoomDto> {
    return await this.service.createRoom(roomSaveDto);
  }

  @Get('booked')
  async getAllBookedRoomsRequest(): Promise<RoomDto[]> {
    return await this.service.getAllBookedRooms();
  }

  @Get('free')
  async getAllFreeRoomsRequest(): Promise<RoomDto[]> {
    return await this.service.getAllFreeRooms();
  }

  @Put(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async updateRoomRequest(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateRoom: RoomUpdateDto,
  ): Promise<void> {
    await this.service.updateRoom(id, updateRoom);
  }

  @Put(':id/restore')
  @HttpCode(HttpStatus.NO_CONTENT)
  async bookRoomRequest(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<void> {
    await this.service.bookRoom(id);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async freeRoomRequest(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<void> {
    await this.service.freeRoom(id);
  }

}
