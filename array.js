// // // // // // // // // // // // Checks if a value is an array.
// // // // // // // // // // // console.log(Array.isArray('array'));
// // // // // // // // // // // console.log(Array.isArray([1,2,3]))


// // // // // // // // // // // // push() → add at end
// // // // // // // // // // // let array1=[1,2]
// // // // // // // // // // // array1.push(3)
// // // // // // // // // // // console.log(array1);


// // // // // // // // // // // // pop() → remove from end
// // // // // // // // // // // let array2=[1,2,3,4]
// // // // // // // // // // // array2.pop()


// // // // // // // // // // // // unshift() → add at start
// // // // // // // // // // // let array3=[1,2,3,4]
// // // // // // // // // // // array3.unshift(0)
// // // // // // // // // // // console.log(array3)


// // // // // // // // // // // // shift() → remove from start
// // // // // // // // // // // let array4=[1,2,3,4]
// // // // // // // // // // // array4.shift(0)
// // // // // // // // // // // console.log(array3)


// // // // // // // // // // // // splice() → add/remove/replace anywhere
// // // // // // // // // // // // splice(index, deleteCount, item1, item2)
// // // // // // // // // // // let arr = [10,20,30,40];
// // // // // // // // // // // arr.splice(1, 2,8);
// // // // // // // // // // // console.log(arr);

// // // // // // // // // // // // out = [10, 8, 40]


// // // // // // // // // // // //slice
// // // // // // // // // // // //extract part of array and retur new array
// // // // // // // // // // // const arr1 = [10, 20, 30, 40, 50];
// // // // // // // // // // // console.log(arr.slice(1, 3)); 
// // // // // // // // // // // // [20, 30]

// // // // // // // // // // // // indexOf()  
// // // // // // // // // // // // Returns index of item (first match).
// // // // // // // // // // // [1,2,3].indexOf(2) 
// // // // // // // // // // // // out=1

// // // // // // // // // // // // . lastIndexOf()
// // // // // // // // // // // // Searches from end.


// // // // // // // // // // // // 9. includes()
// // // // // // // // // // // // Returns true/false.
// // // // // // // // // // // [1,2,3].includes(2) // true



// // // // // // // // // // // // 10. find()
// // // // // // // // // // // // Returns first element that matches condition.
// // // // // // // // // // // [10, 20, 30].find(x => x > 15);
// // // // // // // // // // // //out=20


// // // // // // // // // // // // 12. findLast() (ES2023)
// // // // // // // // // // // // Finds last matching element.

// // // // // // // // // // // // findLastIndex()


// // // // // // // // // // // // ever
// // // // // // // // // // // // return true if all element match
// // // // // // // // // // // [2,4,6].every(x => x % 2 === 0) // true


// // // // // // // // // // // //join
// // // // // // // // // // // //converts array to srting
// // // // // // // // // // //     ["a","b","c"].join("-") // "a-b-c"

// // // // // // // // // // // //split
// // // // // // // // // // // "a-b-c".split("-") // ["a","b","c"]




















// // // // // // // // // // // Add 10% GST to every price

// // // // // // // // // //  const array=[100,200,300]

// // // // // // // // // // // array.forEach((n)=>{ 
// // // // // // // // // // //     console.log(n);
    
// // // // // // // // // // // })
// // // // // // // // // // const final=[]
// // // // // // // // // // let sum=0
// // // // // // // // // // array.forEach((nu)=>{
// // // // // // // // // //     // sum=sum+nu
// // // // // // // // // //     final.push(nu+nu*0.10)
// // // // // // // // // // })
// // // // // // // // // // console.log(final);

// // // // // // // // // // // const fruits = ["apple", "banana", "mango"];

// // // // // // // // // // // fruits.forEach((fruit,index)=>{

// // // // // // // // // // //     console.log(fruit,index);
    

// // // // // // // // // // // })


// // // // // // // // // // // const nums = [1,2,3,4,5,6,7,8];
// // // // // // // // // // // let count=0

// // // // // // // // // // // nums.forEach(n=>{
// // // // // // // // // // // if(n%2===0)count++
// // // // // // // // // // // })

// // // // // // // // // // // console.log(count);


// // // // // // // // // // // Modify array values in-place
// // // // // // // // // // // let scores = [10, 20, 30];

// // // // // // // // // // // scores.forEach((num,index,arr)=>{
// // // // // // // // // // //     arr[index]=num*2
// // // // // // // // // // //     //arr=reference to the original array (scores)
    
// // // // // // // // // // // })
// // // // // // // // // // // console.log(scores);


// // // // // // // // // // // const words = ["js", "react", "nodejs", "html", "css"];

// // // // // // // // // // // words.forEach(w => {
// // // // // // // // // // //   if (w.length > 5) console.log(w);
// // // // // // // // // // // });


// // // // // // // // // // // let total = 0;

// // // // // // // // // // // [1, 2, 3].map(n => total += n);

// // // // // // // // // // // console.log(total);
// // // // // // // // // // // console.log(se);


// // // // // // // // //  const arr=[{na:'b'}]
// // // // // // // // //   const newarr=arr.map(n=>n.na='B')
// // // // // // // // //   console.log(arr)
// // // // // // // // //   console.log(newarr);
 
// // // // // // // // //  const num=[1,2,3,4]

// // // // // // // // // const nu2=JSON.parse(JSON.stringify(num))
// // // // // // // // // nu2[2]=10

// // // // // // // // //  console.log(num,nu2);



// // // // // // // // const nums = [1,2,3,4,5.3,null];

// // // // // // // // let secon=nums.filter(Boolean)

// // // // // // // // console.log(secon);

// // // // // // // function ab(n){
// // // // // // //     return new Promise((reolve ,reject)=>{
// // // // // // // reolve(n)
// // // // // // //     })
// // // // // // // }
// // // // // // // ab('h1')
// // // // // // // .then((re)=>{
// // // // // // //     console.log(re);
// // // // // // //     return ab('h2')  
// // // // // // // })
// // // // // // // .then((re)=>{
// // // // // // //     console.log(re);
// // // // // // //     return ab('h3')
    
// // // // // // // })
// // // // // // // .then(re=>console.log(re)
// // // // // // // )

// // // // // // function a(){
// // // // // //     let b=10
// // // // // //     function c(){
// // // // // //         let d=2
// // // // // //         console.log(b);
        
// // // // // //     }
  
    
// // // // // //     c()

// // // // // // }
// // // // // // a()

// // // // // const person = {
// // // // //   name: "Govind",
// // // // //   age: 25,
// // // // //   city: "Kochi"
// // // // // }; 
// // // // // for(let key in person){
// // // // //     console.log(key);
// // // // //     console.log(person[key]);
    
    
// // // // // }

// // // // const numbers = [10, 20, 30];
// // // // for (let index in numbers){
// // // //     console.log(numbers[index]);
    
// // // // }
// // // const fruits = ["apple", "banana", "mango"];
// // // for (let frut of fruits){
// // //     console.log(fruits);
    
// // // }

// // const word="heloworld"
// // for (let words of word){
// //     console.log(word);
    
// // }

//     const arr = [1, 2, 3];
//     const duplicate=[...arr]
//     console.log(duplicate);     
    
//     const a = [1, 2];
// const b = [3, 4];
// const result=[...a,...b]
// console.log(result);
// const rr=JSON.parse(JSON.stringify())

const obj = {
  value: 10,
  show: function() {
    console.log(this.value);
  }
};
obj.show();  