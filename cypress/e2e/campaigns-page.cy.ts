describe("campaigns-page", () => {
  beforeEach(() => {
    cy.visit("http://localhost:3000/login");

    cy.url().should("equal", "http://localhost:3000/login");

    cy.get("input").eq(0).type("1@test.com");
    cy.get("input").eq(1).type("Test123");
    cy.get("button").eq(1).click();

    cy.url({ timeout: 50000 }).should(
      "equal",
      "http://localhost:3000/customer/campaigns",
    );
  });

  it("displays the Campaign table with the correct data", () => {
    //  Could be good to mock the data
    cy.get("h1").should("have.text", "Campaigns").should("be.visible");

    cy.get("p")
      .eq(0)
      .should(
        "have.text",
        "Welcome to your Advertising Campaign Dashboard! This page is your central hub for managing all your advertising efforts. Here, you can easily view, edit, and optimize your active campaigns in real-time. Take control of your advertising strategy and achieve your business goals with ease—start exploring today!",
      )
      .should("be.visible");

    cy.get("button")
      .eq(2)
      .should("have.text", "Create Campaign")
      .should("be.visible")
      .should("be.enabled");

    cy.get("table thead th").eq(0).should("have.text", "Name");
    cy.get("table thead th").eq(1).should("have.text", "Start Date");
    cy.get("table thead th").eq(2).should("have.text", "End Date");
    cy.get("table thead th").eq(3).should("have.text", "Country");
    cy.get("table thead th").eq(4).should("have.text", "Publishers");
    cy.get("table thead th").eq(5).should("have.text", "Devices");

    cy.get("table tbody td a").eq(0).should("have.text", "Campaign One");
    cy.get("table tbody td").eq(1).should("have.text", "2026-12-10");
  });

  //  Having some trouble with this test, might come back to it later
  //  It would also be nice to log out and then log in as a different user,
  //  but can't do that if can't even log out :(
  /*it("lets you log out", () => {
    //  So do the other pages, but since this is the starting one I'll just test it here:
    cy.get("button")
      .eq(1)
      .should("have.text", "Log Out")
      .should("be.visible")
      .should("be.enabled");

    cy.get("button").eq(1).click();

    //  TODO: Find a better way to test this than waiting an arbitrary amount of time!
    //  Urls like:
    //  1: Logged-in still /customer/campaigns
    //  cy.wait()
    //  2: Logs out and tries to stay on /customer/campaigns
    //  Test the url
    //  3: Redirects to /
    //  Test the url

    cy.wait(50000);

    cy.url({ timeout: 50000 }).should(
      "equal",
      "http://localhost:3000/customer/campaigns",
    );

    cy.url({ timeout: 50000 }).should("equal", "http://localhost:3000/");
  });*/
});
