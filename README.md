### ASSESSMENT
I run a Berkshire-based charity for teenagers and want to build a back-end
registration program that does the following:

TDD IN ACTION // CODING EXERCISE
1. Take in inputs for forename, surname, date of birth, and postcode
2. Check if when processing a registration request:
    -  They are a valid teenager (aged 13-19)
    -  It is a valid name (no blank fields)
    -  The postcode is listed in berkshire_info.py
3. If valid, add their full name to a text file called register.txt
4. If not valid, return an error code and descriptive message


### Scenario
- Validates that forename and surname are not blank.
- Validates the applicant is a teenager (for example, age 13–19 inclusive).
- Validates the postcode exists in the data sourced from berkshire_info.py.
- Appends the full name to register.txt when all validations pass.
- verify that invalid registrations return a structured error response containing both an error code and a descriptive message


## Setting up project and instructions
check node version and npm version
### Run cmd to create package.json
npm init -y 
#### install jest as dev dependency
npm install --save-dev jest
#### configure jest
open package.json change scripts section to 
    ```
    "scripts": {
    "test": "jest"
    }
    ```
#### Run the test
npm test

**Approach:**

RED:
1. create the registration.test.js with only one test
2. run npm test
3. you should get a failure, similar to
```
FAIL  ./registration.test.js
    
Cannot find module './registration'
```
This is the RED stage of TDD

```
RED
 ↓
Write failing test
```
We haven't implemented anything yet.
We have written our first test before writing the production code.

GREEN:
1. Add registration.js 
2. Define the function
3. Write the minimal code, to make the test pass
```
 PASS  ./registration.test.js
  Teen registration
    √ should return an error when the forename is blank (4 ms)
```
RED -> GREEN completed

REFACTOR:

At this stage looking at code and improve it </br>
Instead of only checking forename is blank, considering whitespace as well.</br>The test should still pass.
### First TDD cycle
Blank forename
```
       ┌───────────────┐
       │ Write a test  │
       └───────┬───────┘
               ↓
             RED
               ↓
       ┌───────────────┐
       │ Write minimum │
       │ production    │
       │ code          │
       └───────┬───────┘
               ↓
            GREEN
               ↓
       ┌───────────────┐
       │   Refactor    │
       └───────┬───────┘
               ↓
             GREEN
               │
               └──────────→ Next test
```
### Second TDD cycle
Blank surname</br>
Add test for blank surname, then run npm test-> test fail
add code for that in registration.js, make the test pass</br>
RED -> GREEN
```
 PASS  ./registration.test.js
  Teen registration
    √ should return an error when the forename is blank (5 ms)
    √ should return an error when the surname is blank (1 ms)

Test Suites: 1 passed, 1 total
Tests:       2 passed, 2 total
Snapshots:   0 total
Time:        0.742 s, estimated 1 s
Ran all test suites.
```
### Third TDD cycle
Teenager Validation </br>
Add test for age validation, then run npm test, that should fail
```
  ● Teen registration › should return an error when applicant is not a teenager

    expect(received).toEqual(expected) // deep equality

    Expected: {"errorCode": "NOT_A_TEENAGER", "message": "Applicant must be between 13 and 19 years old", "success": false}
    Received: undefined
```
Add code for age validation in registration.js to make the test pass

```
 PASS  ./registration.test.js
  Teen registration
    √ should return an error when the forename is blank (4 ms)
    √ should return an error when the surname is blank (2 ms)
    √ should return an error when applicant is not a teenager (4 ms)

Test Suites: 1 passed, 1 total
Tests:       3 passed, 3 total
Snapshots:   0 total
Time:        0.845 s, estimated 1 s
```

### Fourth TDD cycle

Invalid Postcode
 - Not mocking the filesystem
 - Add code to check the postcode belongs to berkshire_info.py
 - test to check postcode not belongs to berkshire

Now Mocking the Python file contents in test file.
```
PASS  ./registration.test.js
  Teen registration
    √ should return an error when the forename is blank (4 ms)
    √ should return an error when the surname is blank (1 ms)
    √ should return an error when applicant is not a teenager (2 ms)
    √ should return an error when postcode is not in Berkshire (2 ms)

Test Suites: 1 passed, 1 total
Tests:       4 passed, 4 total
```
### Fifth TDD cycle

Successful registration</br>
test the successful scenario
- If valid all add the fullname to register.txt(mocking)
- write the test first, which failed because we haven't implemented writing to the file
### Mocking behaviour
valid unit-test approach because test controls its dependencies
So successful registration test essentially proves:
Given valid registration details, the system returns success and requests that the applicant's full name is appended to register.txt.
It doesn't need to physically create the file. Jest replaces appendFileSync() with a mock function. Therefore, no physical file is created.
```
                 Jest Test
                     │
        ┌────────────┴────────────┐
        │                         │
 mock readFileSync          mock appendFileSync
        │                         │
        ▼                         ▼
 "BR1 1AA..."              Nothing written
        │                         │
        └──────────┬──────────────┘
                   ▼
           processRegistration()
                   │
                   ▼
              Test result
```


#### After implementing the logic for successful registration
```
PASS  ./registration.test.js
  Teen registration
    √ should return an error when the forename is blank (4 ms)
    √ should return an error when the surname is blank (1 ms)
    √ should return an error when applicant is not a teenager (2 ms)
    √ should return an error when postcode is not in Berkshire (2 ms)
    √ should add full name to register.txt when registration is valid (2 ms)

Test Suites: 1 passed, 1 total
Tests:       5 passed, 5 total
Snapshots:   0 total
Time:        0.758 s, estimated 1 s
Ran all test suites.
```
### Learning Reflection

Through this assignment, I learned how to apply the TDD approach by writing tests first and then developing the code to make them pass. I enjoyed the hands-on experience and gained a better understanding of Jest, testing, and the RED-GREEN-REFACTOR cycle.
