<script setup>
import { storeItem } from './selectItem';
const store = storeItem()

import { ref } from 'vue';
import myModal from './myModal.vue';
const modelInput = ref(false);
// const modelInput = ref('')
console.log(store);

</script>

<template>
    <div>

         <button @click="store.functionSelect">select</button>
        <div v-if="store.errorArray.name" style="color:brown;" >{{ store.errorArray.name}}</div>
        <input  placeholder="name" v-model="store.modelInputName">
         <div v-if="store.errorArray.price" style="color:brown;" >{{ store.errorArray.price}}</div>
        <input type="" placeholder="price" v-model="store.errorPrice"  >
        <div v-for="(item,index) in store.productArray" :key="item.id">
            {{ item.name }}{{ item.type }}{{ item.price }}
            <button @click="store.adit(item.id)">adit</button>
            <button @click="store.removeItem(item.id)">del</button>



        </div>


        <button @click="modelInput =true"> open Modal</button>
        <myModal v-model="modelInput" >
            <div>
                <p> distinctio repellat. Praesentium, nemo quas!</p>
            </div>
        </myModal>
    </div>
</template>
