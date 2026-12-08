describe("sign-in-form", () => {
  it("todo", () => {
    cy.visit("http://localhost:3000/login");

    cy.url().should("equal", "http://localhost:3000/login");

    cy.get("h1").should("have.text", "Welcome back!").should("be.visible");
  });
});
