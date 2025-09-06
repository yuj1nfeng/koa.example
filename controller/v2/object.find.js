import utils from '#utils';

const handler = async (ctx) => {
    const { resource, id } = ctx.params;
    const cache_key = `${resource}:${id}`;
    const exists = await utils.redis.exists(cache_key);
    if (exists) {
        const value = await utils.redis.get(cache_key);
        ctx.body = JSON.parse(value);
        return;
    }
    const model = utils.sequelize.models.get(resource);
    if (!model) throw new Error('model not found');
    const result = await model.findOne({ where: { id: id } });
    if (result == null) throw new Error('object not found');
    await utils.redis.set(cache_key, JSON.stringify(result.dataValues));
    ctx.body = result.dataValues;
};

export const path = ':resource/:id';
export const methods = ['get'];
export const handlers = [handler];
export default { handlers, methods, path };
