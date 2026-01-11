'use client';

import { useState } from 'react';
import Link from 'next/link';
import { samplePosts } from '@/data/communityData';
import { PostType, PostStatus } from '@/types/community';

/**
 * 投稿管理画面
 * コミュニティ投稿の一覧、承認、モデレーション
 */
export default function PostsManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<PostType | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<PostStatus | 'all'>('all');

  // フィルタリング処理
  const filteredPosts = samplePosts.filter(post => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.authorName.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesType = typeFilter === 'all' || post.type === typeFilter;
    const matchesStatus = statusFilter === 'all' || post.status === statusFilter;

    return matchesSearch && matchesType && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ヘッダー */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">
              投稿管理
            </h1>
            <Link
              href="/"
              className="text-blue-600 hover:text-blue-800 text-sm font-medium"
            >
              ← ホームに戻る
            </Link>
          </div>
          <p className="mt-1 text-sm text-gray-500">
            コミュニティ投稿のモデレーションと管理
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
                className="inline-block py-4 px-1 border-b-2 border-transparent font-medium text-sm text-gray-500 hover:text-gray-700 hover:border-gray-300"
              >
                メンバー管理
              </Link>
            </li>
            <li>
              <Link
                href="/community/admin/posts"
                className="inline-block py-4 px-1 border-b-2 border-blue-600 font-medium text-sm text-blue-600"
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
                placeholder="タイトル、内容、投稿者で検索..."
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                投稿種類フィルター
              </label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value as PostType | 'all')}
              >
                <option value="all">すべて</option>
                <option value="question">質問</option>
                <option value="discussion">ディスカッション</option>
                <option value="share">共有</option>
                <option value="announcement">お知らせ</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                ステータスフィルター
              </label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as PostStatus | 'all')}
              >
                <option value="all">すべて</option>
                <option value="pending">承認待ち</option>
                <option value="approved">承認済み</option>
                <option value="flagged">フラグ付き</option>
                <option value="archived">アーカイブ</option>
              </select>
            </div>
          </div>
        </div>

        {/* 投稿統計 */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow p-4">
            <p className="text-sm text-gray-500">総投稿数</p>
            <p className="text-2xl font-bold text-gray-900">{samplePosts.length}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-4">
            <p className="text-sm text-gray-500">承認待ち</p>
            <p className="text-2xl font-bold text-yellow-600">
              {samplePosts.filter(p => p.status === 'pending').length}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-4">
            <p className="text-sm text-gray-500">承認済み</p>
            <p className="text-2xl font-bold text-green-600">
              {samplePosts.filter(p => p.status === 'approved').length}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-4">
            <p className="text-sm text-gray-500">注目投稿</p>
            <p className="text-2xl font-bold text-blue-600">
              {samplePosts.filter(p => p.isFeatured).length}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-4">
            <p className="text-sm text-gray-500">検索結果</p>
            <p className="text-2xl font-bold text-purple-600">{filteredPosts.length}</p>
          </div>
        </div>

        {/* 投稿一覧 */}
        <div className="space-y-4">
          {filteredPosts.map((post) => (
            <div key={post.id} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {post.title}
                    </h3>
                    {post.isFeatured && (
                      <span className="text-yellow-500">⭐</span>
                    )}
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                    <span>{post.authorName}</span>
                    <span>•</span>
                    <PostTypeBadge type={post.type} />
                    <span>•</span>
                    <span>{formatDate(post.createdAt)}</span>
                  </div>
                </div>
                <PostStatusBadge status={post.status} />
              </div>

              <p className="text-gray-700 mb-4 line-clamp-2">
                {post.content}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <span>👁 {post.viewsCount}</span>
                  <span>👍 {post.likesCount}</span>
                  <span>💬 {post.commentsCount}</span>
                </div>

                <div className="flex space-x-2">
                  {post.status === 'pending' && (
                    <>
                      <button className="px-4 py-2 bg-green-600 text-white text-sm rounded hover:bg-green-700">
                        承認
                      </button>
                      <button className="px-4 py-2 bg-red-600 text-white text-sm rounded hover:bg-red-700">
                        却下
                      </button>
                    </>
                  )}
                  {post.status === 'approved' && !post.isFeatured && (
                    <button className="px-4 py-2 bg-yellow-500 text-white text-sm rounded hover:bg-yellow-600">
                      注目投稿に設定
                    </button>
                  )}
                  {post.isFeatured && (
                    <button className="px-4 py-2 bg-gray-500 text-white text-sm rounded hover:bg-gray-600">
                      注目解除
                    </button>
                  )}
                  <button className="px-4 py-2 bg-orange-500 text-white text-sm rounded hover:bg-orange-600">
                    フラグ
                  </button>
                  <button className="px-4 py-2 bg-gray-200 text-gray-700 text-sm rounded hover:bg-gray-300">
                    詳細
                  </button>
                </div>
              </div>

              {post.tags.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {post.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <p className="text-gray-500">該当する投稿が見つかりませんでした</p>
          </div>
        )}
      </main>
    </div>
  );
}

// 投稿種類バッジコンポーネント
function PostTypeBadge({ type }: { type: PostType }) {
  const styles = {
    question: 'bg-purple-100 text-purple-800',
    discussion: 'bg-blue-100 text-blue-800',
    share: 'bg-green-100 text-green-800',
    announcement: 'bg-red-100 text-red-800',
  };

  const labels = {
    question: '質問',
    discussion: 'ディスカッション',
    share: '共有',
    announcement: 'お知らせ',
  };

  return (
    <span className={`px-2 py-1 text-xs font-semibold rounded ${styles[type]}`}>
      {labels[type]}
    </span>
  );
}

// ステータスバッジコンポーネント
function PostStatusBadge({ status }: { status: PostStatus }) {
  const styles = {
    pending: 'bg-yellow-100 text-yellow-800',
    approved: 'bg-green-100 text-green-800',
    flagged: 'bg-red-100 text-red-800',
    archived: 'bg-gray-100 text-gray-800',
  };

  const labels = {
    pending: '承認待ち',
    approved: '承認済み',
    flagged: 'フラグ付き',
    archived: 'アーカイブ',
  };

  return (
    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${styles[status]}`}>
      {labels[status]}
    </span>
  );
}

// 日付フォーマット関数
function formatDate(date: Date): string {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const days = Math.floor(hours / 24);

  if (hours < 1) return 'たった今';
  if (hours < 24) return `${hours}時間前`;
  if (days < 7) return `${days}日前`;
  if (days < 30) return `${Math.floor(days / 7)}週間前`;
  return `${Math.floor(days / 30)}ヶ月前`;
}
