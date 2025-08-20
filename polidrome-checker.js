const string = "racecar";
//const checkIfPolidrome = (string) => {//
// const reversedStr = string.split("").reverse().join("");//
// return reversedStr === string;//
//}

//const normaliseString=(string)=>{
    //return string.toLowerCase().replace(/[^a-z09]/g,"");
//}//
//const checkIfPolidrome = (string) => {
 //const checkIfPolidrome = (string) => {//
  //const str=normaliseString(string);
    //let i = 0;
  //let j = string.length - 1;
  //while (i < j) {
    //if (string[i] !== string[j]) {
      //return false;
    //}
    //i++;
    //j--;
  //}
 //return true;
//}; return true;//
//};

const normaliseString = (string) => {
    return string.toLowerCase().replace(/[^a-z0-9]/g, "");
}

// const checkIfPolidrome = (string) => {
//     const str = normaliseString(string);

//     let i = 0;
//     let j = str.length - 1;

//     while(i < j) {
//         if(str[i] !== str[j]){
//             return false;
//         }

//         i++; 
//         j--;
//     }

//     return true;
// }

//const normaliseString = (string) => {
  //  return string.toLowerCase().replace(/[^a-z0-9]/g, "");
//}

// const checkIfPolidrome = (string) => {
//     const str = normaliseString(string);

//     let i = 0;
//     let j = str.length - 1;

//     while(i < j) {
//         if(str[i] !== str[j]){
//             return false;
//         }

//         i++; 
//         j--;
//     }

//     return true;
// }

const checkIfPolidrome = (string) => {
    const str = normaliseString(string);

    for(let i = 0; i < Math.floor(str.length / 2); i++){
        if(str[i] !== str[str.length - 1 - i]) {
            return false;
        }
    }

    return true;
}

const isPolidrome = checkIfPolidrome(string);
console.log(`${string} -> ${isPolidrome}`);
