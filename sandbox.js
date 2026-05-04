const name = ["Parker Moon",
            "Larry Gordon",
            "Jamie Lynn", 
            "Jason Verl",
            "Braiden Moon", 
            "Mary Butterworth"] // This is an arry it is used to figure out the month name from the Month number.
let FN = ''
let LN = ''
function namesplit(person) {
NS = person.indexOf(' ')
FN = person.slice(0,NS)
LN = person.slice(NS)
IN = person.slice(0,1)
console.log(``)
console.log(`Name being processed: ${person}`)
console.log(`First Name: ${FN}, Last Name: ${LN}`)
}
function Reverse() {
    console.log(`Reversed Name: ${LN}, ${FN}`)
}
function greeting() {
    console.log(`greeting: Dear ${IN}. ${LN}!`)  
}
function meld(array) {
    namesplit(array)
    Reverse(array)
    greeting(array)
}
name.forEach(meld)



