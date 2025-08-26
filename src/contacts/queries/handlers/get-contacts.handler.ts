import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { GetContactsQuery } from '../get-contacts.query';

@QueryHandler(GetContactsQuery)
export class GetContactsHandler implements IQueryHandler<GetContactsHandler> {
  // eslint-disable-next-line @typescript-eslint/require-await
  async execute(query: GetContactsQuery): Promise<string> {
    console.log(query);
    return 'testing';
  }
}
