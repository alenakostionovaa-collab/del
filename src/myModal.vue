<script setup>
const props =defineProps({
    modelValue:Boolean
})
const emit = defineEmits(['update:modelValue'])
const exitEmit = ()=>{
    emit('update:modelValue',false)
}

</script>

<template>

    <div class="modal-background" @click="exitEmit" v-if="modelValue" >
        <div class="modal_model_window">
             <slot></slot>
            <button  @click="exitEmit">exit</button>
        </div>
    </div>
    <div class="modal">
        <div class="modal__background"></div>
        <div class="modal__content-right">
            <h3 class="modal__content-right__title"></h3>
        </div>
    </div>

</template>
<style>
.modal_model_background{
    position: fixed;
    display: flex;
    width: 100%;
    height: 100%;
    justify-content: center;
    align-items: center;
    background-color:black ;

}
.modal_model_window{
    position: relative;
    border-radius: 5px;
    padding: 30px;
    background-color: aliceblue;
}

</style>