enum SOCKET_EVENTS {
  // Common
  CONNECT = 'connect',
  ERROR = 'error',
  CONNECT_ERROR = 'connect_error',

  // Class related
  JOIN_BOOKING = 'join-booking',
  JOIN_SUCCESS = 'join-success',

  //booking
  BOOKING = 'book-slot',
  CANCEL_BOOKING = 'cancel-booking',
  UPDATE_BOOKING = 'update-booking',
  BOOKING_ERROR = 'book-error',
  BOOKING_SUCCESS = 'book-success',
  UPDATE_SELF_BOOKING = 'update-self-booking',

  // InitData
  INIT_DATA = 'init-data'
}

export default SOCKET_EVENTS
