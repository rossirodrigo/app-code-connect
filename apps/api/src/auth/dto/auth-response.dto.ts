import { ApiProperty } from '@nestjs/swagger';
import { PublicUser } from '../../users/user.entity';

export class AuthResponseDto {
  @ApiProperty()
  accessToken: string;

  @ApiProperty()
  user: PublicUser;
}
