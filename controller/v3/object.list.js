import utils from '#utils';

const handler = async (ctx) => {
    const { resource } = ctx.params;
    const filter = utils.mongo.buildFilter(ctx.request.body);
    const { page } = ctx.query;
    if (page == undefined) {
        const result = await utils.mongo.query(resource, filter);
        ctx.body = result;
        return;
    }
    const limit = parseInt(ctx.query.limit) || 10;
    const skip = (page - 1) * limit;
    const result = await utils.mongo.paginate(resource, filter, parseInt(limit), skip);
    ctx.body = result;
};

export const path = ':resource/list';
export const methods = ['post'];
export const handlers = [handler];

export default { handlers, methods, path };
