type Post = {
    slug: string;
    title: string;
    excerpt: string;
    body: string
}

export const posts: Post[] = [
    { slug: 'hello-nuxt', title: 'hello nuxt', excerpt: 'my first post', body: 'it works...' },
    { slug: 'why-ssr', title: 'why ssr', excerpt: 'pages that load fast', body: 'because....' },
]

type Comment = {
    slug?: string;
    name: string;
    text: string;
    date: string
}

export const comments: Comment[] = [];