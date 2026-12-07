export default defineEventHandler(async (event) => {
    const slug = getRouterParam(event, 'slug');
    const body = await readBody<{ name: string; text: string; }>(event);
    if (!body?.text?.trim()) {
        throw createError({
            status: 404,
            statusText: 'Comment is empty',
        });
    }
    const comment = {
        slug, name: body.name || 'Anonymous',
        text: body.text, date: new Date().toISOString(),
    }
    comments.push(comment);
    return comment;
});