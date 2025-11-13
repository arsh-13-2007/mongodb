use('ecommerce'); 
db.dropDatabase();
db.product.insertMany([
    {
        name : "wireless mouse" , 
        price : 799, 
        category : "Electronics" , 
        stock : 120,
        rating : 4.5,
        tags : ["computer" , "accessory" , "wireless"],
        createdAt : new Date ()
    }, 
     {
        name : "mechanical mouse" , 
        price : 2499, 
        category : "Electronics" , 
        stock : 80,
        rating : 4.8,
        tags : ["keyboard" , "mechanical" ],
        createdAt : new Date ()
    }, 
     {
        name : "gaming laptop" , 
        price : 85999 , 
        category : "computers" , 
        stock : 30,
        rating : 4.6,
        tags : ["gaming" , "laptop"],
        createdAt : new Date ()
    } 
])

db.contacts.insertMany([
    {name : "Alice" , message: "loved your website" , phone : "741852963" , createdAt :new Date ()} ,
    {name : "Bob" , message: "do you have any discount on laptop?" , phone : "8963257410" , createdAt :new Date ()} ,
    {name : "carol" , message: "i want to cancel ny order" , phone : "9988776655" , createdAt :new Date ()} 
])

db.orders.insertMany([
    {orderID : "ord001 " ,
     user : "john doe", 
     product : [
        {name : "wireless mouse" , quantity : 1 , price : 799 } , 
        {name : "mechanical keyboard" , quantity : 1 , price : 2499 }
     ] , 
     total : 3298,
     status :"Delivered" , 
     createdAt : new Date()  
    } ,
    {orderID : "ord002" ,
     user : "jane smith", 
     product : [
        {name : "gaming laptop" , quantity : 1 , price : 85999 } , 
     ] , 
     total : 85999,
     status :"pending" , 
     createdAt : new Date()  
    }
])