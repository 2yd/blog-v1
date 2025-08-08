import Link from 'next/link'

export function useMDXComponents(components) {
   return {
      ...components,
      // 自定义标题样式
      h1: ({ children }) => (
         <h1 className="text-4xl font-bold mb-8 mt-4 [&>a]:text-inherit [&>a]:no-underline">
            {children}
         </h1>
      ),
      h2: ({ children }) => (
         <h2 className="text-3xl font-semibold mb-6 mt-8 [&>a]:text-inherit [&>a]:no-underline">
            {children}
         </h2>
      ),
      h3: ({ children }) => (
         <h3 className="text-2xl font-semibold mb-4 mt-6 [&>a]:text-inherit [&>a]:no-underline">
            {children}
         </h3>
      ),
      // 自定义段落样式
      p: ({ children }) => (
         <p className="text-lg leading-relaxed mb-6 text-gray-700 dark:text-gray-300">
            {children}
         </p>
      ),
      // 自定义列表样式
      ul: ({ children }) => (
         <ul className="list-disc list-inside mb-6 space-y-2">{children}</ul>
      ),
      ol: ({ children }) => (
         <ol className="list-decimal list-inside mb-6 space-y-2">{children}</ol>
      ),
      // 自定义链接样式
      a: ({ href, children }) => (
         <Link
            href={href}
            className="text-blue-600 dark:text-blue-400 hover:underline"
         >
            {children}
         </Link>
      ),
      // 自定义代码块样式
      code: ({ children }) => (
         <code className="bg-gray-100 dark:bg-gray-800 rounded-md px-2 py-1 text-sm font-mono">
            {children}
         </code>
      ),
      // 自定义代码块容器
      pre: ({ children }) => (
         <pre className="bg-gray-100 dark:bg-gray-800 rounded-lg p-4 mb-6 overflow-x-auto">
            {children}
         </pre>
      ),
      // 自定义引用样式
      blockquote: ({ children }) => (
         <blockquote className="border-l-4 border-blue-500 pl-4 italic my-6 text-gray-700 dark:text-gray-300">
            {children}
         </blockquote>
      ),
   }
}
