import { ConflictException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from '../users/users.service';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let authService: AuthService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        UsersService,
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
