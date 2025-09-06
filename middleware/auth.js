export default async (ctx, next) => {
    console.log('entry auth check');

    const token = ctx.request.header.token;
    if (!token) {
        ctx.status = 401;
        ctx.body = { code: 401, message: 'token is required' };
        return;
    }
    await next();
    console.log('leave auth check');
};
