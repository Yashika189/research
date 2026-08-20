import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model, FilterQuery, Types } from "mongoose";
import { Expense, ExpenseDocument } from "../../database/models/expense.model";
import { CreateExpenseDto } from "./dto/create-expense.dto";
import { UpdateExpenseDto } from "./dto/update-expense.dto";
import { ExpenseFilterDto } from "./dto/expense-filter.dto";

@Injectable()
export class ExpensesService {
  constructor(
    @InjectModel(Expense.name) private readonly expenseModel: Model<ExpenseDocument>
  ) {}

  async create(createExpenseDto: CreateExpenseDto): Promise<Expense> {
    const createdExpense = new this.expenseModel(createExpenseDto);
    return createdExpense.save();
  }

  async findAll(filterDto: ExpenseFilterDto) {
    const { page = 1, limit = 10, search, sortBy = 'date', sortOrder = 'DESC', minAmount, maxAmount, startDate, endDate, categoryId, tags } = filterDto;
    
    const query = this.buildMatchQuery(filterDto);

    const sortObj: any = { [sortBy]: sortOrder === 'ASC' ? 1 : -1 };
    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.expenseModel.find(query).populate('categoryId').sort(sortObj).skip(skip).limit(limit).exec(),
      this.expenseModel.countDocuments(query).exec()
    ]);

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    };
  }

  private buildMatchQuery(filterDto: ExpenseFilterDto): FilterQuery<ExpenseDocument> {
    const { search, minAmount, maxAmount, startDate, endDate, categoryId, tags } = filterDto;
    const query: FilterQuery<ExpenseDocument> = {};

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { 'merchant.name': { $regex: search, $options: 'i' } },
      ];
    }

    if (minAmount !== undefined || maxAmount !== undefined) {
      query.amount = {};
      if (minAmount !== undefined) query.amount.$gte = minAmount;
      if (maxAmount !== undefined) query.amount.$lte = maxAmount;
    }

    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }

    if (categoryId) {
      const categories = categoryId.split(',').map(c => new Types.ObjectId(c.trim()));
      query.categoryId = { $in: categories };
    }

    if (tags) {
      const tagsArray = tags.split(',').map(t => t.trim());
      query.tags = { $in: tagsArray };
    }
    return query;
  }

  async getAnalytics(filterDto: ExpenseFilterDto) {
    const matchQuery = this.buildMatchQuery(filterDto);

    return this.expenseModel.aggregate([
      { $match: matchQuery },
      {
        $lookup: {
          from: 'categories',
          localField: 'categoryId',
          foreignField: '_id',
          as: 'categoryDetails'
        }
      },
      { $unwind: { path: '$categoryDetails', preserveNullAndEmptyArrays: true } },
      {
        $facet: {
          overview: [
            {
              $group: {
                _id: null,
                totalCount: { $sum: 1 },
                totalAmount: { $sum: '$amount' }
              }
            }
          ],
          byCategory: [
            {
              $group: {
                _id: '$categoryDetails.name',
                totalAmount: { $sum: '$amount' },
                count: { $sum: 1 }
              }
            },
            { $sort: { totalAmount: -1 } }
          ],
          monthlyTrend: [
            {
              $group: {
                _id: { $dateToString: { format: "%Y-%m", date: "$date" } },
                totalAmount: { $sum: "$amount" }
              }
            },
            { $sort: { _id: 1 } }
          ]
        }
      }
    ]).exec();
  }

  async findOne(id: string): Promise<Expense> {
    const expense = await this.expenseModel.findById(id).exec();
    if (!expense) {
      throw new NotFoundException(`Expense with id ${id} not found`);
    }
    return expense;
  }

  async update(id: string, updateExpenseDto: UpdateExpenseDto): Promise<Expense> {
    const existingExpense = await this.expenseModel
      .findByIdAndUpdate(id, updateExpenseDto, { new: true })
      .exec();
      
    if (!existingExpense) {
      throw new NotFoundException(`Expense with id ${id} not found`);
    }
    return existingExpense;
  }

  async remove(id: string): Promise<Expense> {
    const deletedExpense = await this.expenseModel.findByIdAndDelete(id).exec();
    if (!deletedExpense) {
      throw new NotFoundException(`Expense with id ${id} not found`);
    }
    return deletedExpense;
  }
}
