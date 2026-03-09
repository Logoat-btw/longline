export default class Auth {
  _token = null;
  _user = null;

  constructor({
    token = null,
    user = null
  } = {}) {
    this._token = token;
    this._user = user;
  }

  get token() {
    return this._token;
  }
  set token(value) {
    this._token = value;
  }

  get user() {
    return this._user;
  }
  set user(value) {
    this._user = value;
  }
}