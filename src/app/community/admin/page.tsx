'use client';

import { useState } from 'react';
import Link from 'next/link';
import { sampleActivityStats, sampleMembers, samplePosts } from '@/data/communityData';

/**
 * コミュニティ管理ダッシュボード
 * 運営担当者がコミュニティの状況を一覧できる管理画面
 */
export default function CommunityAdminDashboard() {
  const latestStats = sampleActivityStats[0];
  const activeMembers = sampleMembers.filter(m => m.activityLevel === 'very_active' || m.activityLevel === 'active');
  const pendingPosts = samplePosts.filter(p => p.status === 'pending');
  const featuredPosts = samplePosts.filter(p => p.isFeatured);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ヘッダー */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">
              コミュニティ管理ダッシュボード
            </h1>
            <Link
              href="/"
              className="text-blue-600 hover:text-blue-800 text-sm font-medium"
            >
              ← ホームに戻る
            </Link>
          </div>
          <p className="mt-1 text-sm text-gray-500">
            生成AIコミュニティの運営管理ツール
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
                className="inline-block py-4 px-1 border-b-2 border-blue-600 font-medium text-sm text-blue-600"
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

        {/* 統計カード */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="総メンバー数"
            value={latestStats.totalMembers}
            change={`+${latestStats.newMembers}名 (今月)`}
            changeType="positive"
          />
          <StatCard
            title="アクティブメンバー"
            value={latestStats.activeMembers}
            change={`${((latestStats.activeMembers / latestStats.totalMembers) * 100).toFixed(1)}%`}
            changeType="neutral"
          />
          <StatCard
            title="今月の投稿数"
            value={latestStats.totalPosts}
            change={`質問: ${latestStats.totalQuestions}件`}
            changeType="neutral"
          />
          <StatCard
            title="エンゲージメント率"
            value={`${latestStats.engagementRate}%`}
            change="前月比 -0.4%"
            changeType="negative"
          />
        </div>

        {/* メインコンテンツグリッド */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* 承認待ち投稿 */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">
                承認待ち投稿
              </h2>
              <span className="bg-yellow-100 text-yellow-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                {pendingPosts.length}件
              </span>
            </div>
            <div className="space-y-4">
              {pendingPosts.length > 0 ? (
                pendingPosts.map(post => (
                  <div key={post.id} className="border-b border-gray-200 pb-3 last:border-0 last:pb-0">
                    <h3 className="text-sm font-medium text-gray-900 mb-1">
                      {post.title}
                    </h3>
                    <p className="text-xs text-gray-500 mb-2">
                      投稿者: {post.authorName} | {post.type}
                    </p>
                    <div className="flex space-x-2">
                      <button className="text-xs bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700">
                        承認
                      </button>
                      <button className="text-xs bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700">
                        却下
                      </button>
                      <button className="text-xs bg-gray-200 text-gray-700 px-3 py-1 rounded hover:bg-gray-300">
                        詳細
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-gray-500 text-center py-4">
                  承認待ちの投稿はありません
                </p>
              )}
            </div>
            <Link
              href="/community/admin/posts"
              className="mt-4 block text-center text-sm text-blue-600 hover:text-blue-800 font-medium"
            >
              すべての投稿を管理 →
            </Link>
          </div>

          {/* 注目投稿 */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">
                注目投稿
              </h2>
              <span className="text-xs text-gray-500">
                {featuredPosts.length}件
              </span>
            </div>
            <div className="space-y-4">
              {featuredPosts.map(post => (
                <div key={post.id} className="border-b border-gray-200 pb-3 last:border-0 last:pb-0">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-sm font-medium text-gray-900 mb-1">
                        {post.title}
                      </h3>
                      <p className="text-xs text-gray-500 mb-2">
                        {post.authorName} | 閲覧: {post.viewsCount} | いいね: {post.likesCount}
                      </p>
                    </div>
                    <span className="text-yellow-500 text-lg">⭐</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* アクティブメンバー */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">
                アクティブメンバー
              </h2>
              <span className="text-xs text-gray-500">
                {activeMembers.length}名
              </span>
            </div>
            <div className="space-y-3">
              {activeMembers.slice(0, 5).map(member => (
                <div key={member.id} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {member.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {member.department} | {member.role}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-medium text-gray-900">
                      {member.postsCount + member.answersCount}投稿
                    </p>
                    <p className="text-xs text-gray-500">
                      👍 {member.helpfulVotes}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <Link
              href="/community/admin/members"
              className="mt-4 block text-center text-sm text-blue-600 hover:text-blue-800 font-medium"
            >
              すべてのメンバーを表示 →
            </Link>
          </div>

          {/* クイックアクション */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              クイックアクション
            </h2>
            <div className="space-y-3">
              <button className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 text-sm font-medium">
                新規アナウンスを投稿
              </button>
              <button className="w-full bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 text-sm font-medium">
                イベントを作成
              </button>
              <button className="w-full bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 text-sm font-medium">
                レポートをエクスポート
              </button>
              <button className="w-full bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 text-sm font-medium">
                メンバーを招待
              </button>
            </div>
          </div>
        </div>

        {/* 最近のアクティビティタイムライン */}
        <div className="mt-8 bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            最近のアクティビティ
          </h2>
          <div className="space-y-4">
            <ActivityItem
              time="10分前"
              user="山田太郎"
              action="が投稿を作成しました"
              target="「ChatGPTでの業務効率化の具体例を教えてください」"
            />
            <ActivityItem
              time="1時間前"
              user="佐藤花子"
              action="が投稿を承認しました"
              target="「議事録自動生成のワークフロー」"
            />
            <ActivityItem
              time="2時間前"
              user="鈴木一郎"
              action="がコミュニティに参加しました"
              target=""
            />
            <ActivityItem
              time="3時間前"
              user="田中美咲"
              action="がコメントを投稿しました"
              target="「生成AIの社内ガイドライン策定について」"
            />
          </div>
        </div>
      </main>
    </div>
  );
}

// 統計カードコンポーネント
function StatCard({
  title,
  value,
  change,
  changeType
}: {
  title: string;
  value: number | string;
  change: string;
  changeType: 'positive' | 'negative' | 'neutral';
}) {
  const changeColor =
    changeType === 'positive' ? 'text-green-600' :
    changeType === 'negative' ? 'text-red-600' :
    'text-gray-600';

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-sm font-medium text-gray-500 mb-2">{title}</h3>
      <p className="text-3xl font-bold text-gray-900 mb-1">{value}</p>
      <p className={`text-sm ${changeColor}`}>{change}</p>
    </div>
  );
}

// アクティビティアイテムコンポーネント
function ActivityItem({
  time,
  user,
  action,
  target
}: {
  time: string;
  user: string;
  action: string;
  target: string;
}) {
  return (
    <div className="flex items-start space-x-3 pb-4 border-b border-gray-200 last:border-0 last:pb-0">
      <div className="flex-shrink-0 w-2 h-2 mt-2 bg-blue-600 rounded-full"></div>
      <div className="flex-1">
        <p className="text-sm text-gray-900">
          <span className="font-medium">{user}</span>
          <span className="text-gray-600">{action}</span>
          {target && <span className="text-gray-800"> {target}</span>}
        </p>
        <p className="text-xs text-gray-500 mt-1">{time}</p>
      </div>
    </div>
  );
}
