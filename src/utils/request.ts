// 1.接口超时,100s
// 2.不需要写api前缀,比如http://localhost:5000
// 3.我们经常使用get和post,需要对着两个方法进行封装
// 4.每次获取数据都要使用response.json()才可以获取数据,需要封装
import { apiPrefix } from '@/config'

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

// fetch参数类型
type FetchOptionType = Omit<RequestInit,'body'> & {
	params?:Record<string,any>,
	body?:BodyInit | Record<string,any> | null
}

// 2.封装基础的fetch请求
const baseFetch = <T>(url:string,fetchOptions:FetchOptionType):Promise<T> => {
	// 将所有的配置信息合并起来
	// return new Promise<T>((resolve,reject) => {

	// })
	const options: typeof baseFetchOptions & FetchOptionType = Object.assign({},
		baseFetchOptions,
		fetchOptions
	)

	// 组装url
	let urlWithPrefix = `${apiPrefix}${url}`
}