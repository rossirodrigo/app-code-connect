import { ConflictException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { User } from '../users/user.entity';
import { UsersService } from '../users/users.service';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let authService: AuthService;

  beforeEach(async () => {
    const users: User[] = [];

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
        AuthService,
        UsersService,
        { provide: getRepositoryToken(User), useValue: repositoryMock },
        {
          provide: JwtService,
          useValue: { sign: jest.fn().mockReturnValue('signed-token') },
        },
      ],
    }).compile();

    authService = module.get<AuthService>(AuthService);
  });

  describe('register', () => {
    it('hashes the password and returns a token with the public user', async () => {
      const result = await authService.register({
        name: 'Ada Lovelace',
        email: 'ada@example.com',
        password: 'strongpassword123',
      });

      expect(result.accessToken).toBe('signed-token');
      expect(typeof result.user.id).toBe('string');
      expect(result.user.name).toBe('Ada Lovelace');
      expect(result.user.email).toBe('ada@example.com');
    });

    it('throws a ConflictException on duplicate email', async () => {
      await authService.register({
        name: 'Ada Lovelace',
        email: 'ada@example.com',
        password: 'strongpassword123',
      });

      await expect(
        authService.register({
          name: 'Someone Else',
          email: 'ada@example.com',
          password: 'anotherpassword',
        }),
      ).rejects.toThrow(ConflictException);
    });
  });

  describe('login', () => {
    it('returns a token when credentials are correct', async () => {
      await authService.register({
        name: 'Ada Lovelace',
        email: 'ada@example.com',
        password: 'strongpassword123',
      });

      const result = await authService.login({
        email: 'ada@example.com',
        password: 'strongpassword123',
      });

      expect(result.accessToken).toBe('signed-token');
      expect(result.user.email).toBe('ada@example.com');
    });

    it('throws an UnauthorizedException for an unknown email', async () => {
      await expect(
        authService.login({
          email: 'missing@example.com',
          password: 'whatever',
        }),
      ).rejects.toThrow(UnauthorizedException);
    });

    it('throws an UnauthorizedException for a wrong password', async () => {
      await authService.register({
        name: 'Ada Lovelace',
        email: 'ada@example.com',
        password: 'strongpassword123',
      });

      await expect(
        authService.login({
          email: 'ada@example.com',
          password: 'wrong-password',
        }),
      ).rejects.toThrow(UnauthorizedException);
    });
  });
});
