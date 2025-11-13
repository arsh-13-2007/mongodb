use ("restaurants") ; 

// 1. Next 5 hotels after skipping first 5 in Bronx

db.hotel.find({borough:"Bronx"}).skip(5).limit(5)

// 2. Hotels with score > 80 and < 100
db.hotel.find({"grades.score": {$gt:80, $lt:100}})

// // 3. Hotels with latitude < -95.75
// show one doc to confirm coord order and values
db.hotel.findOne({}, {name:1, "address.coord":1})

// query latitude (index 1) safely, only when it exists


// // 4. Not American cuisine + score > 70 + latitude < -65.754168
db.hotel.find({
  cuisine: {$ne:"American"},
  "grades.score": {$gt:70},
  "address.coord.1": {$lt:-65.754168}
})