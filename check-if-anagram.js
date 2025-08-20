
const normalizeString = (string) => {
    return string.toLowerCase().replace(/[^a-z0-9]/g, "").split("").sort().join("");
}

const checkIfAnagram =(first,second)=>{

       
    console.log('normalizeString(first):>>',normalizeString(first))
     console.log('normalizeString(second):>>',normalizeString(second))
    return normalizeString(first)===normalizeString(second)
    
     
}

const checkIfAnagramHardWay =(first,second)=>{
const normalize=(string)=>{
    return string.toLowerCase().replace(/[^a-z0-9]/g, "")

}
first=normalize(first)
second=normalize(second)
console.log('first:>>',first)
console.log('second:>>',second)
if(first.length !== second.length)return false;

const counter={}

for (let char in first){
    counter[char]=(counter[char]||0)+1;
   
}
for (let char in second){
    if(!counter[char]){
        return false
    }else{
        counter[char]--
    }
   
}


return true
}



//const result=checkIfAnagram('Astronomer','Moon starer')
//console.log('result:>>',result)
const result1=checkIfAnagram('Astronomer','Moon starer')
console.log('result:>>',result1)
