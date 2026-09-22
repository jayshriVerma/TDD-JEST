function processRegistration(registration) {

    if (!registration.forename || registration.forename.trim() === '') {
        return {
            success: false,
            errorCode: 'INVALID_FORENAME',
            message: 'Forename is required'
        };
    }
    if (!registration.surname || registration.surname.trim() === '') {
        return {
            success: false,
            errorCode: 'INVALID_SURNAME',
            message: 'Surname is required'
        };
    }
}

module.exports = {
    processRegistration
};