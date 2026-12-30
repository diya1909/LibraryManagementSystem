# LibraryManagementSystem
this is a library management api backend for the management of user and the books 

# Routes ans the Endpoint

## /users
get: get all the list of users in the system
post:create/Register a new user

# /users/{id}
get: get a user by thier id
put: updating a user by their id
delete : deleting a user by thier id(check if the user still has an issued  book)&&(is the any fine.panelty)

## /user/subcription-details/{id}
get:get a user subcription details by their id
    >>Date of subcription
    >>valid ??
    >>Fine if any ?

## /books
get:get all the books in the system
post : add a new book to the system

## /books/{id}
get: get a book by its id
Put: update a book by its id
delete: delete a book by its id

## /books/issued
get:get all the issued books

## /books/issued/withfine
get: get all issued books with their fine amount

### subcription Types
    >>Basic(3 months)
    >>Standerd(6 months)
    >>Primum(12 months)        

>> if user missies the renewal date,then user should by collected with $100
>>if user misses his subcription ,then user is expected to pay $100
>>if user misses both subcription & renual ,then user is expected to pay $200

## commands
npm init
npm i express
npm i nodemon --dev

npm run dev

to restore node module and package -->npm i
