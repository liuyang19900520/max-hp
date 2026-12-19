import type { Metadata } from 'next';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: '刘洋 Liu Yang · Maxwell’s RobotLife',
  description:
    '软件工程师刘洋的作品集，涵盖 iOS 应用、云端服务和自动化工具。浏览项目、技术实践、书架与简历。',
  icons: { icon: '/maxwell.svg' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
