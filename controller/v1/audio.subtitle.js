import fs from 'node:fs/promises';
import nodepath from 'node:path';

/**
 * 将 Whisper 的 JSON 响应转换为 SRT 字符串
 * @param {Array<{id:number,start:number,end:number,text:string}>} segments OpenAI 返回的 segments
 * @returns {string} SRT 格式
 */
function segmentsToSrt(segments) {
    return segments
        .map((seg, i) => {
            const s = formatTime(seg.start);
            const e = formatTime(seg.end);
            return `${i + 1}\n${s} --> ${e}\n${seg.text.trim()}\n`;
        })
        .join('\n');
}

/**
 * 秒转 HH:MM:SS,mmm
 * @param {number} seconds
 * @returns {string}
 */
function formatTime(seconds) {
    const date = new Date(seconds * 1000);
    const hh = String(date.getUTCHours()).padStart(2, '0');
    const mm = String(date.getUTCMinutes()).padStart(2, '0');
    const ss = String(date.getUTCSeconds()).padStart(2, '0');
    const ms = String(date.getUTCMilliseconds()).padStart(3, '0');
    return `${hh}:${mm}:${ss},${ms}`;
}

/**
 * 处理音频并调用 OpenAI Whisper 生成字幕
 * 需要配置环境变量 OPENAI_API_KEY
 * @param {string} filePath 上传后的临时文件路径
 * @returns {{srt:string, segments:Array}}
 */
async function transcribe(filePath) {
    const apiKey = process.env['DEEPSEEK_API_KEY'];
    if (!apiKey) throw new Error('缺少 OPENAI_API_KEY');

    const fileData = await fs.readFile(filePath);
    const form = new FormData();
    form.append('file', new Blob([fileData]), nodepath.basename(filePath));
    form.append('model', 'whisper-1');
    form.append('response_format', 'verbose_json');

    const res = await fetch('https://api.openai.com/v1/audio/transcriptions', {
        method: 'POST',
        headers: { Authorization: `Bearer ${apiKey}` },
        body: form,
    });

    if (!res.ok) throw new Error(`OpenAI 请求失败: ${res.status} ${await res.text()}`);

    const json = await res.json();
    const segments = json.segments ?? [];
    const srt = segmentsToSrt(segments);
    return { srt, segments };
}

/**
 * Koa 路由处理函数
 * 接收 multipart 表单字段 audio
 */
const handler = async (ctx) => {
    const file = ctx.request.files?.file;

    // koaBody 已保存到临时路径
    const { filepath, size, mimetype } = file;
    if (size > 50 * 1024 * 1024) throw new Error('文件大小超出 50MB 限制');

    const { srt, segments } = await transcribe(filepath);

    // 返回 JSON，前端可自行下载 SRT
    ctx.body = {
        code: 0,
        message: 'success',
        data: {
            srt,
            segments,
        },
    };

    // 可选: 删除临时文件
    await fs.unlink(filepath).catch(() => {});
};

export const path = 'subtitle';
export const methods = ['post'];
export const handlers = [handler];

export default { path, methods, handlers };
