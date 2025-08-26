import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { ContactsModule } from './contacts/contacts.module';

@Module({
  imports: [CqrsModule.forRoot(), ContactsModule],
})
export class AppModule {}
