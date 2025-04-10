import { notFound } from 'next/navigation'
import { getPost, getAllPosts } from '@/lib/posts'

export async function generateStaticParams() {
   const posts = await getAllPosts()
   return posts.map(post => ({
      slug: post.slug,
   }))
}

export default async function Page({ params }) {
   const { slug } = await params
   const post = await getPost(slug)

   if (!post) {
      notFound()
   }

   const { default: Content } = await import(`@/content/posts/${post.slug}.mdx`)

   return (
      <div className="min-h-screen bg-white dark:bg-gray-900">
         <main className="max-w-4xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
            <article className="prose dark:prose-invert max-w-none">
               <Content />
            </article>
         </main>
      </div>
   )
}
