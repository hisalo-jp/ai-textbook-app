/**
 * コミュニティ管理ツール用の型定義
 */

// メンバーの役割
export type MemberRole = 'admin' | 'moderator' | 'member' | 'observer';

// メンバーのアクティビティレベル
export type ActivityLevel = 'very_active' | 'active' | 'moderate' | 'inactive';

// コミュニティメンバー
export interface CommunityMember {
  id: string;
  name: string;
  email: string;
  department: string;
  role: MemberRole;
  joinedAt: Date;
  lastActiveAt: Date;
  activityLevel: ActivityLevel;
  postsCount: number;
  questionsCount: number;
  answersCount: number;
  helpfulVotes: number;
}

// 投稿の種類
export type PostType = 'question' | 'discussion' | 'share' | 'announcement';

// 投稿のステータス
export type PostStatus = 'pending' | 'approved' | 'flagged' | 'archived';

// コミュニティ投稿
export interface CommunityPost {
  id: string;
  authorId: string;
  authorName: string;
  type: PostType;
  title: string;
  content: string;
  tags: string[];
  status: PostStatus;
  createdAt: Date;
  updatedAt: Date;
  viewsCount: number;
  likesCount: number;
  commentsCount: number;
  isFeatured: boolean;
}

// アクティビティ統計
export interface ActivityStats {
  period: string;
  totalMembers: number;
  activeMembers: number;
  newMembers: number;
  totalPosts: number;
  totalQuestions: number;
  totalAnswers: number;
  averageResponseTime: number; // 分単位
  engagementRate: number; // パーセント
}

// イベント
export interface CommunityEvent {
  id: string;
  title: string;
  description: string;
  type: 'workshop' | 'webinar' | 'meetup' | 'training';
  date: Date;
  duration: number; // 分単位
  organizerId: string;
  organizerName: string;
  participantsCount: number;
  maxParticipants: number;
  isOnline: boolean;
  location?: string;
  meetingLink?: string;
}

// モデレーションアクション
export interface ModerationAction {
  id: string;
  postId: string;
  moderatorId: string;
  moderatorName: string;
  action: 'approve' | 'reject' | 'flag' | 'archive' | 'feature';
  reason?: string;
  timestamp: Date;
}
