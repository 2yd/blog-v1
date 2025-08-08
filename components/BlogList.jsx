import { getPost, getAllPosts } from '@/lib/posts'

export default async function BlogList() {
   const posts = await getAllPosts()

   return (
      <div className="space-y-8">
         {posts.map(post => (
            <article className="border-b border-gray-200  pb-8" key={post.slug}>
               <h2 className="text-2xl font-semibold mb-2">
                  <a
                     href={`/blog/${post.slug}`}
                     className="hover:text-blue-600"
                  >
                     {post.title}
                  </a>
               </h2>
               <p className="text-gray-600 mb-4">{post.summary}</p>
               <div className="flex items-center text-sm text-gray-500">
                  <span>{post.date}</span>
                  <span className="mx-2">•</span>
                  <span>3 分钟阅读</span>
               </div>
            </article>
         ))}
      </div>
   )
}
