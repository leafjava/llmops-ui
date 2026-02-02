<template>
	<a-button @click="debug">发起请求</a-button>
</template>
<script setup>
import {post} from '@/utils/request'
async function debug(){
	console.log('debug')
	const response = await post('/apps/d27689bd-e829-4a1b-ab39-9e6895d22cf6/debug',{
		body:{
			query:'你好,你是谁'
		}
	})
	console.log(response)
}
</script>
<style scoped>
	
</style>