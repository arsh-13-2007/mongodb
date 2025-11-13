use ("restaurants") ; 


db.hotel.find()

// // 2. Display restaurant_id, name, borough, cuisine
// db.hotel.find({}, {restaurant_id:1, name:1, borough:1, cuisine:1})

// 3. Same fields but exclude _id
// db.hotel.find({}, {restaurant_id:1, name:1, borough:1, cuisine:1, _id:0})

// //  4.

// db.hotel.find({}, {
//     restaurant_id:1,
//     name:1,
//     borough:1,
//     "address.zipcode":1,
//     _id:0
// })

// // // 5. Display all hotels in Bronx

// db.hotel.find({borough:"Bronx"})