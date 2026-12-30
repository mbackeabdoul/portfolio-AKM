import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import { HydratedDocument } from 'mongoose'

@Schema({ timestamps: true })
export class Projet {
  @Prop({ required: true, trim: true }) nom: string
  @Prop({ default: 'Autres' }) groupe: string
  @Prop({ default: '' }) type: string
  @Prop({ default: '' }) resume: string
  @Prop({ type: [String], default: [] }) points: string[]
  @Prop({ type: [String], default: [] }) technos: string[]
  @Prop({ default: '' }) image: string
  @Prop({ default: '' }) lien: string
  @Prop({ default: '' }) code: string
  @Prop({ default: '' }) animation: string
  @Prop({ default: false }) vedette: boolean
  @Prop({ default: true }) publie: boolean
  @Prop({ default: 0 }) ordre: number
}

export type ProjetDocument = HydratedDocument<Projet>
export const ProjetSchema = SchemaFactory.createForClass(Projet)
ProjetSchema.index({ publie: 1, ordre: 1, createdAt: 1 })
