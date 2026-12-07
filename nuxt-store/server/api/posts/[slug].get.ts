export default defineEventHandler((event) => {
    const slug = getRouterParam(event, 'slug');
    const post = posts.find(post => post.slug === slug);
    if(!post) {
        throw createError({
            status: 404, 
            statusText: 'Post not found',
        });
    }
    
    return {
        ...post,
        comment: comments.filter(comment => comment.slug === slug),
    }
});