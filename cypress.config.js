const { defineConfig } = require("cypress");
require('dotenv').config();


module.exports = defineConfig({
  e2e: {
    
    baseUrl: "https://app.theivaccess.com", 

    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
     viewportWidth: 1280,
    viewportHeight: 720,
  },

env: {
  loginEmail: process.env.loginEmail,
  loginPassword: process.env.loginPassword,
},
});
