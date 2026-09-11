//npx tsx "./1 foundations/1.1 JS Core/validator.ts"


export const validator = {
    validateEmail(input: string): boolean {

        const [firstPart, secondPart, endPart] = getPartsWithBaseValidation(input);
        console.log([firstPart, secondPart, endPart])
        validateFirstPart(firstPart);
        validateSecondPart(secondPart);
        validateEndPart(endPart);


        function getPartsWithBaseValidation(input: string) {
            let atIndex;
            let endDotIndex;


            for (const symbol of input) {
                if (symbol === "@") {
                    atIndex = input.indexOf(symbol);
                    break;
                }
            }

            for (let i = input.length - 1; i >= 0; i--) {
                if (input[i - 1] === ".") {
                    endDotIndex = i - 1;
                    console.log("dot detected!:", i - 1)
                    break;
                } else if (input[i - 1] === "@" && (i - 1) !== atIndex) {
                    throw new Error("Email can't contain two '@' signs.")
                }

            }

            if (!atIndex) throw new Error("Email must include @ symbol");
            if (!endDotIndex) throw new Error("The email address contains an invalid top-level domain.")


            const firstPart = input.slice(0, atIndex);
            const secondPart = input.slice(atIndex + 1, endDotIndex);
            const endPart = input.slice(endDotIndex + 1, input.length);

            console.log(atIndex, endDotIndex);

            return [firstPart, secondPart, endPart];
        }


        function validateFirstPart(part: string) {
            if (!part.match(/^[a-zA-Z0-9][a-zA-Z0-9.+-]{1,19}$/)) {
                throw new Error("Invalid first part of email")
            }
        }

        function validateSecondPart(part: string) {
            if (!part.match(/^[a-zA-Z0-9.!$%&’*+/=?^_-]{1,15}$/)) {
                throw new Error("Invalid second part of email")
            }
        }

        function validateEndPart(part: string) {
            if (!part.match(/^[a-z]{1,5}$/)) {
                throw new Error("Invalid end part of email")
            }
        }

        return true;
    },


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

console.log(validator.validateEmail("firs_tpart@.se.en"))