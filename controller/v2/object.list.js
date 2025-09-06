import utils from '#utils';
const handler = async (ctx) => {
    const { resource } = ctx.params;
    const { page } = ctx.query;
    const model = utils.sequelize.models.get(resource);
    if (!model) throw new Error('model not found');
    const filter = utils.cmd.buildSeqFilter(ctx.request.body);
    if (page == undefined) {
        ctx.body = await model.findAll({ where: filter });
        return;
    }
    const limit = parseInt(ctx.query.limit) || 10;
    const skip = (page - 1) * limit;
    const result = await model.findAndCountAll({ where: filter, limit: limit, offset: skip });
    ctx.body = result;
};
export const path = ':resource/list';
export const methods = ['post'];
export const handlers = [handler];

export default { handlers, methods, path };
