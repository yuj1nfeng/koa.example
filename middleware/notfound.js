export default (ctx, next) => {
    console.log('entry notfound');
    if (!ctx.path.startsWith('/api')) {
        ctx.status = 301;
        ctx.redirect('/404.html');
        console.log('leave notfound');
        return;
    }
    ctx.status = 404;
    ctx.body = { code: 404, message: 'api not found' };
    return;
};
