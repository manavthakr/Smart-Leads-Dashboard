import { Request, Response } from 'express';
import User from '../models/User.model';
import { generateToken, sendSuccess, sendError } from '../utils/response';
import { AuthenticatedRequest } from '../types';

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, password, role } = req.body as {
      name: string;
      email: string;
      password: string;
      role?: 'admin' | 'sales';
    };

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      sendError(res, 409, 'Email already registered');
      return;
    }

    const user = await User.create({ name, email, password, role: role ?? 'sales' });
    const token = generateToken(user._id.toString(), user.role);

    sendSuccess(res, 201, 'Registration successful', {
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    sendError(res, 500, (error as Error).message ?? 'Registration failed');
  }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body as { email: string; password: string };

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      sendError(res, 401, 'Invalid credentials');
      return;
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      sendError(res, 401, 'Invalid credentials');
      return;
    }

    const token = generateToken(user._id.toString(), user.role);

    sendSuccess(res, 200, 'Login successful', {
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    sendError(res, 500, (error as Error).message ?? 'Login failed');
  }
};

// @desc    Get current user
// @route   GET /api/auth/me
// @access  Protected
export const getMe = async (req: Request, res: Response): Promise<void> => {
  try {
    const authReq = req as AuthenticatedRequest;
    const user = authReq.user;
    if (!user) {
      sendError(res, 401, 'Not authenticated');
      return;
    }
    sendSuccess(res, 200, 'User fetched', {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    });
  } catch (error) {
    sendError(res, 500, (error as Error).message ?? 'Failed to fetch user');
  }
};
