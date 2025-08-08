import Image from 'next/image'
import BlogList from '@/components/BlogList'
export default function Home() {
   return (
      <main className="min-h-screen p-8 max-w-4xl mx-auto">
         {/* 头部区域 */}
         <div className="mb-12">
            <h1 className="text-4xl font-bold mb-4">22Percent</h1>
            <p className="text-gray-600">22% 的博客</p>
         </div>

         {/* 文章列表 */}
        <BlogList />
      </main>
   )
}
