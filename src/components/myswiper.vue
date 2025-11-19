<template>
    <div class="chart">
        <h3 class="title">全国</h3>
        <!-- 下面的是固定的格式 -->
        <!-- swiperOptions是配置选项，需要在data里初始化 -->
        <swiper :options="swiperOptions">
            <!-- 用for渲染 -->
            <!-- 下面的内容就可以以轮播图的形式呈现了 -->
          <swiper-slide v-for="(item,index) in imgs" :key="index">
              <img :src="item.image" alt="">
          </swiper-slide>
          <!-- <swiper-slide>
              <div style="height: 100px; width: 100%; background-color: aquamarine; padding: 10px;">hello</div>
          </swiper-slide>
          <swiper-slide>
              <div style="height: 100px; width: 100%; background-color: antiquewhite; padding: 10px;">hello</div>
          </swiper-slide> -->
      </swiper>
    </div>
</template>

<script >

import { Swiper,SwiperSlide } from "vue-awesome-swiper"
import axios from "axios"
import "swiper/swiper-bundle.css"//这个就是横向滚的样式
export default{
    components:{
        //轮播图组件也要注入才能使用

        Swiper,
        SwiperSlide
    },
    data(){
        return{
            swiperOptions:{},//配置现在是空
            imgs:[]//用来放图片
        }
    },
    //网络请求，获取图片数组
    mounted(){
        axios.get("http://localhost:3000/api/ncovimg").then(res =>{
            console.log(res);
            this.imgs = res.data.result
        })
    }
}
</script>

<style scoped>
.chart{
    width: 100%;
    background: #fff;
    /* 避免了由内边距撑开容器本身大小的问题 */
    box-sizing: border-box;
    padding: 10px;
}
.chart .title{
    font-size: 15px;
}
.title img{
    width: 100%;
}
</style>