import utils from '#utils';

const handler = async (ctx) => {
    const { resource } = ctx.params;
    // const data = await utils.schemaValidate(`${resource}.add`, ctx.request.body, { allowUnknown: true });
    const data = ctx.request.body;
    const result = await utils.mongo.insertOne(resource, data);
    ctx.body = result;
};

export const path = ':resource';
export const methods = ['post'];
export const handlers = [handler];

export default { handlers, methods, path };
