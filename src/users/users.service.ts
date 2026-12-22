import { ConflictException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { hash } from 'bcryptjs';
import { Model } from 'mongoose';
import { CreateUserDto } from './dto/create-user.dto.js';
import { User } from './entities/user.entity.js';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private readonly userModel: Model<User>) {}

  async register(dto: CreateUserDto) {
    const existing = await this.userModel.exists({
      $or: [{ email: dto.email }, { phoneNumber: dto.phoneNumber }],
    });
    if (existing) {
      throw new ConflictException('Email or phone number is already registered');
    }

    const hashedPassword = await hash(dto.password, 10);
    const user = await this.userModel.create({ ...dto, password: hashedPassword });

    const { password: _password, ...safeUser } = user.toObject();
    return safeUser;
  }
}
