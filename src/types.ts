export type OrderStatus='Новый'|'В работе'|'Завершен'
export type Order={id:number;customerName:string;email:string;amount:number;status:OrderStatus;createdAt:string}
export type DashboardStats={totalOrders:number;revenue:number;activeCustomers:number}
