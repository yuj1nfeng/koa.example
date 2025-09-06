export default async (ctx, next) => {
    console.log('entry warp');
    await next();
    if (ctx.status == 200) {
        ctx.body = { code: 'ok', body: ctx.body };
    }

    console.log('leave warp');
};
