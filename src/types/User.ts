export interface User {
  id: number;
  name: string;
  username: string;
  password?: string;
  is_owner_resto: boolean;
}
