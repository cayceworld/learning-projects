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
    validatePassword(input: string) {
        return /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])[a-zA-Z0-9_]{8,}$/.test(input);
    }
}
