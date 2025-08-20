const arr=[1, 23, 4, 1, 6, 7, 4, 6]
const removeDuplicates =(arr)=>{
    return[...new Set(arr)]
}
const removeDuplicatesHardWay =(arr)=>{
    const result=[]
  arr.forEach((val)=>{
    if (!result.indexOf(val)===-1){
        result.push(val)
    }

  })
  return result
}
const result=removeDuplicates(arr);
console.log('result:>>',result)

const result1=removeDuplicatesHardWay(arr);
console.log('result:>>',result1)