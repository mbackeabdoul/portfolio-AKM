import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import { HydratedDocument } from 'mongoose'

@Schema({ timestamps: true })
export class Message {
  @Prop({ required: true, trim: true }) nom: string
  @Prop({ required: true, trim: true }) email: string
  @Prop({ required: true }) message: string
  @Prop({ default: false }) lu: boolean
}

export type MessageDocument = HydratedDocument<Message>
export const MessageSchema = SchemaFactory.createForClass(Message)
MessageSchema.index({ createdAt: -1 })
MessageSchema.index({ lu: 1 })
