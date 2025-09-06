import { koaBody } from 'koa-body';

export default koaBody({
    multipart: true,
    formidable: { maxFileSize: 2 * 1024 * 1024 * 1024, keepExtensions: true },
    parsedMethods: ['POST', 'GET', 'PATCH', 'DELETE', 'PUT'],
});
