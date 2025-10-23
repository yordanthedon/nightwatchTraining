module.exports = {
    'Testing in production'(browser){
        const siteURL = 'https://the-internet.herokuapp.com/';
        const addElement = '/html/body/div[2]/div/ul/li[2]/a';
        const waitingElement = '/html/body/div[3]/div/div/a';
        const elemntToClick = '/html/body/div[2]/div/div/button';
        const searchedElemnt = '/html/body/div[2]/div/div/div/button';

        browser
            .url(siteURL)
            .useXpath()
            .click(addElement)
            .waitForElementVisible(waitingElement, 5000)
            .click(elemntToClick)
            .assert.visible(searchedElemnt)
            .saveScreenshot('tests_output/google.png')
            .end()
    }
}