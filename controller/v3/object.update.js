import utils from '#utils';

const handler = async (ctx) => {
    const { resource, id } = ctx.params;
    const doc = await utils.mongo.findOne(resource, id);
    if (!doc) throw new Error('404', '数据不存在');
    // const data = await utils.schemaValidate(`${resource}.update`, ctx.request.body, { allowUnknown: true });
    const data = ctx.request.body;
    await utils.mongo.updateOne(resource, id, data);
    const result = await utils.mongo.findOne(resource, id);
    ctx.body = result;
};

export const path = ':resource/:id';
export const methods = ['patch'];
export const handlers = [handler];

export default { handlers, methods, path };
