import utils from '#utils';
import * as bun from 'bun';
import { extname } from 'node:path';

const handler = async (ctx) => {
    const file = ctx.request.files.file;
    const key = `${bun.randomUUIDv7()}${extname(file.originalFilename)}`;
    await utils.s3.putFile(key, file.filepath);
    const url = utils.s3.getPublicUrl(key);
    ctx.body = url;
};

export const path = 'file';
export const methods = ['put'];
export const handlers = [handler];

export default { handlers, methods, path };
