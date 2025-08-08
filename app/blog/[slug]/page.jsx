import { notFound } from 'next/navigation'
import { getAllPosts } from '@/lib/posts'

// generateStaticParams 保持不变，它依赖的 getAllPosts 现在依然能正常工作
export async function generateStaticParams() {
   const posts = await getAllPosts()
   return posts.map(post => ({
      slug: post.slug,
   }))
}

// generateMetadata 现在也直接从 mdx 模块导入 meta
export async function generateMetadata({ params }) {
   const { slug } = await params
   try {
      const { meta } = await import(`@/content/posts/${slug}.mdx`)
      return {
         title: `${meta.title} | 22Percent`,
         description: meta.summary,
      }
   } catch (e) {
      return {
         title: '文章未找到',
      }
   }
}

// --- 页面主组件 ---
export default async function Page({ params }) {
   const { slug } = await params
   let Content
   let meta

   try {
      // 在一次导入中，同时获取默认导出的组件和具名导出的 meta 对象
      const postModule = await import(`@/content/posts/${slug}.mdx`)
      Content = postModule.default
      meta = postModule.meta
   } catch (e) {
      // 如果 import 失败 (比如文件不存在), 则显示 404
      notFound()
   }

   // 确保 meta 和 Content 都存在
   if (!meta || !Content) {
      notFound()
   }

   return (
      <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
         <main className="max-w-4xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
            <header className="mb-8">
               <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-center mb-4">
                  {meta.title}
               </h1>
               <div className="text-center text-gray-500 dark:text-gray-400">
                  <span>发布于 {meta.date}</span>
                  {meta.author && <span> • 作者: {meta.author}</span>}
               </div>
            </header>

            <article className="prose dark:prose-invert max-w-none">
               <Content />
            </article>
         </main>
      </div>
   )
}
