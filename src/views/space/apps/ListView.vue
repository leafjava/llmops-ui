<template>
	<div>
		<p>这里是AI应用列表</p>
		<p>数值是:{{counterStore.count}}</p>
		<router-link to="/home">返回主页</router-link>
	</div>
</template>
<script setup>
import {useCounterStore} from '@/stores/counter'
const counterStore = useCounterStore()

</script>
<style scoped>
	
</style>