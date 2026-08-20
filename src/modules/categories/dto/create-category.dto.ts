import { IsString, IsNumber, IsOptional, IsNotEmpty } from "class-validator";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class CreateCategoryDto {
  @ApiProperty({ example: "Food", description: "The name of the category" })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiPropertyOptional({ example: "Expenses for dining and groceries", description: "Description of the category" })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ example: 500, description: "Monthly budget for this category" })
  @IsOptional()
  @IsNumber()
  monthlyBudget?: number;
}
