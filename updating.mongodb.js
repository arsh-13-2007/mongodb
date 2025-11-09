use("ecommerce")

// db.product.find().sort({price : 1 }).limit(3)  // ascending order 
db.product.find().sort( {price : -1  ,stock : -1  }).limit(3)  // descending order  
// If you want to sort by price first, then stock 

db.product.updateOne(
    {name : "wireless mouse"} , 
    { $set : { stock : 60  , rating : 4.7 , price : 899}}
)

db.product.updateMany(
    { category : "Electronics"} , 
    { $inc : { stock : 20 }}
)

// using push we add to array 
db.product.updateOne (
    { name : "wireless mouse"} , 
    { $push : { tags : "mouse"}}
)
