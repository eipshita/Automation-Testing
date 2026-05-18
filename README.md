# Automation-Testing-Project-for-Ostad
This project is an end-to-end **Automation Testing Framework** covering both UI and API testing with reporting and CLI execution support.

# Tools & Technologies Used
- Playwright (UI Automation)
- Postman (API Testing)
- Newman (CLI execution for API tests)
- Node.js (Runtime environment)
- Allure Report (Test reporting)

# Languages Used:
- JavaScript

# Installation Steps:
- Clone Repository using URL : "https://github.com/eipshita/Automation-Testing.git"
- Install npm, newman, playwright
- For UI testing : run seperate tests or all in playwright
- For API testing : run the following bash code:
  newman run tests\api\postman\Automation.postman_collection.json -e "tests\api\postman\ReqRes Env.postman_environment.json"
- For testing all together (UI + API) : run the following bash code :
  npm run all
