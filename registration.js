function processRegistration(registration) {

    if (!registration.forename || registration.forename.trim() === '') {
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