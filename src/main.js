import Vue from 'vue'
import App from './App.vue'
import './registerServiceWorker'
import "./assets/css/common.css"
import echarts from "./plugins/echarts"
import "../node_modules/echarts/map/js/china"
Vue.use(echarts)
Vue.config.productionTip = false

new Vue({
  render: h => h(App),
}).$mount('#app')
