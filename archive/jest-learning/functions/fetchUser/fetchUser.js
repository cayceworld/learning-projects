async function fetchUser(arg) {
    return new Promise((res, rej) => {
        setTimeout(() => {
            if (arg > 0) {
                res({name: 'Vlad', age: 27})
            } else (
                rej('User not found')
            )
        }, 1000)
    })
}


module.exports = fetchUser;