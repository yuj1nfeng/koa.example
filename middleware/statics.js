import statics from 'koa-static';

export default statics('./public', { index: 'index.html', gzip: true });
