

/*Standard way to create a class in JS */
class Animal{
    /**Constructor: 
     * Create and initialize an object created from a class or a blueprint function
     * First method called automatically when you use the new keyword to instantiate (create) a new object.
     */
    constructor(animal, age, sex, kingdom){
        // 'this' refer to the class itself
        this.animal = animal;
        this.age = age;
        this.sex = sex;
        this.kingdom = kingdom;
    }

    animalKingdom(){
         console.log(this.kingdom)
    }
       
    addAge(increm){
        this.age + increm
        console.log(`age has been incremented to ${increm}`)
    }
}

/**Function Factory:
 *  A function that return an object literal, the function itself served as a constructor.
 *  It does need to use the new keyword
 */
function Player(name, level){
    return{
        name : name,
        level : level,

        sayHi(){
            console.log(`Hi ${name}`)
        },

        increaseLevel(incre){
            level = incre + level
            console.log(`level has increase to '${incre}`)
        }
    }
}

/**Object-Oriented Programming Pillars 
 *  Encapsulation: the technique of hiding the data and functions that operate on class members
 *  Inheritance: inherit the properties and emthods of other classes
 *  Polymorphism: Multiple classes extends to one another
 *  Abstraction: Showing only essential information to the user and hiding the complex implementation details
 *  In JS, itdoesnt have any keyword like abstraction, instead this is achieve by duck typing
*/

//Encapsulation
class BankAccount{
    //# private field
    #amount = 9
   
    constructor(valInit){
        this.#amount = valInit
    }
    
    type(){
        console.log(typeof(this.#amount))
    }

    setVal(val){
        this.#amount = val
    }

    getVal(){
        return this.#amount
    }
}

//Inheritance
class Dawg extends Animal{
    constructor(breed){
        super("dawg", 12, "male", 'Mammalia?') // the consturcot of the parent class
        this.breed = breed
    }

    bark(){
        console.log('arf arf awoo')
    }        
}

//Abstraction

class Duck{
    #duckwalk(){
        console.log("duckWalk")
    }
    costurctor(type){
        this.type = type
    }

    walk(){
        this.#duckwalk()
    }
}