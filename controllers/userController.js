const User = require('../models/User')

exports.home = (req, res) => res.render('home-guest')

exports.register = (req, res) => {
  let user = new User(req.body)
  user.register()
  if(user.errors.length > 0) {
    res.send(user.errors)
  } else {
    res.send('User registered successfully.')
  }

  res.send(req.body)
}