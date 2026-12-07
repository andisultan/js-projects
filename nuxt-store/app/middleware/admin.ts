export default defineNuxtRouteMiddleware(() => {
    const token = useCookie('admin-token');
    if (!token.value) return navigateTo('/login');
});