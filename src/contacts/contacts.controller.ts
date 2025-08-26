import { Controller, Get } from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { GetContactsQuery } from './queries/get-contacts.query';

@Controller('contacts')
export class ContactsController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Get()
  async findAll(): Promise<string> {
    return this.queryBus.execute(new GetContactsQuery());
  }
}
