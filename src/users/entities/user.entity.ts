import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UserDocument = HydratedDocument<User>;

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true, trim: true })
  fullName!: string;

  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email!: string;

  @Prop({ required: true, unique: true })
  phoneNumber!: string;

  @Prop({ required: true })
  password!: string;

  @Prop({ default: 'default-profile.png' })
  profilePicture!: string;

  @Prop({ enum: ['user', 'admin'], default: 'user' })
  role!: string;

  @Prop({ enum: ['active', 'blocked'], default: 'active' })
  status!: string;

  @Prop({ default: 'NPR' })
  currency!: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
