use ("ecommerce") ; 

// db.sales.insertMany([
//     {_id : 1 , item : "apple" , price : 10 , quantity :5 , category : "fruit"}, 
//     {_id : 2 , item : "banana" , price : 5 , quantity :10 , category : "fruit"}, 
//     {_id : 3 , item : "carrot" , price : 8 , quantity :6, category : "vegetable"}, 
//     {_id : 4 , item : "tomato" , price : 6 , quantity :8 , category : "vegetable"}, 
//     {_id : 5 , item : "mango" , price : 15 , quantity :3 , category : "fruit"}
// ]) ; 

//              aggregation pipeline

db.sales.aggregate([
    { $match : { category : "fruit"}} , 
    { $project :{ _id : 1 , item : 1 , price : 1  , quantity : 0 }} , 
    
]) ; 

db.sales.aggregate([
    { $group : { _id : "$category" ,
    totalsales : { $sum : {$multiply :['$quantity' , '$price']}} }} , 
    { $sort : {totalsales : -1 }}
])
