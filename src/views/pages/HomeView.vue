<template>
	<div>
		<!-- <p>这是主页</p>
		<p>数值是:{{counterStore.count}}</p>
		<p>双倍数值:{{counterStore.doubleCount}}</p>
		<a-button type="primary" @click="counterStore.increment">数值+1</a-button> -->
		<p>这是主页</p>
		<p>当前登录的账号是:{{accountStore.account.name}}</p>
		<p>当前登录的邮箱是:{{accountStore.account.email}}</p>
		<a-button type="primary" @click="updateName">更新名字</a-button>
		<a-button @click="accountStore.clear">重置</a-button>
		<router-link to="/space/apps">跳转到应用列表</router-link>
	</div>
</template>
<script setup>
// import {useCounterStore} from '@/stores/counter'
// const counterStore = useCounterStore()
import {useAccountStore} from '@/stores/account'
const accountStore = useAccountStore()
console.log('accountStore', accountStore)

function updateName() {
	accountStore.update({name:'小小课'})
}
</script>
<style scoped>
	
</style>