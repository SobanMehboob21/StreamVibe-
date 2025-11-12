export interface MoviesBannar {
  type: string;
  title:string,
  description:string,
  image: string;
  creationAt: Date;
  updatedAt: Date;
}
export interface Movies {
  type: string;
  category: string;
  image: string;
  creationAt: Date;
  updatedAt: Date;
}
export interface support{
    name:string,
    lName:string,
    email:string,
    phone:number,
    msg:string,
}