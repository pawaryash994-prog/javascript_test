class Product {

    constructor( name , productid , price){

        this.name=name;
        this.productid=productid
        this.price=price
    }
    
    details(){
        console.log("product name "+ this.name);
          console.log("productid "+ this.productid);
            console.log("product price "+ this.price);
        
    }
}

const pro = new Product("laptop", 101, 55000);

pro.details();