const express = require('express');

const {users} = require('../data/users.json'); //{users} is used when we export users as module.exports = {users: users}
const router = express.Router();

/***
 * route: /users
 * description: Get all users
 * method: GET
 * access: public
 * para: none
 */
router.get('/', (req, res) => {
    // return all users
    res.status(200).json({
        success: true,
        data: users
    })
});

/**
 * route: /users/:id
 * description: Get user by id
 * method: GET
 * access: public
 * para: id
 */
router.get('/:id', (req, res) => {
    const {id} = req.params; // get id from params
    const user = users.find((each) => each.id === id); // find user by id

    // if user not found, return 404
    if (!user) {
        return res.status(404).json({
            success: false,
            message: `User not found for id: ${id}`
        })
    }

    // if user found, return user data
    res.status(200).json({
        success: true,
        data: user
    })
})

/**
 * route: /users
 * description: Create a new user
 * method: POST
 * access: public
 * para: none
 */
router.post('/', (req, res) => {
    // req.body should have these all fields
    const {id, name, subscriptiontype, subscriptiondate} = req.body; //body input 

    // check if any of the properties is missing
    if (!id || !name || !subscriptiontype || !subscriptiondate) {
        return res.status(400).json({
            success: false,
            message: 'Missing required fields'
        });
    }

    // check if user already exists
    const user = users.find((each) => each.id === id);
    if (user) {
        return res.status(400).json({
            success: false,
            message: 'User already exists'
        });
    }

    // add user to the users array
    users.push({id, name, subscriptiontype, subscriptiondate });

    // return success response
    res.status(201).json({
        success: true,
        message: 'User added successfully',
        data: {id, name, subscriptiontype, subscriptiondate }
    });
        
})

router.put('/:id', (req, res) => {
    const {id} = req.params; // get id from params and convert to number
    const {data} = req.body;

    // find user by id
    const user = users.find((each) => each.id === id);
    // if user not found, return 404
    if (!user) {
        return res.status(404).json({
            success: false,
            message: `User not found for id: ${id}`
        });
    }

    // update user data
    //Object.assign(user, data);
    // udate by spead operator
    const updateUser = users.map((each) => {
        return each.id === id ? {...each, ...data} : each;
    });
    // const updatedUser = {...user, ...data};
    // const index = users.findIndex((each) => each.id === id);
    // users[index] = updatedUser; 
    

    // return success response
    res.status(200).json({
        success: true,
        message: 'User updated successfully',
        data: updateUser
    });
})

router.delete('/:id', (req, res) => {
    const {id} = req.params;

    // find user by id  
    const user = users.find((each) => each.id === id);
    // if user not found, return 404
    if (!user) {
        return res.status(404).json({
            success: false,
            message: `User not found for id: ${id}`
        });
    }

    // remove user from the users array
    const updatedUsers = users.filter((each) => each.id !== id);
    //delete bt splice
    //const index = users.findIndex((each) => each.id === id);
    //users.splice(index, 1);

    // return success response
    res.status(200).json({
        success: true,
        message: 'User deleted successfully',
        data: updatedUsers
    });
})

/**
 * route: /users/subs/{id}
 * method: GET
 * description: Get subscription details of all users
 * access: public
 * para: none
 */
router.get('/subs/:id', (req, res) => {
    const {id} = req.params; // get id from params

    // find user by id
    const user = users.find((each) => each.id === id);
    if(!user) {
        return res.status(404).json({
            success: false,
            message: `User not found for id: ${id}`
        });
    }

    const getDateIndays = (data = '') => {
        let date;
        if (data) {date = new Date(data);} else {date = new Date();}
        
        let days = Math.floor(date.getTime() / (1000 * 60 * 60 * 24));
        return days;
    }

    const subscriptionType =(data)=>{
        let date = data;
        if(user.subscriptiontype === 'Advance (3 months)') {
            date = date+90;
        } else if (user.subscriptiontype === 'Premium (6 months)') {
            date = date+180;    
        }
        return date;
    }

    //subs expiration calc
    let currentDate = getDateIndays();
    let returnDate = getDateIndays(user.returndate);
    let subscriptionDate = getDateIndays(user.subscriptiondate);
    let subscriptionExpDate = subscriptionType(subscriptionDate);

    const data ={
        ...user,
        subscriptionExpired: subscriptionExpDate < currentDate,
        daysLeftForSubscription: subscriptionExpDate - currentDate,
        daysLeftForReturn: returnDate - currentDate,
        bookReturned: returnDate < currentDate? "Yes" : "No",
        fine: returnDate < currentDate ? subscriptionExpDate < currentDate ? 200 : 100 : 0
    }

    // return success response
    res.status(200).json({
        success: true,
        data: data //or just write data
    });
});



module.exports = router;

//finallt i did it

