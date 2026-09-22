function calculateAge(dateOfBirth) {
    const birthDate = new Date(dateOfBirth);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();

    const monthDifference = today.getMonth() - birthDate.getMonth();

    if (
        monthDifference < 0 ||
        (monthDifference === 0 &&
         today.getDate() < birthDate.getDate())
    ) {
        age--;
    }

    return age;
}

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
    const age = calculateAge(registration.dateOfBirth);

    if (age < 13 || age > 19) {
        return {
            success: false,
            errorCode: 'NOT_A_TEENAGER',
            message: 'Applicant must be between 13 and 19 years old'
        };
    }
}



module.exports = {
    processRegistration
};