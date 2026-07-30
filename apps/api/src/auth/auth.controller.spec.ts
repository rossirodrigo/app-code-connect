import { Test, TestingModule } from '@nestjs/testing';
import { PublicUser } from '../users/user.entity';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { AuthResponseDto } from './dto/auth-response.dto';

describe('AuthController', () => {
  let controller: AuthController;
  let authService: { register: jest.Mock; login: jest.Mock };

  const authResponse: AuthResponseDto = {
    accessToken: 'signed-token',
    user: { id: '1', name: 'Ada Lovelace', email: 'ada@example.com' },
  };

  beforeEach(async () => {
    authService = {
      register: jest.fn().mockResolvedValue(authResponse),
      login: jest.fn().mockResolvedValue(authResponse),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [{ provide: AuthService, useValue: authService }],
    }).compile();

    controller = module.get<AuthController>(AuthController);
  });

  it('register delegates to AuthService.register', async () => {
    const dto = {
      name: 'Ada Lovelace',
      email: 'ada@example.com',
      password: 'strongpassword123',
    };

    await expect(controller.register(dto)).resolves.toEqual(authResponse);
    expect(authService.register).toHaveBeenCalledWith(dto);
  });

  it('login delegates to AuthService.login', async () => {
    const dto = { email: 'ada@example.com', password: 'strongpassword123' };

    await expect(controller.login(dto)).resolves.toEqual(authResponse);
    expect(authService.login).toHaveBeenCalledWith(dto);
  });

  it('me returns the current user from the request', () => {
    const user: PublicUser = {
      id: '1',
      name: 'Ada Lovelace',
      email: 'ada@example.com',
    };

    expect(controller.me(user)).toEqual(user);
  });
});
