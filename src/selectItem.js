import { defineStore } from "pinia";
import { computed,ref } from "vue";
export const storeItem = defineStore('select',()=>{
    const productArray = ref([
    {id:1,name:'apple',type:'fruit',price:12},
     {id:2,name:'banana',type:'fruit',price:1223},
      {id:3,name:'carrot',type:'vegetable',price:1},
])

// const computedItem = computed(()=>{
//     let result = productArray.value
//     result= result.push(
//           {
//             id:Date.now(),
//             name:modelInputName.value
//         }

//     )
//      modelInputName = ''
//     return result
// })
const errorArray =ref({
    name:'',
    price:'',
    category:''
})
const functionSelect=()=>{

    errorSelect();

    addItem()
}
const errorPrice = ref(null)
const errorSelect =()=>{
    let validate = true
    if(!modelInputName.value){
        errorArray.value.name='add name'
        validate=false
    }
    console.log(errorPrice.value);
    if(errorPrice.value <= 0 || errorPrice.value === null){

         errorArray.value.price='add price'
        validate=false
    }


 return validate
}

const modelInputName= ref('')
const addItem =()=>{
    if(modelInputName.value && errorPrice.value){
          productArray.value.push(
        {
            id:Date.now(),
            name:modelInputName.value,
            price:errorPrice.value,
        })
           modelInputName.value = ''
           errorPrice.value=''
    }
}

const removeItem = (id)=>{
     productArray.value=productArray.value.filter(item=>item.id !== id)

}

const adit = (id)=>{
  const selectItem =  productArray.value.find(item =>item.id===id)
   newSelect= prompt( selectItem.name)
  if(newSelect !== null && newSelect.trim() !== ''){

  }
  selectItem.name=newSelect
}

return{
    productArray,
    modelInputName,
    addItem,
    removeItem,
    adit,
    errorArray,
    errorSelect,
    functionSelect,
    errorPrice


}
})