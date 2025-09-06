import Koa from 'koa';
import loadRouters from 'yujf-koa.router.loader';
import middleware from './middleware';

const app = new Koa();
const router = await loadRouters('controller', { prefix: '/api' });
for (const s of router.stack) console.log(`\x1b[33m load router: ${s.methods.toString().toLowerCase()}\t${s.path} ✔\x1b[0m `);

app.use(middleware.statics);
app.use(middleware.error);
app.use(middleware.cors);
app.use(middleware.body);
app.use(middleware.parser);

// app.use(middleware.auth);
app.use(middleware.warp);
app.use(router.routes()).use(router.allowedMethods());
app.use(middleware.notfound);
export default app;

app.listen(9999, () => console.log('server is running at 9999'));