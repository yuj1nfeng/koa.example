import utils from '#utils';

const handler = async (ctx) => {
    const { resource, id } = ctx.params;
    const result = await utils.mongo.deleteOne(resource, id);
    ctx.body = result;
};

export const path = ':resource/:id';
export const methods = ['delete'];
export const handlers = [handler];

export default { handlers, methods, path };
