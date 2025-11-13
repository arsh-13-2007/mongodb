use ("restaurants") ; 

// 1. Not American + score >70 + longitude < -65.754168
// db.hotel.find({
//   cuisine: {$ne:"American "},
//   "grades.score": {$gt:70},
//   "address.coord.0": {$lt:-65.754168}
// })

// // 2. Not American + Grade A + NOT Brooklyn + cuisine descending
// db.hotel.find({
//   cuisine: {$ne:"American "},
//   "grades.grade":"A",
//   borough: {$ne:"Brooklyn"}
// }).sort({cuisine:-1})

// // 3. Hotels whose name ends with 'ces'
// db.hotel.find(
//   {name: /ces$/i},
//   {restaurant_id:1, name:1, borough:1, cuisine:1, _id:0}
// )

// // 4. Hotels whose name contains 'Reg'
// db.hotel.find(
//   {name: /Reg/i},
//   {restaurant_id:1, name:1, borough:1, cuisine:1, _id:0}
// )

// // 5. Hotels in Bronx preparing American or Chinese
// db.hotel.find({
//   borough:"Bronx",
//   cuisine: {$in:["American ","Chinese"]}
// })

// // 6. Hotels in Staten Island OR Queens OR Hyatt
// db.hotel.find(
//   {borough: {$in:["Staten Island","Queens","Hyatt"]}},
//   {restaurant_id:1, name:1, borough:1, cuisine:1, _id:0}
// )

// // 7. Hotels NOT in New Delhi OR Queens OR Hyatt
// db.hotel.find(
//   {borough: {$nin:["New Delhi","Queens","Hyatt"]}},
//   {restaurant_id:1, name:1, borough:1, cuisine:1, _id:0}
// )

// // 8. Hotels with score <= 10
// db.hotel.find(
//   {"grades.score": {$lte:10}},
//   {restaurant_id:1, name:1, borough:1, cuisine:1, _id:0}
// )

// // 9. Cuisine except American/Chinese OR name starts with 'Wil'
// db.hotel.find(
//   {
//     $or: [
//       {cuisine: {$nin:["American","Chinese"]}},
//       {name: /^Wil/i}
//     ]
//   },
//   {restaurant_id:1, name:1, borough:1, cuisine:1, _id:0}
// )

// // 10. Grade A, score 11, date = 2014-08-11
db.hotel.find(
  {
    "grades.grade":"A",
    "grades.score":11,
    "grades.date": ISODate("2014-08-11T00:00:00Z")
  },
  {restaurant_id:1, name:1, grades:1, _id:0}
)