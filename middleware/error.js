export default async (ctx, next) => {
    console.log('entry error');

    try {
        await next();
    } catch (err) {
        // 根据错误类型设置状态码
        ctx.status = 200;

        // 生产环境隐藏敏感信息
        // const is_dev = process.env['env'] === 'dev';
        const is_dev = true;
        ctx.body = {
            code: err.code || ctx.status,
            message: is_dev ? err.message : '服务器繁忙，请稍后重试',
            stack: is_dev ? err.stack : null, // 开发环境显示堆栈
        };

        // 记录错误（可集成 Sentry/Winston）
        // console.error(`[${new Date().toISOString()}] ${ctx.method} ${ctx.url}`, err);
        // console.log(err);
    }
    console.log('leave error');
};
