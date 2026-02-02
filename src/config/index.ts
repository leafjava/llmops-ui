// api请求接口前缀
// 开发环境使用代理，生产环境使用实际地址
export const apiPrefix: string = import.meta.env.DEV ? '/api' : 'http://localhost:5000'