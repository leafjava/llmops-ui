// 1.接口超时,100s
// 2.不需要写api前缀,比如http://localhost:5000
// 3.我们经常使用get和post,需要对着两个方法进行封装
// 4.每次获取数据都要使用response.json()才可以获取数据,需要封装
import { Message } from '@arco-design/web-vue'
import { apiPrefix,httpCode } from '@/config'

// 1.超时时间为100s
const TIME_OUT = 100000
console.log(apiPrefix)

// 2.基础的配置
const baseFetchOptions = {
	method:'GET',
	mode:'cors',
	credentials:'include',
	headers:new Headers({
		'Content-Type':'application/json'
	}),
	redirect:'follow'
}

// 3. fetch参数类型
type FetchOptionType = Omit<RequestInit,'body'> & {
	params?:Record<string,any>,
	body?:BodyInit | Record<string,any> | null
}

// 4.封装基础的fetch请求
const baseFetch = <T>(url:string,fetchOptions:FetchOptionType):Promise<T> => {
	// 5.将所有的配置信息合并起来
	// return new Promise<T>((resolve,reject) => {

	// })
	const options: typeof baseFetchOptions & FetchOptionType = Object.assign({},
		baseFetchOptions,
		fetchOptions
	)

	// 组装url
	let urlWithPrefix = `${apiPrefix}${url.startsWith('/') ? url : `/${url}`}`

	// 解构出对应的请求方法、params、body参数
	const {method,params,body} = options
	// 如果请求是GET方法,并且传递了params参数
	if(method === 'GET' && params){
		const paramsArray:string[] = []
		Object.keys(params).forEach(key => {
			// key=value&key2=value2
			paramsArray.push(`${key}=${encodeURIComponent(params[key])}`)
		})
		// 1.https://immoc.com/?name=imooc&
		// 2.https://imooc.com?key1=value2
		if(urlWithPrefix.search(/\?/) === -1){
			urlWithPrefix += `?${paramsArray.join('&')}`
		} else {
			urlWithPrefix += `&${paramsArray.join('&')}`
		}

		delete options.params
	}

	// 9.处理post传递的数据
	if(body){
		options.body = JSON.stringify(body)
	}

	// 10.同时发起两个Promise(或者是说两个操作,看谁先返回,就先结束)
	return Promise.race([
		// 11.使用定时器来检测是否超时
		new Promise((resolve, reject) => {
			setTimeout(()=>{
				reject("接口已超时")
			}, TIME_OUT)
		}),
		// 12.发起一个正常请求
		new Promise((resolve,reject) => {
			globalThis
				.fetch(urlWithPrefix,options as RequestInit)
				.then(async (res) => {
					const json = await res.json()
					if(json.code === httpCode.success){
						resolve(json)
					} else {
						Message.error(json.message || '请求出错')
						reject(new Error(json.message || '请求出错'))
					}
					// resolve(res.json())
				}).catch(err => {
					Message.error(err.message || '请求出错')
					reject(err)
				})
		})
	]) as Promise<T>

}

export const request = <T>(url:string,options = {}) => {
	return baseFetch<T>(url,options)
}

export const get = <T>(url:string,options={}) => {
	return request<T>(url,Object.assign({},options,{
		method:'GET'
	}))
}

export const post = <T>(url:string,options = {}) => {
	return request<T>(url,Object.assign({},options,{method:'POST'}))
}