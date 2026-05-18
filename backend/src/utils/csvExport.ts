import { Response } from 'express';
import { Parser } from 'json2csv';
import { ILead } from '../models/Lead.model';

interface CsvLead {
  Name: string;
  Email: string;
  Status: string;
  Source: string;
  Notes: string;
  'Created At': string;
}

export const generateCSV = (leads: ILead[], res: Response): void => {
  const fields: (keyof CsvLead)[] = [
    'Name',
    'Email',
    'Status',
    'Source',
    'Notes',
    'Created At',
  ];

  const data: CsvLead[] = leads.map((lead) => ({
    Name: lead.name,
    Email: lead.email,
    Status: lead.status,
    Source: lead.source,
    Notes: lead.notes ?? '',
    'Created At': new Date(lead.createdAt).toLocaleString(),
  }));

  const parser = new Parser({ fields });
  const csv = parser.parse(data);

  res.setHeader('Content-Type', 'text/csv');
  res.setHeader(
    'Content-Disposition',
    `attachment; filename="leads_${Date.now()}.csv"`
  );
  res.status(200).end(csv);
};
