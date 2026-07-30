import { ConflictException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { User } from './user.entity';
import { UsersService } from './users.service';

describe('UsersService', () => {
  let service: UsersService;
  let users: User[];

  beforeEach(async () => {
    users = [];

    const repositoryMock = {
      create: jest.fn((input: Partial<User>) => ({ ...input }) as User),
      save: jest.fn((user: User) => {
        const saved = { ...user, id: user.id ?? `${users.length + 1}` };
        users.push(saved);
        return Promise.resolve(saved);
      }),
      createQueryBuilder: jest.fn(() => ({
        where: jest.fn((_sql: string, params: { email: string }) => {
          const targetEmail = params.email.toLowerCase();
          return {
            getOne: jest.fn(() =>
              Promise.resolve(
                users.find(
                  (user) => user.email.toLowerCase() === targetEmail,
                ) ?? null,
              ),
            ),
          };
        }),
      })),
      findOne: jest.fn(({ where: { id } }: { where: { id: string } }) =>
        Promise.resolve(users.find((user) => user.id === id) ?? null),
      ),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        { provide: getRepositoryToken(User), useValue: repositoryMock },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  describe('create', () => {
    it('creates and returns a user with a generated id', async () => {
      const user = await service.create({
        name: 'Ada Lovelace',
        email: 'ada@example.com',
        passwordHash: 'hashed',
      });

      expect(user.id).toBeDefined();
      expect(user.name).toBe('Ada Lovelace');
      expect(user.email).toBe('ada@example.com');
      expect(user.passwordHash).toBe('hashed');
    });

    it('throws a ConflictException when the email is already registered', async () => {
      await service.create({
        name: 'Ada Lovelace',
        email: 'ada@example.com',
        passwordHash: 'hashed',
      });

      await expect(
        service.create({
          name: 'Someone Else',
          email: 'ADA@example.com',
          passwordHash: 'other-hash',
        }),
      ).rejects.toThrow(ConflictException);
    });
  });

  describe('findByEmail', () => {
    it('finds a user case-insensitively', async () => {
      const created = await service.create({
        name: 'Ada Lovelace',
        email: 'ada@example.com',
        passwordHash: 'hashed',
      });

      expect(await service.findByEmail('ADA@EXAMPLE.COM')).toEqual(created);
    });

    it('returns null when no user matches', async () => {
      expect(await service.findByEmail('missing@example.com')).toBeNull();
    });
  });

  describe('findById', () => {
    it('finds a user by id', async () => {
      const created = await service.create({
        name: 'Ada Lovelace',
        email: 'ada@example.com',
        passwordHash: 'hashed',
      });

      expect(await service.findById(created.id)).toEqual(created);
    });

    it('returns null when no user matches', async () => {
      expect(await service.findById('missing-id')).toBeNull();
    });
  });
});
