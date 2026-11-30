export interface Contact{
   name:string,
   email:string
}
export interface Station{
    id:string,
     name:string,
    altitude:number,
    contact:Contact,
    sensors:string[],
}