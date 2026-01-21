import Vue from "vue";
import Vuex from 'vuex'
import actions from './actions'
import mutations from './mutations'
Vue.use(Vuex)

const PERSIST_KEY = 'vuex_store'

const loadPersistedState = () => {
    try {
        const raw = window.localStorage.getItem(PERSIST_KEY)
        if (!raw) return {}
        const parsed = JSON.parse(raw)
        return parsed && typeof parsed === 'object' ? parsed : {}
    } catch (e) {
        void e
        return {}
    }
}

const savePersistedState = (partialState) => {
    try {
        window.localStorage.setItem(PERSIST_KEY, JSON.stringify(partialState))
    } catch (e) {
        void e
    }
}

const persisted = loadPersistedState()

const state = {
    /* 播放列表 */
    musicList: [],
    /* 播放状态 */
    isPlay: false,
    /* 当前播放的id */
    currenMusicId: 0,
    /* 当前播放的列表下标 */
    currenIndex: 0,
    /* 播放列表抽屉的状态 */
    drawerMusicList: false,
    /* 播放音乐的总时间和当前时间 */
    currenMusicInfo: {
        totalTime: 0,
        currenTime: 0
    },
    /* 登录态 */
    isLogin: false,
    /* 账号信息 */
    account: persisted.account || {},
    /* 用户信息 */
    profile: persisted.profile || {},
    /* 最近播放列表 */
    historyList: persisted.historyList || [],
    /* 是否为移动设备 */
    isPhone: false,
    /* 喜欢的音乐列表 */
    likeIdList: persisted.likeIdList || [],
    /* 我的歌单，包括创建、收藏 */
    myPlayList: persisted.myPlayList || [],
    /* 播放类型 */
    playType: persisted.playType || 'music',//music,personalFm
    ip: persisted.ip || ''
}

const getters = {
    createPlaylist(state) {
        // 创建的歌单
        return state.isLogin ? (state.myPlayList || []).filter((item) => item.userId === state.profile.userId) : []
    },
    subscribePlaylist(state) {
        // 收藏的歌单
        return state.isLogin ? (state.myPlayList || []).filter((item) => item.userId !== state.profile.userId) : []
    },
    userId(state) {
        return state.isLogin ? state.profile.userId : 0
    }
}

const store = new Vuex.Store({
    state,
    mutations,
    actions,
    getters,
    plugins: [
        (store) => {
            store.subscribe((_mutation, state) => {
                savePersistedState({
                    isLogin: state.isLogin,
                    account: state.account,
                    profile: state.profile,
                    historyList: state.historyList,
                    isPhone: state.isPhone,
                    likeIdList: state.likeIdList,
                    playType: state.playType,
                    myPlayList: state.myPlayList,
                    ip: state.ip
                })
            })
        }
    ]
})

export default store