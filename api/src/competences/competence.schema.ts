import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import { HydratedDocument } from 'mongoose'

@Schema({ timestamps: true })
export class Competence {
  @Prop({ required: true, trim: true }) categorie: string
  @Prop({ type: [String], default: [] }) technos: string[]
  @Prop({ default: 0 }) ordre: number
}

export type CompetenceDocument = HydratedDocument<Competence>
export const CompetenceSchema = SchemaFactory.createForClass(Competence)
