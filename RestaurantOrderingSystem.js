class Dish {
    constructor(name, price, type) {
        Object.defineProperty(this, 'name', {
            set(name) {
                if (!name) {
                    throw new Error("can't be empty");
                }
                this._name = name
            },
            get() { return this._name },
            enumerable: false,
            configurable: true
        })
        this.name = name

        Object.defineProperty(this, 'price', {
            set(price) {
                if (price < 0) {
                    throw new Error("can't be less than 0");
                }
                this._price = price
            },
            get() { return this._price },
            enumerable: false,
            configurable: true
        })
        this.price = price

        Object.defineProperty(this, 'type', {
            set(type) {
                if (type !== 'appetizer' && type !== 'entree' && type !== 'dessert') {
                    throw new Error("wrong type");
                }
                this._type = type
            },
            get() { return this._type },
            enumerable: false,
            configurable: true
        })
        this.type = type
    }


}
class Appetizer extends Dish {
    constructor(name, price, type) {
        super(name, price, type)
        this.type = 'appetizer'
    }
}

class Entree extends Dish {
    constructor(name, price, type) {
        super(name, price, type)
        this.type = 'entree'
    }
}
class Dessert extends Dish {
    constructor(name, price, type) {
        super(name, price, type)
        this.type = 'dessert'
    }
}



class Menu {
    #dishes = {}
    constructor() {
        if (new.target === Menu) {
            throw new Error("can't have an instance");
        }
    }
    addDish(dish) {
        if (!(dish instanceof Dish)) {
            throw new Error("need to be an instance of Dish");

        }
        this.#dishes[dish.name] = dish
    }
    removeDish(dishName) {
        if (this.#dishes[dishName]) {
            delete this.#dishes[dishName]
        }
    }
    viewMenu() { return this.#dishes }
}


class AppetizersMenu extends Menu {

    constructor() {
        super()
    }
    addDish(dish) {
        if (dish._type !== 'appetizer') {
            throw new Error(`you need to add this type of dish to another menu`);
        }
        super.addDish(dish)
    }
    removeDish(dishName) {
        super.removeDish(dishName)
    }
    viewMenu() { return super.viewMenu() }
}

class EntreesMenu extends Menu {

    constructor() {
        super()
    }
    addDish(dish) {
        if (dish._type !== 'entree') {
            throw new Error(`you need to add this type of dish to another menu`);
        }
        super.addDish(dish)
    }
    removeDish(dishName) {
        super.removeDish(dishName)
    }
    viewMenu() { return super.viewMenu() }
}

class DessertsMenu extends Menu {

    constructor() {
        super()
    }
    addDish(dish) {
        if (dish._type !== 'dessert') {
            throw new Error(`you need to add this type of dish to another menu`);
        }
        super.addDish(dish)
    }
    removeDish(dishName) {
        super.removeDish(dishName)
    }
    viewMenu() { return super.viewMenu() }
}

class Order {
    #totalPrice = 0
    constructor(customer) {
        if (!(customer instanceof Customer)) {
            throw new Error("no this kind of customer");

        }
        this.customer = customer
        this.dishes = []

    }
    addDish(dishNames, menues) {
        if (!(menues instanceof Menu)) {
            throw new Error("you write wrong menu name");

        }
        const FoundDish = menues.viewMenu()[dishNames.name]
        if (!FoundDish) {
            throw new Error("in menu there is no that kind of food");
        }

        this.dishes.push(FoundDish.name)
        this.#totalPrice += FoundDish.price
    }
    getTotal() {
        return this.#totalPrice
    }
    viewSummary() {
        return {
            customer: this.customer.name,
            items: this.dishes,
            totalprice: this.getTotal()
        }
    }
}


class Customer {
    constructor(name, contactInfo,) {
        this.isAuthorized = false
        Object.defineProperty(this, 'name', {
            set(name) {
                if (!name) {
                    throw new Error("can't be empty");
                }
                this._name = name
            },
            get() { return this._name },
            enumerable: false,
            configurable: true
        })
        this.name = name

        Object.defineProperty(this, 'contactInfo', {
            set(contactInfo) {
                const emailCheck = /^((?!\.)[\w-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/gim;
                if (!emailCheck.test(contactInfo)) {
                    throw new Error("wrong email");
                }
                this._contactInfo = contactInfo
            },
            get() { return this._contactInfo },
            enumerable: false,
            configurable: true
        })
        this.contactInfo = contactInfo

        this.orderHistory = []


    }

    logIn(password) {
        if (password === 'truepassword') {
            this.isAuthorized = true
        }

    }

    placeOrder(order) {
        if (!(order instanceof Order)) {
            throw new Error("chka ayspisi patver");

        }
        if (!this.isAuthorized) {
            throw new Error("petq e mutq gorcel");
        }

        this.orderHistory.push(order)
    }

    viewOrdersHistory() {
        return this.orderHistory
    }

}
const dessertsMenu = new DessertsMenu()
const appetizersMenu = new AppetizersMenu()
const entreesMenu = new EntreesMenu()
const dessert1 = new Dessert('Tiramisu', 2500, 'dessert')
const dessert2 = new Dessert('Apple_pie', 2000, 'dessert')
const dessert3 = new Dessert('Brownie', 3000, 'dessert')

function increasePrice(dishName, percent) {
    if (!(dishName instanceof Dish)) {
        throw new Error("we don't have this kind of dish in our menu");

    }
    dishName.price = dishName.price * (1 + percent / 100)
    return dishName
}

function decreasePrice(dishName, percent) {
    if (!(dishName instanceof Dish)) {
        throw new Error("we don't have this kind of dish in our menu");

    }
    dishName.price = dishName.price * (1 - percent / 100)
    return dishName
}

function applyDemandPricing(popularDishNames, percent) {
    popularDishNames.forEach(name => {increasePrice(name, percent)});
}


dessertsMenu.addDish(dessert1)
dessertsMenu.addDish(dessert2)
dessertsMenu.addDish(dessert3)
const appetizer1 = new Appetizer('Bruschetta', 6700, 'appetizer')
const appetizer2 = new Appetizer('Cheese_plate', 10000, 'appetizer')
const appetizer3 = new Appetizer('Meat_plate', 15000, 'appetizer')
appetizersMenu.addDish(appetizer1)
appetizersMenu.addDish(appetizer2)
appetizersMenu.addDish(appetizer3)
const entree1 = new Entree('Rib_eye_steak', 28000, 'entree')
const entree2 = new Entree('Chicken_breast', 9000, 'entree')
const entree3 = new Entree('Chicken_kiev_cotlet', 12000, 'entree')
entreesMenu.addDish(entree1)
entreesMenu.addDish(entree2)
entreesMenu.addDish(entree3)
// console.log(dessertsMenu.viewMenu())
// console.log(appetizersMenu.viewMenu());
// console.log(entreesMenu.viewMenu());

// decreasePrice(entree1, 25)
// console.log(entree1);
// const arr1 = [entree1, entree2, entree3]
// applyDemandPricing(arr1, 10)


// const person1 = new Customer('Alik', 'gabrielyan113@mail.ru',)
// const order1 = new Order(person1)
// order1.addDish(entree1, entreesMenu);
// order1.addDish(appetizer1, appetizersMenu)
// console.log(order1.getTotal())
// console.log(order1.viewSummary())
// person1.logIn('truepassword')
// person1.placeOrder(order1)
// console.log(person1.viewOrdersHistory())


// const firstOrder = new Order(person1)
// console.log(firstOrder);


