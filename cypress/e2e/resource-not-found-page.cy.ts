describe("404-page", () => {
  beforeEach(() => {
    cy.visit("http://localhost:3000/");

    cy.url().should("equal", "http://localhost:3000/");
  });

  it("can go to the 404 page if you're logged out", () => {
    cy.visit("http://localhost:3000/fake", { failOnStatusCode: false });

    //  Not testing the image since it's just there to look pretty,
    //  not be an essential thing so much.

    cy.get("h1").should("have.text", "Oops!").should("be.visible");
    cy.get("p")
      .eq(0)
      .should(
        "have.text",
        "The resource you requested could not be found. Please check the URL and try again.",
      )
      .should("be.visible");
    cy.get("button")
      .eq(1)
      .should("have.text", "Go To Homepage")
      .should("be.visible")
      .should("be.enabled");
  });

  const pageChangeTimeout = 50000;

  it("redirects to the starting page if you click the Go To Homepage button when logged out", () => {
    cy.visit("http://localhost:3000/fake", { failOnStatusCode: false });

    cy.get("button").eq(1).click();

    cy.url({ timeout: pageChangeTimeout }).should(
      "equal",
      "http://localhost:3000/",
    );
  });

  it("can go to the 404 page if you're logged in", () => {
    cy.visit("http://localhost:3000/login", { timeout: pageChangeTimeout });

    cy.url().should("equal", "http://localhost:3000/login");

    cy.get("input").eq(0).type("1@test.com");
    cy.get("input").eq(1).type("Test123");
    cy.get("button").eq(1).click();

    cy.url({ timeout: pageChangeTimeout }).should(
      "equal",
      "http://localhost:3000/customer/campaigns",
    );

    cy.visit("http://localhost:3000/fake", { failOnStatusCode: false });

    cy.get("h1").should("have.text", "Oops!").should("be.visible");
    cy.get("p")
      .eq(0)
      .should(
        "have.text",
        "The resource you requested could not be found. Please check the URL and try again.",
      )
      .should("be.visible");
    cy.get("button")
      .eq(2)
      .should("have.text", "Go To Homepage")
      .should("be.visible")
      .should("be.enabled");
  });

  it("redirects to the starting page if you click the Go To Homepage button when logged in", () => {
    cy.visit("http://localhost:3000/login", { timeout: pageChangeTimeout });

    cy.url().should("equal", "http://localhost:3000/login");

    cy.get("input").eq(0).type("1@test.com");
    cy.get("input").eq(1).type("Test123");
    cy.get("button").eq(1).click();

    cy.url({ timeout: pageChangeTimeout }).should(
      "equal",
      "http://localhost:3000/customer/campaigns",
    );

    cy.visit("http://localhost:3000/fake", { failOnStatusCode: false });

    cy.get("button").eq(2).click();

    cy.url({ timeout: pageChangeTimeout }).should(
      "equal",
      "http://localhost:3000/",
    );
  });

  it("can go to the 404 page on a phone", () => {
    cy.viewport(360, 700);

    cy.visit("http://localhost:3000/fake", { failOnStatusCode: false });

    cy.get("h1").should("have.text", "Oops!").should("be.visible");
    cy.get("p")
      .eq(0)
      .should(
        "have.text",
        "The resource you requested could not be found. Please check the URL and try again.",
      )
      .should("be.visible");
    cy.get("button")
      .eq(1)
      .should("have.text", "Go To Homepage")
      .should("be.visible")
      .should("be.enabled");
  });
});
