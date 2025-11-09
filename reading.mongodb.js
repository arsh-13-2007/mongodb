use ("ecommerce") ;

// db.product.find(
//     {name : "wireless mouse"}
// ) 

// db.product.find({
//     price : { $gt : 1000}
// })

db.product.find({
    price : { $gte : 1000 , $lte : 50000}
})

db.product.find(
    { $or : [ {category : "electronic"} , { stock : { $lt : 50}}]}
)