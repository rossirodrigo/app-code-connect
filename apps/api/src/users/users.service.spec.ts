import { ConflictException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from './users.service';

describe('UsersService', () => {
  let service: UsersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UsersService],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  describe('create', () => {
    it('creates and returns a user with a generated id', () => {
      const user = service.create({
        name: 'Ada Lovelace',
        email: 'ada@example.com',
        passwordHash: 'hashed',
      });

      expect(user.id).toBeDefined();
      expect(user.name).toBe('Ada Lovelace');
      expect(user.email).toBe('ada@example.com');
      expect(user.passwordHash).toBe('hashed');
    });

    it('throws a ConflictException when the email is already registered', () => {
      service.create({
        name: 'Ada Lovelace',
        email: 'ada@example.com',
        passwordHash: 'hashed',
      });

      expect(() =>
        service.create({
          name: 'Someone Else',
          email: 'ADA@example.com',
          passwordHash: 'other-hash',
        }),
      ).toThrow(ConflictException);
    });
  });

  describe('findByEmail', () => {
    it('finds a user case-insensitively', () => {
      const created = service.create({
        name: 'Ada Lovelace',
        email: 'ada@example.com',
        passwordHash: 'hashed',
      });

      expect(service.findByEmail('ADA@EXAMPLE.COM')).toEqual(created);
    });

    it('returns undefined when no user matches', () => {
      expect(service.findByEmail('missing@example.com')).toBeUndefined();
    });
  });

  describe('findById', () => {
    it('finds a user by id', () => {
      const created = service.create({
        name: 'Ada Lovelace',
        email: 'ada@example.com',
        passwordHash: 'hashed',
      });

      expect(service.findById(created.id)).toEqual(created);
    });

    it('returns undefined when no user matches', () => {
      expect(service.findById('missing-id')).toBeUndefined();
    });
  });
});
