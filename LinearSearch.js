const Array = [1,2,5,7,8,9,10,12];
const key = 8;

function LinearSearch(Array,key){
    for(let i=0;i<Array.length;i++){
        if(Array[i] == key)
            return i;
    }
    return -1;
}

console.log(LinearSearch(Array,key))