import fs from 'fs'
import path from 'path'

const postsDirectory = path.join(process.cwd(), 'content/posts')

export async function getAllPosts() {
   // 1. 获取所有 mdx 文件名
   const fileNames = fs.readdirSync(postsDirectory).filter(file => file.endsWith('.mdx'))

   // 2. 异步导入所有文章的 meta 数据
   const allPostsData = await Promise.all(
      fileNames.map(async fileName => {
         const slug = fileName.replace(/\.mdx$/, '')
         // 动态导入模块，并从中获取 meta
         const { meta } = await import(`@/content/posts/${fileName}`)
         return {
            slug,
            ...meta,
         }
      })
   )

   // 3. 按日期对所有文章进行降序排序（最新的在最前面）
   return allPostsData.sort((a, b) => {
      // 直接比较 Date 对象更可靠
      return new Date(b.date) - new Date(a.date)
   })
}
