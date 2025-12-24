  const cd={name:'DSA',greet:function(){console.log(this.name)}}
const english=Object.assign(cd,{eng:'abc'})
console.log(english.__proto__)
console.log(Object.getPrototypeOf(english))

