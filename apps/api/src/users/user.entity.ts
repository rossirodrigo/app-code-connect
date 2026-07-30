export class User {
  id: string;
  name: string;
  email: string;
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
