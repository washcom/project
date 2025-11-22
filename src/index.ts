import joi from 'joi';
interface userData{
    username:string;
    email:string;
    birth_year:number;
    password:string;
    confirmPassword:string;
}

interface validationResult{
    success:boolean;
    data?:userData;
    error?:string;
}

// Define a schema for user data validation
const userSchema = joi.object({
    username:joi.string().alphanum().min(3).max(30).required().messages({
        'string.alphanum':'Username must contain letters and numbers only',
        'string.min':'username cant be less than 3 character',
        'string.max':'username cannot be more than 30 characters',
        'any.required':'username cannot be empty',        
    }),
    email:joi.string().email().required().messages({
        'string.email':'provide a valid email address',
        'any.required':'email is required'
    }),
    birth_year:joi.number().integer().min(1900).max(new Date().getFullYear()).messages({
        'number.min':'Birth year must be after 1900',
        'number.max':'Birth year cannot be in future'
    }),
    password:joi.string().pattern(new RegExp('^[a-zA-Z0-9]{8,30}')).required().messages({
        'string.pattern.base':'password should contain 8-30 characters and can only be letters or numbers',
        'any.required':'password cannot be empty'
    }),
    confirmPassword: joi.any().valid(joi.ref('password')).required()
    .messages({'any.only':'confirm password must match password',  
    'any.required':'confirm password is required'
    })

});

export function validateUser(data:any): validationResult {
    const {error,value } = userSchema.validate(data,{
        abortEarly:false,
        stripUnknown:true
    });
    if(error){
        return {
            success:false,
            error:error.details.map(detail=>detail.message).join(',')
        };
    }
    return {
        success:true,
        data:value as userData
    };
}

//testdata

const testUser={
    username:"johndoe23",
    email:"johndoe@gmail.com",
    birth_year:1_990,
    password:"password13",
    confirmPassword:"password13"
};

function test(data:userData): void{
    const result=validateUser(testUser);
if(result.success){
    console.log("Validation succeeded:",result.data);
}else{
    console.log("Validation failed:",result.error);
}
}
test(testUser);





