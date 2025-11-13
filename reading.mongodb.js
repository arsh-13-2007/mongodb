use ("ecommerce") ;

// db.product.find(
//     {name : "wireless mouse"}
// ) 

// db.product.find({
//     price : { $gt : 1000}
// })

// db.product.find({
//     price : { $gte : 1000 , $lte : 50000}
// })

// db.product.find(
//     { $or : [ {category : "Electronic"} , { stock : { $lt : 50}}]}
// )

// db.product.find({} , { name : 1 , price : 1 , category : 1  , _id : 0 })   # use to project particular data 


//       sorting and limiting
db.product.find().sort({price : -1 }).limit(2)   // it is use in paging nation 

db.product.find().sort({price : -1 }).skip(1).limit(1)
// it is use in paging in website 


