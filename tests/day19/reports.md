line
list
dot
html
json
    $env:PLAYWRIGHT_JSON_OUTPUT_NAME='report.json'
    npx playwright test --reporter=json
junit (xml)
BLOB
GitHub

Allure report
custom report


Allure report

1. Install Allure
    npm i -D allure-playwright
2. Generate allure result file
    npx playwright test --reporter=allure-playwright
    config settings
3. Generate allure report
    allure generate allure-result_folder_name 
    specified folder: allure generate result_folder_name -o report_folder_name
4. Open report
    allure open report_folder_name



    allure serve result_folder_name


reporter=custmrepo.ts