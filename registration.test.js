const fs = require('fs');

const { processRegistration } = require('./registration');

jest.mock('fs');

describe('Teen registration', () => {

    test('should return an error when the forename is blank', () => {

        const result = processRegistration({
            forename: '',
            surname: 'Smith',
            dateOfBirth: '2010-05-01',
            postcode: 'BR1 1AA'
        });

        expect(result).toEqual({
            success: false,
            errorCode: 'INVALID_FORENAME',
            message: 'Forename is required'
        });
    });

    test('should return an error when the surname is blank', () => {

        const result = processRegistration({
            forename: 'John',
            surname: '',
            dateOfBirth: '2010-05-01',
            postcode: 'BR1 1AA'
        });

        expect(result).toEqual({
            success: false,
            errorCode: 'INVALID_SURNAME',
            message: 'Surname is required'
        });
    });

    test('should return an error when applicant is not a teenager', () => {

        const result = processRegistration({
            forename: 'John',
            surname: 'Smith',
            dateOfBirth: '2000-05-01',
            postcode: 'BR1 1AA'
        });

        expect(result).toEqual({
            success: false,
            errorCode: 'NOT_A_TEENAGER',
        message: 'Applicant must be between 13 and 19 years old'
       });
    });

    test('should return an error when postcode is not in Berkshire', () => {
        fs.readFileSync.mockReturnValue(`
            VALID_POSTCODES = [
                "BR1 1AA",
                "BR1 2BB",
                "BR1 3CC"
            ]
        `);

        const result = processRegistration({
            forename: 'John',
            surname: 'Smith',
            dateOfBirth: '2010-05-01',
            postcode: 'ZZ99 9ZZ'
        });

        expect(result).toEqual({
            success: false,
            errorCode: 'INVALID_POSTCODE',
            message: 'Postcode is not within the Berkshire area'
        });
    });

    test('should add full name to register.txt when registration is valid', () => {

        const result = processRegistration({
            forename: 'John',
            surname: 'Smith',
            dateOfBirth: '2010-05-01',
            postcode: "BR1 1AA"
        });

        expect(result).toEqual({
        success: true,
        fullName: 'John Smith'
        });

        expect(fs.appendFileSync).toHaveBeenCalledWith(
            'register.txt',
            'John Smith\n',
            'utf8'
        );
    });
});