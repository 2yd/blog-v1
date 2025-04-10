import fs from 'fs'
import path from 'path'

const postsDirectory = path.join(process.cwd(), 'content/posts')

export async function getAllPosts() {
  const fileNames = fs.readdirSync(postsDirectory)
  
  return fileNames
    .filter(fileName => fileName.endsWith('.mdx'))
    .map(fileName => ({
      slug: fileName.replace(/\.mdx$/, ''),
      fileName
    }))
}

export async function getPost(slug) {
  const fullPath = path.join(postsDirectory, `${slug}.mdx`)
  
  try {
    await fs.promises.access(fullPath)
    return { slug }
  } catch {
    return null
  }
}