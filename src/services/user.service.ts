import { UserModel } from '../models/user.model';
import { User, CreateUserDto, UpdateUserDto } from '../types';

export class UserService {
  async getAll(page: number, limit: number) {
    return UserModel.findAll(page, limit);
  }

  async getById(id: string): Promise<User> {
    const user = await UserModel.findById(id);
    if (!user) throw new Error('User not found');
    return user;
  }

  async create(dto: CreateUserDto): Promise<User> {
    const existing = await UserModel.findByEmail(dto.email);
    if (existing) throw new Error('Email already in use');
    return UserModel.create(dto);
  }

  async update(id: string, dto: UpdateUserDto): Promise<User> {
    if (dto.email) {
      const existing = await UserModel.findByEmail(dto.email);
      if (existing && existing.id !== id) throw new Error('Email already in use');
    }
    const user = await UserModel.update(id, dto);
    if (!user) throw new Error('User not found');
    return user;
  }

  async delete(id: string): Promise<void> {
    const deleted = await UserModel.delete(id);
    if (!deleted) throw new Error('User not found');
  }
}

export const userService = new UserService();