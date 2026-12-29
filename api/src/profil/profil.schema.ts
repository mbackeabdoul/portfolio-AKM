import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import { HydratedDocument } from 'mongoose'

// Un seul document : les informations générales du portfolio
@Schema({ timestamps: true })
export class Profil {
  @Prop({ default: '' }) nom: string
  @Prop({ default: '' }) etiquette: string
  @Prop({ type: [String], default: [] }) titre: string[]
  @Prop({ default: '' }) accroche: string
  @Prop({ type: [String], default: [] }) mantra: string[]
  @Prop({ default: '' }) aProposAccroche: string
  @Prop({ default: '' }) aPropos: string
  @Prop({ default: 0 }) stages: number
  @Prop({ default: 0 }) formations: number
  @Prop({ default: '' }) contactTexte: string
  @Prop({ default: '' }) email: string
  @Prop({ default: '' }) telephone: string
  @Prop({ default: '' }) github: string
  @Prop({ default: '' }) linkedin: string
  @Prop({ default: '' }) cv: string
  @Prop({ default: '' }) photoPortrait: string
  @Prop({ default: '' }) photoBureau: string
}

export type ProfilDocument = HydratedDocument<Profil>
export const ProfilSchema = SchemaFactory.createForClass(Profil)
