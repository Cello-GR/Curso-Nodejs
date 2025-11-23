class Person{
    constructor(name){
        this.name = name;
    }

    sayMyName(){
        return `Hello, i'm ${this.name}!`;
    }
}

module.exports = {
    Person,
};
