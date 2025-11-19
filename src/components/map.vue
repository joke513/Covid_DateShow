<template>
    <div class="map">
        <p class="title">
            <i></i>
            疫情地图
        </p>
        <div class="my-map" id="my-map"></div>
    </div>
</template>

<script>
import axios from "axios"
export default{
    mounted(){
        //数据过滤
        //我们需要
        axios.get("http://localhost:3000/api/country").then(res =>{
            console.log(res);
            let allcitys = [];
            for(let i = 0; i < res.data.retdata.length; i++ ){
                var temp = {
                    name:res.data.retdata[i].xArea,
                    value:res.data.retdata[i].curConfirm
                }
                allcitys.push(temp);
            }
            console.log(allcitys);
            // id 地图数据
            this.$charts.chinaMap("my-map", allcitys)
        })

        
    }
}
</script>

<style scoped>
.title{
    font-size: 0.17rem;
    
}
.title i{
    display: inline-block;
    width: 0.04rem;
    height: 0.16rem;
    margin-right: 0.03rem;
    vertical-align: middle;
    background: #4169e2;
}
.map{
    /* rem:可以根据页面大小动态调整 */
    padding: 0.16rem;
    background-color: #fff;
    border-bottom: 1px solid #f1f1f1;

}
.my-map{
    width: 375px;
    height:400px;
}
</style>