import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ unique: true })
  email: string;

  @Column()
  passwordHash: string;
}

export class PublicUser {
  id: string;
  name: string;
  email: string;
}

export function toPublicUser(user: User): PublicUser {
  const { id, name, email } = user;
  return { id, name, email };
}
