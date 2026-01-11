'use client';

import Link from 'next/link';
import { sampleActivityStats, sampleEvents } from '@/data/communityData';

/**
 * 統計・分析画面
 * コミュニティのアクティビティ統計とイベント管理
 */
export default function AnalyticsPage() {
  const stats = sampleActivityStats;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ヘッダー */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">
              統計・分析
            </h1>
            <Link
              href="/"
              className="text-blue-600 hover:text-blue-800 text-sm font-medium"
            >
              ← ホームに戻る
            </Link>
          </div>
          <p className="mt-1 text-sm text-gray-500">
            コミュニティアクティビティの詳細分析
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
                className="inline-block py-4 px-1 border-b-2 border-transparent font-medium text-sm text-gray-500 hover:text-gray-700 hover:border-gray-300"
              >
                投稿管理
              </Link>
            </li>
            <li>
              <Link
                href="/community/admin/analytics"
                className="inline-block py-4 px-1 border-b-2 border-blue-600 font-medium text-sm text-blue-600"
              >
                統計・分析
              </Link>
            </li>
          </ul>
        </nav>

        {/* 月次統計テーブル */}
        <div className="bg-white rounded-lg shadow mb-8">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">
              月次アクティビティレポート
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    期間
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    総メンバー
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    アクティブ
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    新規参加
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    投稿数
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    質問数
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    回答数
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    平均応答時間
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    エンゲージメント率
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {stats.map((stat, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {stat.period}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {stat.totalMembers}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {stat.activeMembers}
                      <span className="text-gray-500 ml-1">
                        ({((stat.activeMembers / stat.totalMembers) * 100).toFixed(0)}%)
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600">
                      +{stat.newMembers}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {stat.totalPosts}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {stat.totalQuestions}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {stat.totalAnswers}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {stat.averageResponseTime}分
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {stat.engagementRate}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* グラフと主要指標 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* トレンドグラフ（簡易版） */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              メンバー数推移
            </h2>
            <div className="space-y-4">
              {stats.map((stat, index) => (
                <div key={index}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm text-gray-600">{stat.period}</span>
                    <span className="text-sm font-medium text-gray-900">
                      {stat.totalMembers}名
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: `${(stat.totalMembers / 125) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* エンゲージメント分析 */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              エンゲージメント分析
            </h2>
            <div className="space-y-4">
              {stats.map((stat, index) => (
                <div key={index}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm text-gray-600">{stat.period}</span>
                    <span className="text-sm font-medium text-gray-900">
                      {stat.engagementRate}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${
                        stat.engagementRate >= 65 ? 'bg-green-600' :
                        stat.engagementRate >= 55 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${stat.engagementRate}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* イベント管理セクション */}
        <div className="bg-white rounded-lg shadow mb-8">
          <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">
              イベント管理
            </h2>
            <button className="px-4 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700">
              新規イベント作成
            </button>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {sampleEvents.map((event) => (
                <div
                  key={event.id}
                  className="border border-gray-200 rounded-lg p-4 hover:border-blue-500 transition"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-base font-semibold text-gray-900">
                          {event.title}
                        </h3>
                        <EventTypeBadge type={event.type} />
                      </div>
                      <p className="text-sm text-gray-600 mb-3">
                        {event.description}
                      </p>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <span className="text-gray-500">日時:</span>
                          <p className="font-medium text-gray-900">
                            {formatEventDate(event.date)}
                          </p>
                        </div>
                        <div>
                          <span className="text-gray-500">時間:</span>
                          <p className="font-medium text-gray-900">
                            {event.duration}分
                          </p>
                        </div>
                        <div>
                          <span className="text-gray-500">参加者:</span>
                          <p className="font-medium text-gray-900">
                            {event.participantsCount}/{event.maxParticipants}名
                          </p>
                        </div>
                        <div>
                          <span className="text-gray-500">形式:</span>
                          <p className="font-medium text-gray-900">
                            {event.isOnline ? 'オンライン' : '対面'}
                          </p>
                        </div>
                      </div>
                      {event.location && (
                        <p className="text-sm text-gray-500 mt-2">
                          📍 {event.location}
                        </p>
                      )}
                      {event.meetingLink && (
                        <p className="text-sm text-blue-600 mt-2">
                          🔗 {event.meetingLink}
                        </p>
                      )}
                    </div>
                    <div className="flex space-x-2 ml-4">
                      <button className="px-3 py-1 bg-gray-200 text-gray-700 text-sm rounded hover:bg-gray-300">
                        編集
                      </button>
                      <button className="px-3 py-1 bg-red-100 text-red-700 text-sm rounded hover:bg-red-200">
                        削除
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* レポートエクスポート */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            レポートエクスポート
          </h2>
          <p className="text-sm text-gray-600 mb-4">
            コミュニティアクティビティのデータをCSVまたはPDF形式でダウンロードできます。
          </p>
          <div className="flex space-x-4">
            <button className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium">
              CSVでエクスポート
            </button>
            <button className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium">
              PDFでエクスポート
            </button>
            <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
              メール送信
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

// イベント種類バッジコンポーネント
function EventTypeBadge({ type }: { type: 'workshop' | 'webinar' | 'meetup' | 'training' }) {
  const styles = {
    workshop: 'bg-purple-100 text-purple-800',
    webinar: 'bg-blue-100 text-blue-800',
    meetup: 'bg-green-100 text-green-800',
    training: 'bg-orange-100 text-orange-800',
  };

  const labels = {
    workshop: 'ワークショップ',
    webinar: 'ウェビナー',
    meetup: 'ミートアップ',
    training: 'トレーニング',
  };

  return (
    <span className={`px-2 py-1 text-xs font-semibold rounded ${styles[type]}`}>
      {labels[type]}
    </span>
  );
}

// イベント日時フォーマット関数
function formatEventDate(date: Date): string {
  return new Intl.DateTimeFormat('ja-JP', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}
