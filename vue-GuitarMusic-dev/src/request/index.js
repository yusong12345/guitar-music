import axios from "axios";
import store from "@/store";

const instance = axios.create({
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    }
})

/* 项目大部分为get请求，封装一个统一的处理错误、传递参数和url的get方法 */
function handleError(error) {
    if (error.response) {
        // 请求成功发出且服务器也响应了状态码，但状态代码超出了 2xx 的范围
        Promise.reject({
            data: error.response.data,
            code: 10000,
            msg: '请求错误'
        })
    } else if (error.request) {
        Promise.reject({
            data: null,
            code: 10001,
            msg: '无响应'
        })
    } else {
        Promise.reject({
            data: null,
            code: 10002,
            msg: error.message
        })
    }
}

export const get = (url, params) => {
    if (!params) params = {}
    if (store.state.ip)
        params.realIP = store.state.ip
    return instance.get(url, { params })
        .then(res => res.data)
        .catch(error => {
            handleError(error)

        })
}

export const post = (url, data, headers, params) => {
    if (!params) params = {}
    if (store.state.ip)
        params.realIP = store.state.ip
    return instance.post(
        url, data, { headers, params }
    ).then(res => res.data)
        .catch(error => {
            handleError(error)
        })
}

export const getBlob = (url, params, headers) =>
    axios.get(url, { params, headers, responseType: 'blob' })
        .then((res) => res.data)
        .catch((error) => {
            handleError(error)
        })




export const getIp = () => axios.get('http://47.102.159.133:3333/real')