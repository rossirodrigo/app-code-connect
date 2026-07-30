# Auth backend for apps/api (register / login / me)

## Context

`apps/api` is currently the stock `nest new` scaffold — only `AppController/AppService/AppModule`, no auth, validation, or Swagger. We want a working authentication surface with three REST endpoints:

- **POST `/auth/register`** — create a user from `name`, `email`, `password`.
- **POST `/auth/login`** — verify credentials and return a JWT.
- **GET `/auth/me`** — return the current user, protected by a NestJS JWT auth guard.

This first step uses an **in-memory user store** (no database/ORM yet), so the module boundaries are drawn to make swapping in a DB later a localized change. All endpoints are documented with **Swagger**.

Decisions confirmed with the user: bcrypt password hashing, separate `Users` + `Auth` modules, and `class-validator` + a global `ValidationPipe`.

## Dependencies to add (in `apps/api`)

Install via `pnpm --filter api add ...`:

- Runtime: `@nestjs/swagger`, `@nestjs/jwt`, `@nestjs/passport`, `passport`, `passport-jwt`, `bcrypt`, `class-validator`, `class-transformer`
- Dev types: `@types/passport-jwt`, `@types/bcrypt`

## Files to create

### Users (owns the in-memory store)
- `src/users/user.entity.ts` — `User` class: `id` (string, e.g. `crypto.randomUUID()`), `name`, `email`, `passwordHash`. Include a `PublicUser` shape (id/name/email, no hash) for responses.
- `src/users/users.service.ts` — array-backed store with `create({name,email,passwordHash})`, `findByEmail(email)`, `findById(id)`. `create` throws `ConflictException` if the email already exists (case-insensitive).
- `src/users/users.module.ts` — provides & **exports** `UsersService`.
- `src/users/users.service.spec.ts` — create, duplicate-email conflict, findByEmail/findById hit & miss.

### Auth
- `src/auth/dto/register.dto.ts` — `name` (`@IsString`, `@IsNotEmpty`), `email` (`@IsEmail`), `password` (`@IsString`, `@MinLength(6)`); each field with `@ApiProperty`.
- `src/auth/dto/login.dto.ts` — `email` (`@IsEmail`), `password` (`@IsString`, `@IsNotEmpty`); with `@ApiProperty`.
- `src/auth/auth.service.ts`:
  - `register(dto)` — hash password with `bcrypt.hash`, delegate to `UsersService.create`, return `PublicUser` + access token.
  - `login(dto)` — look up by email, `bcrypt.compare`; on failure throw `UnauthorizedException`; on success sign JWT.
  - `signToken(user)` — `JwtService.sign({ sub: user.id, email })`.
- `src/auth/strategies/jwt.strategy.ts` — `PassportStrategy(Strategy)`, extract bearer token, `secretOrKey` from `process.env.JWT_SECRET` (fallback dev constant), `validate(payload)` loads user via `UsersService.findById` and returns `PublicUser` (throws `UnauthorizedException` if gone).
- `src/auth/guards/jwt-auth.guard.ts` — `JwtAuthGuard extends AuthGuard('jwt')`.
- `src/auth/decorators/current-user.decorator.ts` — `@CurrentUser()` param decorator reading `request.user`.
- `src/auth/auth.controller.ts` — `@Controller('auth')` + `@ApiTags('auth')`:
  - `@Post('register')` → 201, returns user + token.
  - `@Post('login')` → 200 (`@HttpCode(200)`), returns token.
  - `@Get('me')` → `@UseGuards(JwtAuthGuard)`, `@ApiBearerAuth()`, returns `@CurrentUser()`.
- `src/auth/auth.module.ts` — imports `UsersModule`, `PassportModule`, `JwtModule.register({ secret, signOptions:{ expiresIn:'1h' } })`; provides `AuthService`, `JwtStrategy`; declares `AuthController`.
- `src/auth/auth.service.spec.ts` — register hashes & returns token; login success returns token; login wrong password → `UnauthorizedException`; duplicate register → `ConflictException`.
- `src/auth/auth.controller.spec.ts` — controller delegates to service for the three routes (mocked `AuthService`).

## Files to modify

- `src/app.module.ts` — add `AuthModule` (and `UsersModule`) to `imports`.
- `src/main.ts`:
  - `app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }))`.
  - Swagger setup: `DocumentBuilder().setTitle('Code Connect API').addBearerAuth().build()`, `SwaggerModule.setup('docs', app, document)`.
- `README.md` — document the new auth endpoints, the `JWT_SECRET` env var, and the `/docs` Swagger URL (per the repo's "keep docs in sync" rule).

## Notes / conventions

- Follow existing spec pattern (`Test.createTestingModule`, colocated `*.spec.ts`) — matches `app.controller.spec.ts`; Jest matches `*.spec.ts`.
- REST: resource URLs under `/auth`, correct methods/status codes (201 register, 200 login), stateless JWT — aligns with CLAUDE.md backend conventions.
- Never return `passwordHash` in any response; responses use `PublicUser`.
- JWT secret from `process.env.JWT_SECRET` with a dev fallback so it runs out of the box.

## Verification

1. `pnpm --filter api install` then `pnpm build:api` — compiles clean.
2. `pnpm test:api` — all new specs pass.
3. `pnpm lint:api` — no errors.
4. `pnpm dev:api`, then exercise end-to-end (curl or `/docs`):
   - `POST /auth/register` with name/email/password → 201 + user + token.
   - `POST /auth/register` same email again → 409.
   - `POST /auth/login` correct creds → 200 + token; wrong password → 401.
   - `GET /auth/me` with `Authorization: Bearer <token>` → 200 + user; missing/invalid token → 401.
   - Visit `http://localhost:3000/docs` — three endpoints documented, "Authorize" bearer button works for `/auth/me`.
