import { Module } from '@nestjs/common'
import { MongooseModule } from '@nestjs/mongoose'
import { Message, MessageSchema } from './message.schema'
import { MessagesControleur } from './messages.controleur'
import { MessagesService } from './messages.service'

@Module({
  imports: [MongooseModule.forFeature([{ name: Message.name, schema: MessageSchema }])],
  controllers: [MessagesControleur],
  providers: [MessagesService],
})
export class MessagesModule {}
