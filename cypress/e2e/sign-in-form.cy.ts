describe("sign-in-form", () => {
  beforeEach(() => {
    //  So the UI seems a bit weird, I don't like how there is a "CREATE A CAMPAIGN" button
    //  as though you can do that before logging in. Thankfully it doesn't let you and
    //  redirects to the login instead, but don't think you should have to click that or the
    //  login button to get to the login form, I think the login form should be the only thing
    //  available before logging in, like how we do it in ShiftKey's ScheduleX app:
    //  https://schedule.onshift.com/
    //  , so I'm going to redirect there like that's what it does:
    cy.visit("http://localhost:3000/login");

    cy.url().should("equal", "http://localhost:3000/login");
  });

  it("displays the Sign In form", () => {
    cy.get("h1").should("have.text", "Welcome back!").should("be.visible");
    cy.get("h2")
      .should("have.text", "Please sign in to continue")
      .should("be.visible");

    cy.get("label").should("have.length", 2);
    cy.get("input").should("have.length", 2);

    cy.get("label").eq(0).should("have.text", "Username").should("be.visible");
    cy.get("input").eq(0).should("be.enabled");

    cy.get("label").eq(1).should("have.text", "Password").should("be.visible");
    cy.get("input").eq(1).should("be.enabled");

    //  "I forgot my password" seems to be an unfinished feature
    //  since it just goes back to /login? Ideally, that should be hidden
    //  behind a LaunchDarkly flag until it's done,
    //  or if you guys don't use LaunchDarkly or another feature flag tool,
    //  then at least have the component commented-out on the login form until it's ready.
    //  I'm not going to test the link's presence,
    //  since I don't think it should even be visible yet.

    /*cy.get("a")
      .eq(2)
      .should("have.text", "I forgot my password")
      .should("be.visible");*/

    cy.get("button")
      .eq(1)
      .should("have.text", "Sign In")
      .should("be.visible")
      .should("be.enabled");
  });

  it("lets you login with a username and password that exist in the database", () => {
    cy.get("input").eq(0).type("1@test.com");
    cy.get("input").eq(1).type("Test123");
    cy.get("button").eq(1).click();

    //  Make sure the button disables so u can't submit data twice!
    cy.get("button").eq(1).should("be.visible").should("be.disabled");

    //  The page was taking awhile to change, at least on my slow laptop.
    //  It was taking about 20000 - 25000, so I made the timeout double that
    //  in hopes that the test would never flaky fail.
    //  I'm not sure if there's a better way to do this than a hardcoded number?
    cy.url({ timeout: 50000 }).should(
      "equal",
      "http://localhost:3000/customer/campaigns",
    );
  });

  //  Could be nice to test the another good username, but let's pretend there's not time.

  const errorMessageTimeout = 20000;

  it("doesn't let you login with a username that's incorrect", () => {
    cy.get("input").eq(0).type("3@test.com");
    cy.get("input").eq(1).type("Test123");
    cy.get("button").eq(1).click();

    //  This was also a bit slow but not as much, going with 20000:
    cy.contains("Username or password is incorrect.", {
      timeout: errorMessageTimeout,
    }).should("be.visible");
  });

  it("doesn't let you login with a password that's incorrect", () => {
    cy.get("input").eq(0).type("1@test.com");
    cy.get("input").eq(1).type("1");
    cy.get("button").eq(1).click();

    cy.contains("Username or password is incorrect.", {
      timeout: errorMessageTimeout,
    }).should("be.visible");
  });

  it("can display additional error messages", () => {
    cy.get("button").eq(1).click();

    cy.get("p", { timeout: 50000 })
      .eq(0)
      .should("have.text", "Username is required.")
      .should("be.visible");

    cy.get("p", { timeout: 50000 })
      .eq(1)
      .should("have.text", "Password is required.")
      .should("be.visible");
  });

  //  There is more I could test error message-wise.
  //  I could test that if only one input is empty,
  //  it only shows the error for that one.
  //  I think a unit test might be a better place for small details like that though.
  //  I also noticed some email regex error that can show on the username input.
  //  I'm not that concerned about an email regex on a login form though,
  //  I'd be more concerned about it on a signup form,
  //  where I would hope the password input would have a regex as well.

  it("looks good at a phone screen size too", () => {
    //  Ok, so at ShiftKey, someone did a survey and our customers usually use
    //  either a computer or a phone, not tablets so much. Our UX/UI
    //  designer says to support modern phone sizes, the smallest of which are
    //  Samsung phones at 360px wide. Something about really old iPhones are 320px wide,
    //  but it's ok to not support them. So I do a basic test to make sure each screen
    //  looks alright at a phone size. Maybe more if the phone layout is supposed
    //  to look way different than desktop on that page.

    //  Speaking of which, this page doesn't look the prettiest at this size, with the inputs,
    //  button and some text touching the edges of the screen horizontally.
    //  I'd recommend adding a little margin-left/right or padding-left/right,
    //  just like 20px or something. Maybe also center "Please sign in to continue"
    //  and let "I forgot my password" and the "SIGN IN" button be on their own lines
    //  instead of flexed left and right.
    cy.viewport(360, 700);

    cy.get("h1").should("have.text", "Welcome back!").should("be.visible");
    cy.get("h2")
      .should("have.text", "Please sign in to continue")
      .should("be.visible");

    cy.get("label").should("have.length", 2);
    cy.get("input").should("have.length", 2);

    cy.get("label").eq(0).should("have.text", "Username").should("be.visible");
    cy.get("input").eq(0).should("be.enabled");

    cy.get("label").eq(1).should("have.text", "Password").should("be.visible");
    cy.get("input").eq(1).should("be.enabled");

    cy.get("button")
      .eq(1)
      .should("have.text", "Sign In")
      .should("be.visible")
      .should("be.enabled");
  });
});
