import type { Metadata } from 'next';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: '刘洋 Liu Yang · Maxwell’s RobotLife',
  description: '刘洋的软件作品与读书记录。浏览项目、微信读书公开书架和个人简历。',
  icons: { icon: '/sprig.svg' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
