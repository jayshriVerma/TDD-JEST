const fs = require('fs');

function getValidPostcodes() {
    const fileContent = fs.readFileSync(
        './berkshire_info.py',
        'utf8'
    );

    const matches = [...fileContent.matchAll(/"([^"]+)"/g)];

    return matches.map(match => match[1]);
}

function calculateAge(dateOfBirth) {
    const birthDate = new Date(dateOfBirth);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();

    const monthDifference = today.getMonth() - birthDate.getMonth();

    if (
        monthDifference < 0 ||
        (monthDifference === 0 &&
         today.getDate() < birthDate.getDate())
    ) 
    {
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
    const validPostcodes = getValidPostcodes();

    if (!validPostcodes.includes(registration.postcode)) {
        return {
            success: false,
            errorCode: 'INVALID_POSTCODE',
            message: 'Postcode is not within the Berkshire area'
        };
    }

    const fullName =
        `${registration.forename} ${registration.surname}`;

    fs.appendFileSync(
        'register.txt',
        `${fullName}\n`,
        'utf8'
    );

    return {
        success: true,
        fullName
    };
}

module.exports = {
    processRegistration
};