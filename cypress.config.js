const { defineConfig } = require("cypress");

module.exports = defineConfig({
  

  //reporter: 'cypress-mochawesome-reporter',
  experimentalWebKitSupport: true,

  e2e: {

    baseurl: 'https://rahulshettyacademy.com/',
    //  retries:
    // {
    // "runMode": 1, "openMode": 1

    // },

    setupNodeEvents(on, config) {
      // implement node event listeners here
      // require('cypress-mochawesome-reporter/plugin')(on);    
    },
  },

  env: {

    username: 'https://opensource-demo.orangehrmlive.com/',
     password: 'Admin',
     apiurl: 'admin123'
  }

});


require('@applitools/eyes-cypress')(module);
