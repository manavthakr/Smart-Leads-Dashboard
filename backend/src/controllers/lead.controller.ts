import { Request, Response } from 'express';
import mongoose from 'mongoose';
import Lead from '../models/Lead.model';
import { AuthenticatedRequest, LeadFilters } from '../types';
import { sendSuccess, sendError } from '../utils/response';
import { generateCSV } from '../utils/csvExport';

const buildQuery = (filters: LeadFilters, userId: string, isAdmin: boolean) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const query: Record<string, any> = {};

  // Sales users only see their own leads
  if (!isAdmin) {
    query.createdBy = new mongoose.Types.ObjectId(userId);
  }

  if (filters.status) query.status = filters.status;
  if (filters.source) query.source = filters.source;

  if (filters.search) {
    const escaped = filters.search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    query.$or = [
      { name: { $regex: escaped, $options: 'i' } },
      { email: { $regex: escaped, $options: 'i' } },
    ];
  }

  return query;
};

// @desc    Get all leads (filtered, paginated)
// @route   GET /api/leads
// @access  Protected
export const getLeads = async (req: Request, res: Response): Promise<void> => {
  try {
    const authReq = req as AuthenticatedRequest;
    const user = authReq.user!;
    const isAdmin = user.role === 'admin';

    const filters: LeadFilters = {
      status: req.query.status as LeadFilters['status'],
      source: req.query.source as LeadFilters['source'],
      search: req.query.search as string | undefined,
      sort: (req.query.sort as 'latest' | 'oldest') ?? 'latest',
      page: parseInt(req.query.page as string) || 1,
      limit: parseInt(req.query.limit as string) || 10,
    };

    const query = buildQuery(filters, user._id.toString(), isAdmin);
    const sortOrder = filters.sort === 'oldest' ? 1 : -1;
    const page = filters.page!;
    const limit = filters.limit!;
    const skip = (page - 1) * limit;

    const [leads, total] = await Promise.all([
      Lead.find(query)
        .populate('createdBy', 'name email')
        .sort({ createdAt: sortOrder })
        .skip(skip)
        .limit(limit),
      Lead.countDocuments(query),
    ]);

    sendSuccess(res, 200, 'Leads fetched successfully', leads, {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    sendError(res, 500, (error as Error).message ?? 'Failed to fetch leads');
  }
};

// @desc    Export leads as CSV
// @route   GET /api/leads/export
// @access  Protected
export const exportLeads = async (req: Request, res: Response): Promise<void> => {
  try {
    const authReq = req as AuthenticatedRequest;
    const user = authReq.user!;
    const isAdmin = user.role === 'admin';

    const filters: LeadFilters = {
      status: req.query.status as LeadFilters['status'],
      source: req.query.source as LeadFilters['source'],
      search: req.query.search as string | undefined,
    };

    const query = buildQuery(filters, user._id.toString(), isAdmin);

    const leads = await Lead.find(query).sort({ createdAt: -1 });
    generateCSV(leads, res);
  } catch (error) {
    sendError(res, 500, (error as Error).message ?? 'Failed to export leads');
  }
};

// @desc    Get single lead
// @route   GET /api/leads/:id
// @access  Protected
export const getLead = async (req: Request, res: Response): Promise<void> => {
  try {
    const authReq = req as AuthenticatedRequest;
    const user = authReq.user!;

    const lead = await Lead.findById(req.params.id).populate('createdBy', 'name email');
    if (!lead) {
      sendError(res, 404, 'Lead not found');
      return;
    }

    // Sales users can only view their own leads
    if (user.role === 'sales' && lead.createdBy.toString() !== user._id.toString()) {
      sendError(res, 403, 'Access denied');
      return;
    }

    sendSuccess(res, 200, 'Lead fetched', lead);
  } catch (error) {
    sendError(res, 500, (error as Error).message ?? 'Failed to fetch lead');
  }
};

// @desc    Create lead
// @route   POST /api/leads
// @access  Protected
export const createLead = async (req: Request, res: Response): Promise<void> => {
  try {
    const authReq = req as AuthenticatedRequest;
    const user = authReq.user!;

    const lead = await Lead.create({
      ...req.body,
      createdBy: user._id,
    });

    sendSuccess(res, 201, 'Lead created successfully', lead);
  } catch (error) {
    sendError(res, 500, (error as Error).message ?? 'Failed to create lead');
  }
};

// @desc    Update lead
// @route   PUT /api/leads/:id
// @access  Protected
export const updateLead = async (req: Request, res: Response): Promise<void> => {
  try {
    const authReq = req as AuthenticatedRequest;
    const user = authReq.user!;

    const lead = await Lead.findById(req.params.id);
    if (!lead) {
      sendError(res, 404, 'Lead not found');
      return;
    }

    // Sales users can only edit their own leads
    if (user.role === 'sales' && lead.createdBy.toString() !== user._id.toString()) {
      sendError(res, 403, 'Access denied');
      return;
    }

    const updated = await Lead.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate('createdBy', 'name email');

    sendSuccess(res, 200, 'Lead updated successfully', updated);
  } catch (error) {
    sendError(res, 500, (error as Error).message ?? 'Failed to update lead');
  }
};

// @desc    Delete lead
// @route   DELETE /api/leads/:id
// @access  Admin only
export const deleteLead = async (req: Request, res: Response): Promise<void> => {
  try {
    const lead = await Lead.findByIdAndDelete(req.params.id);
    if (!lead) {
      sendError(res, 404, 'Lead not found');
      return;
    }
    sendSuccess(res, 200, 'Lead deleted successfully');
  } catch (error) {
    sendError(res, 500, (error as Error).message ?? 'Failed to delete lead');
  }
};

// @desc    Get dashboard stats
// @route   GET /api/leads/stats
// @access  Protected
export const getStats = async (req: Request, res: Response): Promise<void> => {
  try {
    const authReq = req as AuthenticatedRequest;
    const user = authReq.user!;
    const isAdmin = user.role === 'admin';
    const matchStage = isAdmin ? {} : { createdBy: new mongoose.Types.ObjectId(user._id.toString()) };

    const [statusStats, sourceStats, totalCount] = await Promise.all([
      Lead.aggregate([
        { $match: matchStage },
        { $group: { _id: '$status', count: { $sum: 1 } } },
      ]),
      Lead.aggregate([
        { $match: matchStage },
        { $group: { _id: '$source', count: { $sum: 1 } } },
      ]),
      Lead.countDocuments(matchStage),
    ]);

    sendSuccess(res, 200, 'Stats fetched', {
      total: totalCount,
      byStatus: statusStats.reduce(
        (acc, s) => ({ ...acc, [s._id]: s.count }),
        {} as Record<string, number>
      ),
      bySource: sourceStats.reduce(
        (acc, s) => ({ ...acc, [s._id]: s.count }),
        {} as Record<string, number>
      ),
    });
  } catch (error) {
    sendError(res, 500, (error as Error).message ?? 'Failed to fetch stats');
  }
};
