import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { UserRepository } from '../users/user.repository';
import { BadRequestError, UnauthorizedError } from '../../utils/errors';
import { IUser } from '../users/user.model';

const generateToken = (id: string, role: string) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET || 'fallback_secret', {
    expiresIn: '30d',
  });
};

export class AuthService {
  static async register(data: any): Promise<{ user: Partial<IUser>, token: string }> {
    const existingUser = await UserRepository.findByEmail(data.email);
    if (existingUser) {
      throw new BadRequestError('Email is already registered');
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(data.password, salt);

    const user = await UserRepository.create({
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      passwordHash,
      role: 'USER',
      isActive: true,
      isVerified: false,
    });

    const token = generateToken(user.id, user.role);

    return {
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
      },
      token
    };
  }

  static async login(data: any): Promise<{ user: Partial<IUser>, token: string }> {
    const user = await UserRepository.findByEmail(data.email);
    
    if (!user || !user.passwordHash || !user.isActive) {
      throw new UnauthorizedError('Invalid credentials');
    }

    const isMatch = await bcrypt.compare(data.password, user.passwordHash);
    
    if (!isMatch) {
      throw new UnauthorizedError('Invalid credentials');
    }

    await UserRepository.updateLastLogin(user.id);

    const token = generateToken(user.id, user.role);

    return {
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
      },
      token
    };
  }
}
