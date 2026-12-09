//  I talk about this more in sign-in-form.cy.ts, but I don't think this page is the best,
//  that's why I'm calling it temporary.
describe("temporary-starting-page", () => {
  beforeEach(() => {
    cy.visit("http://localhost:3000/");

    cy.url().should("equal", "http://localhost:3000/");
  });

  //  Also why I'm not going to test what's on the page,
  //  just that it can take you to the login form:
  it("takes you to the login form if you click the SIGN IN button", () => {
    cy.get("button")
      .eq(0)
      .should("have.text", "Sign In")
      .should("be.visible")
      .should("be.enabled");

    cy.get("button").eq(0).click();

    cy.url({ timeout: 50000 }).should("equal", "http://localhost:3000/login");
  });

  it("takes you to the login form if you click the SIGN IN button phone", () => {
    cy.viewport(360, 700);

    cy.get("button")
      .eq(0)
      .should("have.text", "Sign In")
      .should("be.visible")
      .should("be.enabled");

    cy.get("button").eq(0).click();

    cy.url({ timeout: 50000 }).should("equal", "http://localhost:3000/login");
  });

  it("won't let you create a campaign if you aren't logged in, instead it redirects you to the Sign In form", () => {
    cy.get("button")
      .eq(1)
      .should("have.text", "Create a campaign")
      .should("be.visible")
      .should("be.enabled");

    cy.get("button").eq(1).click();

    cy.url({ timeout: 50000 }).should("equal", "http://localhost:3000/login");
  });

  it("won't let you create a campaign if you aren't logged in, instead it redirects you to the Sign In form phone", () => {
    cy.viewport(360, 700);

    cy.get("button")
      .eq(1)
      .should("have.text", "Create a campaign")
      .should("be.visible")
      .should("be.enabled");

    cy.get("button").eq(1).click();

    cy.url({ timeout: 50000 }).should("equal", "http://localhost:3000/login");
  });
});
