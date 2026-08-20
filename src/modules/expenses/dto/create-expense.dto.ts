import { IsString, IsNumber, IsOptional, IsDateString, IsNotEmpty, IsArray, IsMongoId } from "class-validator";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class CreateExpenseDto {
  @ApiProperty({ example: "Groceries", description: "The title of the expense" })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ example: 45.5, description: "The amount of the expense" })
  @IsNumber()
  @IsNotEmpty()
  amount: number;

  @ApiProperty({ example: "60b9b3b3b3b3b3b3b3b3b3b3", description: "The ID of the category" })
  @IsMongoId()
  @IsNotEmpty()
  categoryId: string;

  @ApiPropertyOptional({ example: "2026-08-20T10:00:00Z", description: "The date of the expense" })
  @IsOptional()
  @IsDateString()
  date?: string;

  @ApiPropertyOptional({ example: "Bought some vegetables and fruits", description: "Additional details about the expense" })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ example: ["food", "groceries"], description: "Tags associated with the expense" })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[];

  @ApiPropertyOptional({
    example: { name: "Trader Joe's", location: "New York" },
    description: "Merchant details"
  })
  @IsOptional()
  merchant?: {
    name: string;
    location?: string;
  };
}
