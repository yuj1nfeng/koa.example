import utils from '#utils';
const handler = async (ctx) => {
    const { resource, id } = ctx.params;
    const model = utils.sequelize.models.get(resource);
    if (!model) throw new Error('model not found');
    const result = await model.findOne({ where: { id: id } });
    if (result == null) throw new Error('not found');
    await result.destroy();
    const cache_key = `${resource}:${id}`;
    await utils.redis.del(cache_key);
    // todo: publish event
    ctx.body = true;
};
export const path = ':resource/:id';
export const methods = ['delete'];
export const handlers = [handler];

export default { handlers, methods, path };
