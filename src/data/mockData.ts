import { Item, FamilyMember, Category } from '@/types';

export const categories: Category[] = [
  { id: '1', name: '家具', color: '#c47d5c' },
  { id: '2', name: '电器', color: '#6b7b8c' },
  { id: '3', name: '首饰', color: '#d4a05a' },
  { id: '4', name: '书籍', color: '#6b8e6b' },
  { id: '5', name: '照片', color: '#9a7b6b' },
  { id: '6', name: '其他', color: '#9a8b7c' }
];

export const familyMembers: FamilyMember[] = [
  { id: '1', name: '张明', relation: '父亲', avatar: 'https://picsum.photos/id/64/200/200' },
  { id: '2', name: '李华', relation: '母亲', avatar: 'https://picsum.photos/id/91/200/200' },
  { id: '3', name: '张小明', relation: '长子', avatar: 'https://picsum.photos/id/177/200/200' },
  { id: '4', name: '张小芳', relation: '长女', avatar: 'https://picsum.photos/id/338/200/200' },
  { id: '5', name: '王强', relation: '女婿', avatar: 'https://picsum.photos/id/1027/200/200' }
];

export const items: Item[] = [
  {
    id: '1',
    name: '红木书桌',
    category: '家具',
    photoUrl: 'https://picsum.photos/id/582/300/300',
    description: '祖传红木书桌，已有百年历史',
    valueNote: '情感价值极高，传承三代',
    story: '这张书桌是爷爷当年亲手打造的，承载了我们家族三代人的回忆。父亲小时候就在这张桌上写作业，后来我也在这里完成了我的学业。',
    inheritanceTo: '张小明',
    repairTasks: ['桌面划痕修复', '抽屉滑轨更换'],
    storageBox: 'A-001',
    status: 'confirmed',
    createdAt: '2024-01-15',
    updatedAt: '2024-01-20',
    requiresConfirmation: false,
    confirmedBy: ['张明', '李华']
  },
  {
    id: '2',
    name: '老式收音机',
    category: '电器',
    photoUrl: 'https://picsum.photos/id/1/300/300',
    description: '六十年代的晶体管收音机',
    valueNote: '市场价值约2000元，情感价值高',
    story: '这是父亲年轻时省吃俭用买的第一台收音机，每天晚上全家人都会围坐在它旁边听新闻和戏曲。',
    inheritanceTo: '张小芳',
    repairTasks: ['电源开关维修'],
    storageBox: 'B-012',
    status: 'pending',
    createdAt: '2024-01-16',
    updatedAt: '2024-01-16',
    requiresConfirmation: true
  },
  {
    id: '3',
    name: '翡翠手镯',
    category: '首饰',
    photoUrl: 'https://picsum.photos/id/103/300/300',
    description: '祖母绿翡翠手镯',
    valueNote: '市场价值约50000元',
    story: '这是奶奶传给妈妈的嫁妆，现在准备传给小芳。',
    inheritanceTo: '张小芳',
    repairTasks: [],
    storageBox: 'C-001',
    status: 'assigned',
    createdAt: '2024-01-17',
    updatedAt: '2024-01-22',
    requiresConfirmation: true,
    confirmedBy: ['李华']
  },
  {
    id: '4',
    name: '家书合集',
    category: '书籍',
    photoUrl: 'https://picsum.photos/id/225/300/300',
    description: '爷爷当年的家书和日记',
    valueNote: '无价的家族历史记录',
    story: '这些信件记录了爷爷在战争年代的经历，是我们家族最珍贵的财富。',
    inheritanceTo: '张小明',
    repairTasks: ['纸张修复', '装订加固'],
    storageBox: 'D-005',
    status: 'confirmed',
    createdAt: '2024-01-18',
    updatedAt: '2024-01-21',
    requiresConfirmation: false,
    confirmedBy: ['张明', '李华', '张小明']
  },
  {
    id: '5',
    name: '全家福照片',
    category: '照片',
    photoUrl: 'https://picsum.photos/id/1027/300/300',
    description: '1985年的全家福',
    valueNote: '珍贵的家庭记忆',
    story: '这张照片是我们全家第一次拍彩色照片，那时候小明才5岁，小芳刚满3岁。',
    repairTasks: ['照片修复', '装裱'],
    storageBox: 'E-001',
    status: 'pending',
    createdAt: '2024-01-19',
    updatedAt: '2024-01-19',
    requiresConfirmation: false
  },
  {
    id: '6',
    name: '银质长命锁',
    category: '首饰',
    photoUrl: 'https://picsum.photos/id/230/300/300',
    description: '传统银质长命锁',
    valueNote: '传家宝，情感价值极高',
    story: '这是太奶奶传给奶奶，再传给妈妈的传家宝，上面刻有吉祥图案。',
    inheritanceTo: '张小芳',
    repairTasks: [],
    storageBox: 'C-002',
    status: 'disputed',
    createdAt: '2024-01-20',
    updatedAt: '2024-01-23',
    requiresConfirmation: true,
    disputeNote: '小明和小芳都想要这个长命锁'
  },
  {
    id: '7',
    name: '老座钟',
    category: '家具',
    photoUrl: 'https://picsum.photos/id/598/300/300',
    description: '德国进口机械座钟',
    valueNote: '市场价值约15000元',
    story: '这是爷爷在建国初期从旧货市场淘到的，至今仍能准确报时。',
    inheritanceTo: '张小明',
    repairTasks: ['发条保养', '外壳抛光'],
    storageBox: 'A-002',
    status: 'pending',
    createdAt: '2024-01-21',
    updatedAt: '2024-01-21',
    requiresConfirmation: true
  },
  {
    id: '8',
    name: '手织毛衣',
    category: '其他',
    photoUrl: 'https://picsum.photos/id/119/300/300',
    description: '奶奶手工编织的毛衣',
    valueNote: '无价的手工艺术品',
    story: '这件毛衣是奶奶花了三个月时间为我织的，每一针都包含着她的爱。',
    repairTasks: ['袖口修补'],
    storageBox: 'F-010',
    status: 'confirmed',
    createdAt: '2024-01-22',
    updatedAt: '2024-01-23',
    requiresConfirmation: false,
    confirmedBy: ['李华']
  }
];

export const albumPhotos = [
  {
    id: '1',
    url: 'https://picsum.photos/id/1027/750/500',
    title: '1985年全家福',
    description: '爸爸妈妈结婚十周年纪念',
    date: '1985-05-20'
  },
  {
    id: '2',
    url: 'https://picsum.photos/id/64/750/500',
    title: '小明的童年',
    description: '小明在院子里玩耍',
    date: '1990-08-15'
  },
  {
    id: '3',
    url: 'https://picsum.photos/id/91/750/500',
    title: '妈妈的生日',
    description: '全家人为妈妈庆祝生日',
    date: '2000-11-30'
  },
  {
    id: '4',
    url: 'https://picsum.photos/id/177/750/500',
    title: '小明的婚礼',
    description: '小明和小红的婚礼现场',
    date: '2015-06-18'
  },
  {
    id: '5',
    url: 'https://picsum.photos/id/338/750/500',
    title: '小芳毕业',
    description: '小芳大学毕业典礼',
    date: '2018-06-20'
  },
  {
    id: '6',
    url: 'https://picsum.photos/id/1082/750/500',
    title: '春节团圆',
    description: '2023年春节全家福',
    date: '2023-01-21'
  }
];
