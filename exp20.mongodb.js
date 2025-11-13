use ("restaurants") ; 

// // 1. Sort cuisine ascending & borough descending
// db.hotel.find().sort({cuisine:1, borough:-1})

// // 2. Check if address contains street
// db.hotel.find({"address.street": {$exists:true}})

// // 3. Select documents where coord values are Double
// db.hotel.find({"address.coord": {$type:"double"}})

// // 4. restaurant_id, name, grades where score % 7 == 0
// db.hotel.find(
//   {"grades.score": {$mod:[7, 0]}},
//   {restaurant_id:1, name:1, grades:1, _id:0}
// )

// // 5. Hotels whose name contains 'mon'
// db.hotel.find(
//   {name: /mon/i},
//   {name:1, borough:1, "address.coord":1, cuisine:1, _id:0}
// )

// // 6. Hotels whose name starts with 'Mad'
// db.hotel.find(
//   {name: /^Mad/i},
//   {name:1, borough:1, "address.coord":1, cuisine:1, _id:0}
// )