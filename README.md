# library-mgnt-sys
library management system using express.js

## users
# /users
get: getting/fetch all the users list 
post: posting/create a new user
# /users/{id}
get: fetch a user of id given
put: update a user details of given id
detele: deleting/ remove user of id given
# /users/subsciption/{id}
get: get user's subscription details by given id
   >>initial date
   >> vaild till
   >> fine if any
## books
# /books
get: featch all
post: add new
# /books/{id}
get: fetch perticular
put: update or modify
delete: remove
# /books/issued
get: get all issued books
# /books/isued/withfine
get: get all issued books with fine amt

### fines
missed returned date: 100
missed subscription: 100
if both: 200

### commands
npm init
npm i express
npm i nodemon --save-dev // -save reserves nodemon for developer side only

