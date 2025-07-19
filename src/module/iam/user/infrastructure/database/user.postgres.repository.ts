import { IUserRepository } from '@module/iam/user/application/repository/user.repository.interface';
import { User } from '@module/iam/user/domain/user.entity';
import { UserNotFoundException } from '@module/iam/user/infrastructure/database/exception/user-not-found.exception';
import { UserSchema } from '@module/iam/user/infrastructure/database/user.schema';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsSelect, In, Repository } from 'typeorm';

import { ICollection } from '@common/base/application/dto/collection.interface';
import { IGetAllOptions } from '@common/base/get-all-options.interface';

import { UsernameNotFoundException } from './exception/username-not-found.exception';

export class UserPostgresRepository implements IUserRepository {
  constructor(
    @InjectRepository(UserSchema)
    private readonly repository: Repository<User>,
  ) {}

  async getAll(options: IGetAllOptions<User>): Promise<ICollection<User>> {
    const { filter, page, sort, fields } = options || {};

    const [items, itemCount] = await this.repository.findAndCount({
      where: { ...filter, roles: filter.roles && In(filter.roles) },
      order: sort,
      select: fields as FindOptionsSelect<User>,
      take: page.size,
      skip: page.offset,
    });

    return {
      data: items,
      pageNumber: page.number,
      pageSize: page.size,
      pageCount: Math.ceil(itemCount / page.size),
      itemCount,
    };
  }

  async getOneByUsername(username: string): Promise<User> {
    return this.repository.findOne({
      where: { username },
    });
  }

  async getOneByExternalId(externalId: string): Promise<User> {
    return this.repository.findOne({
      where: { externalId },
    });
  }

  async getOneByUsernameOrFail(username: string) {
    const user = await this.repository.findOne({
      where: { username },
    });

    if (!user) {
      throw new UsernameNotFoundException({
        username,
      });
    }

    return user;
  }

  async saveOne(user: User): Promise<User> {
    return this.repository.save(user);
  }

  async updateOneOrFail(
    id: number,
    updates: Partial<Omit<User, 'id'>>,
  ): Promise<User> {
    const userToUpdate = await this.repository.preload({
      id,
      ...updates,
    });

    if (!userToUpdate) {
      throw new UserNotFoundException({
        message: `User with ID ${id} not found`,
      });
    }

    return this.repository.save(userToUpdate);
  }

  async countUsers(): Promise<number> {
    return await this.repository.count();
  }
}
