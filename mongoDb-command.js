



// insert query
// use items
// db.items.insertOne({name:"rohit",age:25})
// db.items.insertMany([{name:"rohit",age:25},{name:"mohit",age:10},{name:"gonny",age:34}])
// show collections

// search query
// db.items.find()

// this is will return items which match age equal to 25
db.items.find({age :25})
// this is will return items whoes age is greater than equal to 10
db.items.find({age :{$gte:10}})
db.items.find({age :{$gt:10}})
db.items.find({age :{$lt:10}})

// And operator
db.items.find({name :"mohit",age :{$gte:10}})
 
// Or Operators
db.items.find({$or:[{age:{$gte:10}},{age:{$lte:50}}]})

// This will return collection with age field only
db.items.find({age :25},{age:1})

// Delete query for deleting items from mongo database

// delete first matching element
db.items.deleteOne({age : 25})

// delete multiple instance
db.items.deleteMany({age : 25}) 
