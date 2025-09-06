import utils from '#utils';
import npath from 'node:path';
import fs from 'node:fs/promises';

const handler = async (ctx) => {
    const { resource } = ctx.params;
    const err = await utils.vali.val(`${resource}.creates`, { ...ctx.request.body });
    if (err) throw new Error(err);
    const filepath = npath.join(process.cwd(), 'service', `${resource}.js`);
    if (!(await fs.exists(filepath))) throw new Error('service not found ');
    const { create } = await import(filepath);
    if (!create) throw new Error('service not impament ');
    const result = await create(ctx.request.body);
    // todo: publish event
    ctx.body = result;
};

export const path = ':resource';
export const methods = ['post'];
export const handlers = [handler];

export default { handlers, methods, path };
