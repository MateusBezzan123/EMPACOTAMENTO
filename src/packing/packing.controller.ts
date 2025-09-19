import { Controller, Post, Body, HttpStatus } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { PackingService } from './packing.service';
import { CreatePackingDto } from './dto/create-packing.dto';
import { PackingResponseDto } from './dto/packing-response.dto';

@ApiTags('packing')
@Controller('packing')
export class PackingController {
  constructor(private readonly packingService: PackingService) {}

  @Post()
  @ApiOperation({ summary: 'Process orders and determine optimal packaging' })
  @ApiResponse({ 
    status: HttpStatus.OK, 
    description: 'Orders processed successfully',
    type: PackingResponseDto
  })
  @ApiResponse({ 
    status: HttpStatus.BAD_REQUEST, 
    description: 'Invalid input data' 
  })
  create(@Body() createPackingDto: CreatePackingDto): PackingResponseDto {
    return this.packingService.processPacking(createPackingDto);
  }
}