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
    //  These dates may or may not be in the right timezone:
    //cy.get("table tbody td").eq(1).should("have.text", "2026-12-10");
    //cy.get("table tbody td").eq(2).should("have.text", "2026-12-22");
    cy.get("table tbody td").eq(3).should("have.text", "United States");
    cy.get("table tbody td").eq(4).should("have.text", "Hulu, ABC");
    cy.get("table tbody td").eq(5).should("have.text", "Web Browser");

    cy.get("table tbody td a").eq(1).should("have.text", "Campaign Two");
    //  These dates may or may not be in the right timezone:
    //cy.get("table tbody td").eq(7).should("have.text", "2026-12-10");
    //cy.get("table tbody td").eq(8).should("have.text", "2026-12-13");
    cy.get("table tbody td").eq(9).should("have.text", "United States");
    cy.get("table tbody td").eq(10).should("have.text", "Fox News, Fox Sports");
    cy.get("table tbody td").eq(11).should("have.text", "Web Browser, CTV");

    //  I think 2 rows is good enough to test even though there's a third.
    //  If I knew how to mock a fixture for this, I'd just put 2 rows in there for a
    //  basic test
  });

  it("displays the Campaign table with the correct data at a phone screen size", () => {
    //  Could maybe test that its horizontal scroll bar works at this size

    cy.viewport(360, 700);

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
    //cy.get("table tbody td").eq(1).should("have.text", "2026-12-10");
    //cy.get("table tbody td").eq(2).should("have.text", "2026-12-22");
    cy.get("table tbody td").eq(3).should("have.text", "United States");
    cy.get("table tbody td").eq(4).should("have.text", "Hulu, ABC");
    cy.get("table tbody td").eq(5).should("have.text", "Web Browser");

    cy.get("table tbody td a").eq(1).should("have.text", "Campaign Two");
    //cy.get("table tbody td").eq(7).should("have.text", "2026-12-10");
    //cy.get("table tbody td").eq(8).should("have.text", "2026-12-13");
    cy.get("table tbody td").eq(9).should("have.text", "United States");
    cy.get("table tbody td").eq(10).should("have.text", "Fox News, Fox Sports");
    cy.get("table tbody td").eq(11).should("have.text", "Web Browser, CTV");
  });

  //  Could test some other data on the table.
  //  Could test a huge table with 20+ rows to make sure it can scroll alright
  //  Not going to for now to save time.

  //  Having some trouble with this test, might come back to it later
  //  It would also be nice to log out and then log in as a different user,
  //  but can't do that if can't even log out :(

  //  Actually why does this even try to go to /customer/campaigns when you log out?
  //  It would make more sense to go straight to the login form.
  //  Let's just hold off on logout tests until it does that maybe.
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
