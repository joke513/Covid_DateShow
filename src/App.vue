<template>
  <div id="app">
    <!-- 头部图片 -->
    <Header />
    <!-- 信息部分 -->
    <Covid19info />
    <!-- 数据统计部分 -->
    <casenum />
    <!-- 地图部分 -->
    <Map />
    <!-- 轮播图部分 -->
    <myswiper />
    
  </div>
</template>

<script>
//要把各个组件引用进来
import Header from "./components/Header.vue"
import Covid19info from "./components/Covid19info.vue"
import casenum from "./components/casenum.vue"
import Map from "./components/map.vue"
import myswiper from "./components/myswiper.vue"
export default {
  name: 'App',
  components: {
    //要把各个组件都注入这里
    Header,
    Covid19info,
    casenum,
    Map,
    myswiper

    
  }
}
</script>

<style>

</style>
