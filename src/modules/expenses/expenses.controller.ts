import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from "@nestjs/common";
import { ExpensesService } from "./expenses.service";
import { CreateExpenseDto } from "./dto/create-expense.dto";
import { UpdateExpenseDto } from "./dto/update-expense.dto";
import { ExpenseFilterDto } from "./dto/expense-filter.dto";
import { ApiTags, ApiOperation, ApiResponse } from "@nestjs/swagger";
import { Expense } from "../../database/models/expense.model";

@ApiTags("Expenses")
@Controller("expenses")
export class ExpensesController {
  constructor(private readonly expensesService: ExpensesService) {}

  @Post()
  @ApiOperation({ summary: "Create a new expense" })
  @ApiResponse({ status: 201, description: "The expense has been successfully created." })
  create(@Body() createExpenseDto: CreateExpenseDto) {
    return this.expensesService.create(createExpenseDto);
  }

  @Get('analytics')
  @ApiOperation({ summary: "Get aggregated analytics for expenses" })
  @ApiResponse({ status: 200, description: "Return the aggregated metrics." })
  getAnalytics(@Query() filterDto: ExpenseFilterDto) {
    return this.expensesService.getAnalytics(filterDto);
  }

  @Get()
  @ApiOperation({ summary: "Get all expenses (with pagination and filters)" })
  @ApiResponse({ status: 200, description: "Return paginated expenses." })
  findAll(@Query() filterDto: ExpenseFilterDto) {
    return this.expensesService.findAll(filterDto);
  }

  @Get(":id")
  @ApiOperation({ summary: "Get an expense by id" })
  @ApiResponse({ status: 200, description: "Return the expense." })
  @ApiResponse({ status: 404, description: "Expense not found." })
  findOne(@Param("id") id: string) {
    return this.expensesService.findOne(id);
  }

  @Patch(":id")
  @ApiOperation({ summary: "Update an expense by id" })
  @ApiResponse({ status: 200, description: "The expense has been successfully updated." })
  @ApiResponse({ status: 404, description: "Expense not found." })
  update(@Param("id") id: string, @Body() updateExpenseDto: UpdateExpenseDto) {
    return this.expensesService.update(id, updateExpenseDto);
  }

  @Delete(":id")
  @ApiOperation({ summary: "Delete an expense by id" })
  @ApiResponse({ status: 200, description: "The expense has been successfully deleted." })
  @ApiResponse({ status: 404, description: "Expense not found." })
  remove(@Param("id") id: string) {
    return this.expensesService.remove(id);
  }
}
