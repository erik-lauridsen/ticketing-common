export enum OrderStatus {
  Created = 'created',   //ticket not yet reserved by this order
  Cancelled = 'cancelled', //ticket already reserved by another order, or the user has cancelled, or the order has expired before payment received
  AwaitingPayment = 'awaiting:payment', //successfully reserved, but not yet paid
  Complete = 'complete' //successfully reserved, and the user has paid
}