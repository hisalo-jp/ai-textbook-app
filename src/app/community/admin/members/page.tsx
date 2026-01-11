'use client';

import { useState } from 'react';
import Link from 'next/link';
import { sampleMembers } from '@/data/communityData';
import { MemberRole, ActivityLevel } from '@/types/community';

/**
 * メンバー管理画面
 * コミュニティメンバーの一覧、検索、フィルタリング、役割管理
 */
export default function MembersManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<MemberRole | 'all'>('all');
  const [activityFilter, setActivityFilter] = useState<ActivityLevel | 'all'>('all');

  // フィルタリング処理
  const filteredMembers = sampleMembers.filter(member => {
    const matchesSearch =
      member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.department.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesRole = roleFilter === 'all' || member.role === roleFilter;
    const matchesActivity = activityFilter === 'all' || member.activityLevel === activityFilter;

    return matchesSearch && matchesRole && matchesActivity;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ヘッダー */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">
              メンバー管理
            </h1>
            <Link
              href="/"
              className="text-blue-600 hover:text-blue-800 text-sm font-medium"
            >
              ← ホームに戻る
            </Link>
          </div>
          <p className="mt-1 text-sm text-gray-500">
            コミュニティメンバーの管理と分析
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* ナビゲーションタブ */}
        <nav className="mb-8 border-b border-gray-200">
          <ul className="flex space-x-8">
            <li>
              <Link
                href="/community/admin"
                className="inline-block py-4 px-1 border-b-2 border-transparent font-medium text-sm text-gray-500 hover:text-gray-700 hover:border-gray-300"
              >
                ダッシュボード
              </Link>
            </li>
            <li>
              <Link
                href="/community/admin/members"
                className="inline-block py-4 px-1 border-b-2 border-blue-600 font-medium text-sm text-blue-600"
              >
                メンバー管理
              </Link>
            </li>
            <li>
              <Link
                href="/community/admin/posts"
                className="inline-block py-4 px-1 border-b-2 border-transparent font-medium text-sm text-gray-500 hover:text-gray-700 hover:border-gray-300"
              >
                投稿管理
              </Link>
            </li>
            <li>
              <Link
                href="/community/admin/analytics"
                className="inline-block py-4 px-1 border-b-2 border-transparent font-medium text-sm text-gray-500 hover:text-gray-700 hover:border-gray-300"
              >
                統計・分析
              </Link>
            </li>
          </ul>
        </nav>

        {/* 検索とフィルター */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                検索
              </label>
              <input
                type="text"
                placeholder="名前、メール、部署で検索..."
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                役割フィルター
              </label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value as MemberRole | 'all')}
              >
                <option value="all">すべて</option>
                <option value="admin">管理者</option>
                <option value="moderator">モデレーター</option>
                <option value="member">メンバー</option>
                <option value="observer">オブザーバー</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                アクティビティフィルター
              </label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={activityFilter}
                onChange={(e) => setActivityFilter(e.target.value as ActivityLevel | 'all')}
              >
                <option value="all">すべて</option>
                <option value="very_active">非常にアクティブ</option>
                <option value="active">アクティブ</option>
                <option value="moderate">中程度</option>
                <option value="inactive">非アクティブ</option>
              </select>
            </div>
          </div>
        </div>

        {/* メンバー統計 */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow p-4">
            <p className="text-sm text-gray-500">総メンバー数</p>
            <p className="text-2xl font-bold text-gray-900">{sampleMembers.length}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-4">
            <p className="text-sm text-gray-500">アクティブ</p>
            <p className="text-2xl font-bold text-green-600">
              {sampleMembers.filter(m => m.activityLevel === 'very_active' || m.activityLevel === 'active').length}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-4">
            <p className="text-sm text-gray-500">検索結果</p>
            <p className="text-2xl font-bold text-blue-600">{filteredMembers.length}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-4">
            <p className="text-sm text-gray-500">今月の新規</p>
            <p className="text-2xl font-bold text-purple-600">12</p>
          </div>
        </div>

        {/* メンバー一覧テーブル */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    メンバー
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    部署
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    役割
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    アクティビティ
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    貢献度
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    最終アクティブ
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    アクション
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredMembers.map((member) => (
                  <tr key={member.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {member.name}
                        </div>
                        <div className="text-sm text-gray-500">
                          {member.email}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{member.department}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <RoleBadge role={member.role} />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <ActivityBadge level={member.activityLevel} />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        投稿: {member.postsCount} | 回答: {member.answersCount}
                      </div>
                      <div className="text-sm text-gray-500">
                        👍 {member.helpfulVotes}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatDate(member.lastActiveAt)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button className="text-blue-600 hover:text-blue-900 mr-3">
                        編集
                      </button>
                      <button className="text-gray-600 hover:text-gray-900">
                        詳細
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredMembers.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">該当するメンバーが見つかりませんでした</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

// 役割バッジコンポーネント
function RoleBadge({ role }: { role: MemberRole }) {
  const styles = {
    admin: 'bg-red-100 text-red-800',
    moderator: 'bg-purple-100 text-purple-800',
    member: 'bg-blue-100 text-blue-800',
    observer: 'bg-gray-100 text-gray-800',
  };

  const labels = {
    admin: '管理者',
    moderator: 'モデレーター',
    member: 'メンバー',
    observer: 'オブザーバー',
  };

  return (
    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${styles[role]}`}>
      {labels[role]}
    </span>
  );
}

// アクティビティバッジコンポーネント
function ActivityBadge({ level }: { level: ActivityLevel }) {
  const styles = {
    very_active: 'bg-green-100 text-green-800',
    active: 'bg-blue-100 text-blue-800',
    moderate: 'bg-yellow-100 text-yellow-800',
    inactive: 'bg-gray-100 text-gray-800',
  };

  const labels = {
    very_active: '非常にアクティブ',
    active: 'アクティブ',
    moderate: '中程度',
    inactive: '非アクティブ',
  };

  return (
    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${styles[level]}`}>
      {labels[level]}
    </span>
  );
}

// 日付フォーマット関数
function formatDate(date: Date): string {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (days === 0) return '今日';
  if (days === 1) return '昨日';
  if (days < 7) return `${days}日前`;
  if (days < 30) return `${Math.floor(days / 7)}週間前`;
  if (days < 365) return `${Math.floor(days / 30)}ヶ月前`;
  return `${Math.floor(days / 365)}年前`;
}
