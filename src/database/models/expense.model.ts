import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document, Types } from "mongoose";

export type ExpenseDocument = Expense & Document;

@Schema({ timestamps: true })
export class Expense {
  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  amount: number;

  @Prop({ type: Types.ObjectId, ref: 'Category', required: true })
  categoryId: Types.ObjectId;

  @Prop({ required: true, default: Date.now })
  date: Date;

  @Prop()
  description?: string;

  @Prop([String])
  tags?: string[];

  @Prop({ type: { name: String, location: String }, _id: false })
  merchant?: {
    name: string;
    location?: string;
  };
}

export const ExpenseSchema = SchemaFactory.createForClass(Expense);
