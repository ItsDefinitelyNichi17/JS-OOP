

/** Object Literals:
     * A simplest and easy way to create an object in JS
     * Immediately creates and initializes a new object.
     * Does not define a surrounding scope 
 */
const objectLiterals = {
    name : 'chiniu',
    age : 3,
    birthday : "Jan 1, 2001",
    // object literal within a object literal
    favorites: {
        dish : "Chapsuey",
        fruit : "Green Grapes",
        band : "Radiohead",
        music : "Creep",
        color : "black and dark blue",
    },
    // Array within object literal
    pair : [
        ["me", "who"],
        ["life", "death"],
        ["yin", "yang"]
    ],

    // Traditional function
    sayHi : function(){
        console.log("hi")
    },
    //This function is similar to the top, the shorthand version syntactical sugar (prefer)
    sayHello(){
        console.log(`hello ${this.name}`)
    },

    // Not prefered function in object literals, reason below.
    // The value of this of arrow function is permanently set to the value of this in the immediately surrounding scope,
    sayGoodbye : () =>{
        console.log("Good Bye")
        console.log(this.name)
    }
    /**Difference of the arrow function declaration and the shorthand/traditional function
        * The value of the this in arrow function is immediately set to the surrounding scope
        * of where the object literal is declared (LEXICAL). While the shorthand function this value 
        * is defined when it is called. (DYNAMIC)
     */
}
//Accessing property and Methods in Object Literals
objectLiterals.sayHello()
objectLiterals.sayGoodbye()
console.log(objectLiterals.name)

//Accessing Objects within object literal OUTPUT : "Radiohead"
console.log(objectLiterals.favorites.band)

//Accessing Arrays within Object literals OUTPUT: [yin, yang]
console.log(objectLiterals.pair[2])

//This objects referts to the classes.js
const animal = new Animal('dog', 10, 'male', 'mammalia')
animal.animalKingdom()

const player = Player('axi', 44)

player.increaseLevel(3)

const bankAcc = new BankAccount(20)

bankAcc.type()


