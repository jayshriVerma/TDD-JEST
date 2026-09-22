function processRegistration(registration) {

    if (registration.forename === '') {
        return {
            success: false,
            errorCode: 'INVALID_FORENAME',
            message: 'Forename is required'
        };
    }
}

module.exports = {
    processRegistration
};