const validator = require('validator')

let User = function(data) {
  this.data = data;
  this.errors = [];
};

User.prototype.cleanUp = function() {
  if(typeof(this.data.username) !== 'string') {this.data.username = ''}
  if(typeof(this.data.email) !== 'string') {this.data.email = ''}
  if(typeof(this.data.password) !== 'string') {this.data.password = ''}

  // get rid of any bogus properties
  this.data = {
    username: this.data.username.trim().toLowerCase(),
    email: this.data.email.trim().toLowerCase(),
    password: this.data.password
  }
}

User.prototype.validate = function() {
  if(this.data.username === '') {this.errors.push('Username is required.')}
  if(this.data.username.length > 0 && this.data.password.length < 3) {this.errors.push('Username must be at least 3 characters')}
  if(this.data.username.length > 30) {this.errors.push('Username must be less than 30 characters')}
  if(this.data.username !== '' && !validator.isAlphanumeric(this.data.username)) {this.errors.push('Username must contain only letters and numbers.')}

  if(!validator.isEmail(this.data.email)) {this.errors.push('You must provide a valid email address.')}

  if(this.data.password === '') {this.errors.push('You must provide a password.')}
  if(this.data.password.length > 0 && this.data.password.length < 12) {this.errors.push('Password must be at least 12 characters')}
  if(this.data.password.length > 50) {this.errors.push('Password must be less than 50 characters')}




}

User.prototype.register = function() {
  // Validate user data
  this.cleanUp()
  this.validate()

  // Only if there are no validation errors, save the user to the database



}

module.exports = User;