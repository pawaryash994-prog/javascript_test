class invalidCouponCode extends Error{

    constructor( message){
        super()
        this.name ="invalidCouponCode"
    }
}

function applyCoupon(code){

    if(code !=="save10"){
        throw new invalidCouponCode("invalidcoupon code")
    }

    return "coupon apply succcessfully"
}

try{
    console.log(applyCoupon("wrong10"));
    
}catch(error){

    console.log(error.name+" "+ error.message);
    
}