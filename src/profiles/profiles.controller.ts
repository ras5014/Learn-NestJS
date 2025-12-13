import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { CreateProfileDto } from './dto/create-profile.dto';

@Controller('profiles')
export class ProfilesController {
  // GET /profiles
  @Get()
  findAll(@Query('location') location: string): any[] {
    return [{ location }];
  }

  // GET /profiles/:id
  @Get(':id')
  findOne(@Param('id') id: string): any {
    return { id };
  }

  // POST /profiles
  @Post()
  create(@Body() createProfileDto: CreateProfileDto): any {
    return {
      name: createProfileDto.name,
      description: createProfileDto.description,
    };
  }
}
