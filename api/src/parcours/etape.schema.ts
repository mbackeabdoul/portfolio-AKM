import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import { HydratedDocument } from 'mongoose'

@Schema({ timestamps: true })
export class Etape {
  @Prop({ required: true, trim: true }) date: string
  @Prop({ required: true, trim: true }) titre: string
  @Prop({ default: '' }) texte: string
  @Prop({ default: 0 }) ordre: number
}

export type EtapeDocument = HydratedDocument<Etape>
export const EtapeSchema = SchemaFactory.createForClass(Etape)
