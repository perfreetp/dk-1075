export interface Item {
  id: string;
  name: string;
  category: string;
  photoUrl: string;
  description: string;
  valueNote: string;
  story: string;
  inheritanceTo?: string;
  repairTasks: string[];
  storageBox: string;
  status: 'pending' | 'confirmed' | 'assigned' | 'disputed';
  createdAt: string;
  updatedAt: string;
  requiresConfirmation: boolean;
  confirmedBy?: string[];
  disputeNote?: string;
}

export interface FamilyMember {
  id: string;
  name: string;
  relation: string;
  avatar?: string;
}

export interface Category {
  id: string;
  name: string;
  icon?: string;
  color: string;
}

export type StatusType = 'pending' | 'confirmed' | 'assigned' | 'disputed';

export const STATUS_MAP: Record<StatusType, { label: string; color: string }> = {
  pending: { label: '待处理', color: '#d4a05a' },
  confirmed: { label: '已确认', color: '#6b8e6b' },
  assigned: { label: '已分配', color: '#6b7b8c' },
  disputed: { label: '有争议', color: '#c75555' }
};
