import { User, IUser } from './user.model';

export class UserRepository {
  static async findByEmail(email: string): Promise<IUser | null> {
    return User.findOne({ email }).exec();
  }

  static async findById(id: string): Promise<IUser | null> {
    return User.findById(id).exec();
  }

  static async create(userData: Partial<IUser>): Promise<IUser> {
    const user = new User(userData);
    return user.save();
  }

  static async updateLastLogin(id: string): Promise<void> {
    await User.findByIdAndUpdate(id, { lastLogin: new Date() }).exec();
  }
}
