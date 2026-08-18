export class ApiError extends Error{//class so define 1st then unlike interface
    statusCode: number;
    isOperational: boolean;

    constructor(status: number,msg: string,isOperational: boolean=true){
        super(msg);//Error constructor call with arg->keeps this.message=msg
        //2 property by us
        this.statusCode = status;
        this.isOperational = isOperational;//default true
    }//error has 3 prop: message,name & stack
}
//type checking error where it cant find