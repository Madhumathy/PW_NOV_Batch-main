Hooks:

before Each{} depending upon the test cases count, it will execute before each test cases
before All - execute only once before the very first test case
After Each 
After All - execute only once

clearing cache, session storage/local storage - before All
login - Before Each

logout - After Each
closing the browser - After All


test.describe()

test1

test2

test3

test4


Tags: 

Run test with specific tags

npx playwright test --grep @tag1

npx playwright test --grep-invert @tag

either OR - npx playwright test --grep "@tag1|@tag2"

logical AND -npx playwright test --grep "(?=.*@fast)(?=.*@slow)"