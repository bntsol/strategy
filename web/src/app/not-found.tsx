import Link from "next/link";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center space-y-4">
        <p className="text-6xl font-bold text-gray-300 dark:text-gray-700">
          404
        </p>
        <h1 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
          요청하신 페이지를 찾을 수 없습니다
        </h1>
        <p className="text-gray-500 dark:text-gray-400">
          주소를 확인하거나 홈으로 돌아가세요.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 mt-4 px-5 py-2.5 rounded-lg bg-brand-600 dark:bg-brand-500 text-white font-medium hover:bg-brand-700 dark:hover:bg-brand-600 transition-colors"
        >
          <Home size={18} />
          홈으로 돌아가기
        </Link>
      </div>
    </div>
  );
}
