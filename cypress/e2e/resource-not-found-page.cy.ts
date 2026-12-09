describe("404-page", () => {
  beforeEach(() => {
    cy.visit("http://localhost:3000/");

    cy.url().should("equal", "http://localhost:3000/");
  });

  it("can go to the 404 page if you're logged out", () => {
    cy.visit("http://localhost:3000/fake");
  });
});
