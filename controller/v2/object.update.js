import utils from '#utils';
import npath from 'node:path';
import fs from 'node:fs/promises';
const handler = async (ctx) => {
    const { resource, id } = ctx.params;
    const err = await utils.vali.val(`${resource}.update`, { ...ctx.body });
    if (err) throw new Error(err);
    const filepath = npath.join(process.cwd(), 'service', `${resource}.js`);
    if (!(await fs.exists(filepath))) throw new Error('service not found ');
    const { update } = await import(filepath);
    if (!update) throw new Error('service not impament ');
    const result = await update({ ...ctx.body, id: id });
    const cache_key = `${resource}:${id}`;
    await utils.redis.del(cache_key);
    // todo: publish event
    ctx.body = result;
};
export const path = ':resource/:id';
export const methods = ['patch'];
export const handlers = [handler];

export default { handlers, methods, path };
