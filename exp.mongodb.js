
use ("restaurants") ; 

db.restro.aggregate([
    { $project : { borough : 1 ,restaurant_id : 1  , cuisine : 1  , name : 1  , _id  : 0 }}
])

db.restro.find({} ,{borough : 1 , cuisine : 1 , name : 1 , restaurant_id : 1 , _id : 0 }).limit(3)

db.restro.find({
    "grades.score" : { $gte : 80 , $lte : 100}
})