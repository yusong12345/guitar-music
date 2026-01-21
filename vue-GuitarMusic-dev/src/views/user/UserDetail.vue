<template>
  <!-- 用户详情页 -->
  <div class="user-detail mtop-20" v-loading="isLoading">
    <!-- 头部 -->
    <div class="user-info">
      <div class="img-wrap">
        <img :src="info.avatarUrl" alt="" />
      </div>
      <div class="info-wrap mleft-20">
        <div class="font-24 font-bold">{{ info.nickname }}</div>
        <div class="info-btn">
          <div>
            <Tag :text="`Lv ${level}`" :fontSize="'12px'" :height="'20px'"></Tag>
            <span class="mleft-10 font-14 sex-wrap">
              <i v-if="info.gender == 1" style="color: #3da1d1" class="el-icon-male"></i>
              <i v-else-if="info.gender == 2" style="color: #ea5a95" class="el-icon-female"></i>
            </span>
          </div>
          <div v-if="isLogin && profile.userId == userId">
            <button class="btn btn-white" @click="toUserEdit">
              <i class="el-icon-edit"></i>编辑个人信息
            </button>
          </div>
        </div>
        <div class="div-line"></div>
        <div class="info-num mtop-10">
          <div class="num-item">
            <div class="font-20 font-bold">{{ info.eventCount }}</div>
            <div class="item-text font-12">动态</div>
          </div>
          <div class="num-item">
            <div class="font-20 font-bold">{{ info.follows }}</div>
            <div class="item-text font-12">关注</div>
          </div>
          <div class="num-item">
            <div class="font-20 font-bold">{{ info.followeds }}</div>
            <div class="item-text font-12">粉丝</div>
          </div>
        </div>
        <div class="desc-item mtop-10 font-14">所在地区：{{userArea}}</div>
        <div class="desc-item mtop-10 font-14">
          个人介绍：{{ info.signature }}
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Tag from '@/components/simple/Tag.vue'
const province =require('@/json/province.json')
const city =require('@/json/city.json')
import { getUserDetail } from '@/api/api_user'
import { mapState } from 'vuex'
export default {
  components: { Tag },
  props: {
    id: {
      type: String,
      required: true
    }
  },
  data() {
    return {
      info: {}, //基本信息
      list: [], //歌单列表
      level: 0, //等级
      followed: false,
      offset: 0,
      showTab: 1,
      isLoading:true,
      listeningLogs: [], // 听歌日志列表
      showListeningLogs:[],
      newLog: '' // 新日志内容
    }
  },
  computed: {
    sex() {
      return this.info.gender === 1 ? '男' : '女'
    },
    userId() {
      return this.info.userId
    },
    /* 用户/个人 创建/收藏的歌单 */
    creList() {
      return this.list.filter((item) => item.userId == this.userId)
    },
    subList() {
      return this.list.filter((item) => item.userId !== this.userId)
    },
    userArea(){
      return (this.info.province && this.info.city) ? this.getArea(this.info.province,this.info.city) : '用户已隐藏'
    },
    ...mapState(['profile', 'isLogin'])
  },
  watch: {
    id() {
      this.list = []
      this.isLoading=true
      this.getDetail()
    }
  },
  created() {
  },
  mounted() {
    this.getDetail()
  },
  methods: {
    /* 获取详情信息 */
    async getDetail() {
      const res = await getUserDetail(this.id)
      if (res.code !== 200) return
      this.info = { ...res.profile, userId: res.userId }
      this.level = res.level
      this.followed = res.profile.followed
      this.isLoading=false
    },
    toUserEdit() {
      this.$router.push('/useredit')
    },
    handleMenuClick(index) {
      this.showTab = index + 1
    },
    getArea(_province,_city){
      const provinceObj = province.find(item => item.c==_province)
      const cityObj =city.find(item => item.c == _city)
      console.log(provinceObj);
      const specialProvince =[110000,120000,500000,310000,810000,820000,710000]
      if(specialProvince.find(item=>item==provinceObj.c))
      return `${provinceObj.n}`
      return( !!provinceObj && !!cityObj) ? `${provinceObj.n} ${cityObj.n}`:'用户地区未知'
    }
  }
}
</script>

<style lang="less" scoped>

// 样式范围
@textarea-height: 100px;
@button-padding: 5px 10px;
@list-item-margin: 10px;

// 输入框样式
.textarea1a {
  width: 100%;
  height: @textarea-height;
  margin-bottom: @list-item-margin;
  padding: 10px;
  font-size: 14px;
  border: 1px solid #ccc;
  border-radius: 4px;
  resize: none;
}

// 按钮样式
.listening-logs {
    button {
    margin-right: 10px;
    padding: @button-padding;
    background-color: #007bff;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;

    &:hover {
      background-color: #0056b3;
    }
  }

      // 删除按钮样式
    button.delete {
      background-color: #dc3545;

      &:hover {
        background-color: #c82333;
      }
    }

}
// 列表样式
.logs-list {
  list-style-type: none;
  padding-left: 0;
  margin: 0;
}


// 列表项样式
.logs-list li {
  display: flex;
  justify-content: space-between;
  margin-bottom: @list-item-margin;
  padding: 8px;
  background-color: #f8f9fa;
  border-radius: 4px;
  
  &:nth-child(even) {
    background-color: #e9ecef;
  }

  // 添加 hover 效果
  &:hover {
    background-color: #e2e6ea;
  }
}

// 设置文本区域的边框，focus 时的效果
.textarea1a:focus {
  border-color: #007bff;
  outline: none;
}


.user-info {
  display: flex;

  .img-wrap {
    height: 200px;
    width: 200px;

    img {
      width: 100%;
      height: 100%;
      border-radius: 50%;
    }
  }

  .info-wrap {
    flex: 1;

    .info-btn {
      display: flex;
      justify-content: space-between;
      align-items: center;
      height: 40px;
    }

    .info-num {
      display: flex;

      .num-item {
        width: 80px;
        text-align: center;
        border-right: 1px solid #e6e6e6;

        &:nth-child(3) {
          border: none;
        }

        .item-text {
          color: #676767;
        }
      }
    }

    .desc-item {
      color: #676767;
    }
  }
}

.el-icon-plus {
  color: #ec4141;
}

@media screen and (max-width: 768px) {
  /* .img-wrap{
        display: none;
    } */
}

@media screen and (max-width: 415px) {
  .img-wrap {
    display: none;
  }
}
</style>