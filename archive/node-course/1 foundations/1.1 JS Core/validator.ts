//npx tsx "./1 foundations/1.1 JS Core/validator.ts"


export const validator = {
    validateEmail(input: string): boolean {
        return /^[a-zA-Z0-9][a-zA-Z0-9.+-]{1,19}@[a-zA-Z0-9.!$%&’*+/=?^_-]{1,15}\.[a-z]{1,5}$/.test(input);
    },
    validatePhone(input: string): boolean {
        if (input.length > 25) {
            return false;
        }
        return /^(?=(?:([+ ()-]*\d){10}|([+ ()-]*\d){12})$)/.test(input);
    },
     validatePassword(input: string){
        return /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])[a-zA-Z0-9_]{8,}$/.test(input);
     }

}

// Valid:
// fi@secondpart.end
// first-part@.se=cond%p.art.end
// first.part@se=cond%part.r
//
// Invalid:
// f@secondart.end,
// first-part@.se=cond@part.end
// -firstpart@.se=cond%.enddeded
// firs_tpart@.se.en

// console.log(validator.validateEmail("firs_tpart@.se.en"))

// Valid:
console.log(validator.validatePhone("+38 (099) 567 8901"))
console.log(validator.validatePhone("+38 099 5 6 7 8 9  01"))
console.log(validator.validatePhone("(09-9) 567-890-1"))
console.log(validator.validatePhone("--  (099) 567 890-1"))

// Invalid:
console.log(validator.validatePhone("+38 (099) 567 8901 0"))
console.log(validator.validatePhone("+38 099 a0000000"))
console.log(validator.validatePhone("+38 (0989) 567 8901"))
console.log(validator.validatePhone("+48 (0989) 567 8901"))
