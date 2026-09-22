const { processRegistration } = require('./registration');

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

});