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
  });

  //  Don't forget a logout test!
});
