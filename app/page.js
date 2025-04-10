import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen p-8 max-w-4xl mx-auto">
      {/* 头部区域 */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-4">22Percent</h1>
        <p className="text-gray-600">
          22% 的博客
        </p>
      </div>

      {/* 文章列表 */}
      <div className="space-y-8">
        {/* 示例文章卡片 */}
        <article className="border-b border-gray-200  pb-8">
          <h2 className="text-2xl font-semibold mb-2">
            <a href="#" className="hover:text-blue-600">
              欢迎来到我的博客
            </a>
          </h2>
          <p className="text-gray-600 mb-4">
            这是我的第一篇博客文章，在这里我会分享我的技术见解和学习心得。
          </p>
          <div className="flex items-center text-sm text-gray-500">
            <span>2024-04-10</span>
            <span className="mx-2">•</span>
            <span>3 分钟阅读</span>
          </div>
        </article>
      </div>
    </main>
  );
}
