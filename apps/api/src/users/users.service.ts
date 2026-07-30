import { ConflictException, Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { User } from './user.entity';

export interface CreateUserInput {
  name: string;
  email: string;
  passwordHash: string;
}

@Injectable()
export class UsersService {
  private readonly users: User[] = [];

  create({ name, email, passwordHash }: CreateUserInput): User {
    if (this.findByEmail(email)) {
      throw new ConflictException('Email is already registered');
    }

    const user: User = { id: randomUUID(), name, email, passwordHash };
    this.users.push(user);
    return user;
  }

  findByEmail(email: string): User | undefined {
    const normalized = email.toLowerCase();
    return this.users.find((user) => user.email.toLowerCase() === normalized);
  }

  findById(id: string): User | undefined {
    return this.users.find((user) => user.id === id);
  }
}
