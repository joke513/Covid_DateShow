<template>
    <div class="info">

        <p class="title">
            <i></i>
            病毒信息
        </p>
        <div class="content">
            <!-- 这里就是把那些信息呈现在页面上 -->
            <p>{{ covidinfo19.note1 }}</p>
            <p>{{ covidinfo19.note2 }}</p>
            <p>{{ covidinfo19.note3 }}</p>
            <p>{{ covidinfo19.remark1 }}</p>
            <p>{{ covidinfo19.remark2 }}</p>
            <p>{{ covidinfo19.remark3 }}</p>
        </div>

    </div>
</template>

<script >
//请求网络
import axios from "axios"

export default{

    data(){
        //这个就是用来响应的数据
        return{
            covidinfo19:{
                note1:"",
                note2:"",
                note3:"",
                remark1:"",
                remark2:"",
                remark3:""
            }
        }
    },
    mounted(){
        //这里就是获取服务器的数据
        axios.get("http://localhost:3000/api/ncov").then(res =>{
            // console.log(res);//这一行的作用就是方便我们去找接口
            //然后就是把服务器的数据传到我们的程序中
            this.covidinfo19 = {
                note1:res.data.newslist[0].desc.note1,
                note2:res.data.newslist[0].desc.note2,
                note3:res.data.newslist[0].desc.note3,
                remark1:res.data.newslist[0].desc.note1,
                remark2:res.data.newslist[0].desc.note2,
                remark3:res.data.newslist[0].desc.note3

            }
        })
    }
}
</script>

<style scoped>
.info{
    /* rem:可以根据页面大小动态调整 */
    padding: 0.16rem;
    background-color: #fff;
    border-bottom: 1px solid #f1f1f1;

}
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
.content{
    padding: 0.06rem 0.16rem;

}
.content p{
    font-size: 13px;
    margin:5px;

}
</style>