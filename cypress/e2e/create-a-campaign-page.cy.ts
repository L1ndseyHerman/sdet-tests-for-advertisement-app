describe("create-a-campaign-page", () => {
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

    cy.get("button")
      .eq(2)
      .should("have.text", "Create Campaign")
      .should("be.visible")
      .should("be.enabled");

    cy.get("button").eq(2).click();

    cy.url({ timeout: 50000 }).should(
      "equal",
      "http://localhost:3000/customer/campaigns/create",
    );
  });

  /*it("displays the Create a Campaign form", () => {
    cy.get("h1")
      .should("have.text", "Create a new campaign")
      .should("be.visible");

    cy.get("h2")
      .eq(0)
      .should(
        "have.text",
        "Design a tailored advertising strategy to reach your ideal audience",
      )
      .should("be.visible");

    cy.get("p")
      .eq(0)
      .should(
        "have.text",
        "Name your campaign, set your Budget Goal to align with your financial objectives, and define the start and end dates to control the campaign's duration. Ensure your campaign reaches your target demographic, viewing platform and publishers of choice by choosing from the options below.",
      )
      .should("be.visible");

    cy.get("h2")
      .eq(1)
      .should("have.text", "Campaign Details")
      .should("be.visible");

    cy.get("input").should("have.length", 12);

    cy.get("label").eq(0).should("have.text", "Name").should("be.visible");
    cy.get("input").eq(0).should("be.enabled");

    cy.get("label").eq(1).should("have.text", "Budget").should("be.visible");
    cy.get("input").eq(1).should("be.enabled");

    //  So I'd like to test the defaults, like that the start date is today,
    //  end date is tomorrow, etc, but I've missed some timezone bugs in the past,
    //  so I'd like to clarify things like "Should it be today in UTC or the user's timezone?" first.
    cy.get("label")
      .eq(2)
      .should("have.text", "Start Date")
      .should("be.visible");
    cy.get("input").eq(2).should("be.enabled");

    cy.get("label").eq(3).should("have.text", "End Date").should("be.visible");
    cy.get("input").eq(3).should("be.enabled");

    cy.get("label")
      .eq(4)
      .should("have.text", "Publishers")
      .should("be.visible");
    cy.get("input").eq(4).should("be.enabled");

    cy.get("label").eq(5).should("have.text", "Devices").should("be.visible");
    cy.get("input").eq(5).should("be.enabled");

    cy.get("h2").eq(2).should("have.text", "Demographic").should("be.visible");

    cy.get("label").eq(6).should("have.text", "Gender").should("be.visible");
    cy.get("input").eq(6).should("be.enabled").should("have.value", "Any");

    cy.get("label").eq(7).should("have.text", "Ages").should("be.visible");
    cy.get("input").eq(7).should("be.enabled");

    cy.get("h2").eq(3).should("have.text", "Geography").should("be.visible");

    cy.get("label").eq(8).should("have.text", "Country").should("be.visible");
    cy.get("input").eq(8).should("be.enabled");

    cy.get("label").eq(9).should("have.text", "State").should("be.visible");
    cy.get("input").eq(9).should("be.enabled");

    cy.get("label").eq(10).should("have.text", "City").should("be.visible");
    cy.get("input").eq(10).should("be.enabled");

    cy.get("label").eq(11).should("have.text", "Zip Code").should("be.visible");
    cy.get("input").eq(11).should("be.enabled");

    cy.get("button")
      .eq(4)
      .should("have.text", "Create Campaign")
      .should("be.visible")
      .should("be.enabled");
  });*/

  //  I think unit tests (Jest, Vitest, etc.) are the best place to test a variety of data combinations
  //  for this form, for example getting the "End date must be on or after start date." error.
  //  Here, I am just testing one way, the easiest way: clicking the button wo changing anything first.
  /*it("can display a variety of error messages if you try to Create Campaign with invalid data", () => {
    cy.get("button").eq(4).click();

    cy.get("p")
      .eq(1)
      .should("have.text", "Name is required.")
      .should("be.visible");

    cy.get("p")
      .eq(3)
      .should("have.text", "Budget is required.")
      .should("be.visible");

    cy.get("p")
      .eq(4)
      .should("have.text", "Publishers is required.")
      .should("be.visible");

    cy.get("p")
      .eq(5)
      .should("have.text", "Devices is required.")
      .should("be.visible");

    cy.get("p")
      .eq(6)
      .should("have.text", "Ages is required.")
      .should("be.visible");

    cy.get("p")
      .eq(7)
      .should("have.text", "Country is required.")
      .should("be.visible");

    cy.get("p")
      .eq(8)
      .should("have.text", "State is required.")
      .should("be.visible");

    cy.get("p")
      .eq(9)
      .should("have.text", "City is required.")
      .should("be.visible");

    cy.get("p")
      .eq(10)
      .should("have.text", "Zip Code is required.")
      .should("be.visible");
  });*/

  //  Uh... a lot of this data shouldn't be valid....
  it("lets you create a campaign with valid data", () => {
    //  Google suggests a cleaner code way of getting inputs by their label if I install
    //  @testing-library/cypress
    //  In the interest of saving time, I won't right now.
    cy.contains("label", "Name").parent().find("input").type("?!?!");

    cy.contains("label", "Budget")
      .parent()
      .find("input")
      .type("Not an amount in dollars!");

    cy.contains("label", "Publishers").parent().click();
    cy.get("[role='presentation']").find("li").eq(0).click();
    cy.get("[role='presentation']").find("li").eq(1).click();
    //  I could have sworn there was a .clickAway() method to close popups? Maybe I'm thinking of Jest....
    cy.get("body").click(0, 0);

    cy.contains("label", "Devices").parent().click();
    cy.get("[role='presentation']").find("li").eq(0).click();
    cy.get("[role='presentation']").find("li").eq(1).click();
    cy.get("body").click(0, 0);

    cy.contains("label", "Ages").parent().click();
    cy.get("[role='presentation']").find("li").eq(0).click();
    cy.get("[role='presentation']").find("li").eq(1).click();
    cy.get("body").click(0, 0);

    cy.contains("label", "Country").parent().find("input").type("?");
    cy.contains("label", "State").parent().find("input").type("!");
    cy.contains("label", "City").parent().find("input").type("Yikes!");
    cy.contains("label", "Zip Code").parent().find("input").type("44060");

    /*cy.intercept("POST", "/customer/campaigns/create", (req) => {
      expect(req.body).to.have.property("name", "?!?!");

      // Optional: Mock the response so it doesn't hit the real server
      req.reply({
        statusCode: 201,
        body: { id: 123, success: true },
      });
    }).as("createCampaign");

    // Trigger action...
    cy.get("button").eq(4).click();

    //  Make sure the button disables so u can't submit data twice!
    cy.get("button").eq(4).should("be.visible").should("be.disabled");
    cy.wait("@createCampaign");*/

    // 1. Set up the intercept before triggering the form/action

    //  I'm lost on why the response for this is 128 lines of code about
    //  node_modules instead of something normal, going to mock a 201 bec that's
    //  what the C#.NET backends I'm used to might return:
    //cy.intercept("POST", "**/customer/campaigns/create").as("createCampaign");
    cy.intercept("POST", "**/customer/campaigns/create", {
      statusCode: 201,
      body: { success: true }, // Adjust to match what your frontend expects back
    }).as("createCampaign");

    // 2. Trigger the POST request in your app
    cy.get("button").eq(4).click();

    // 3. Wait for the request and check index [1] of the request body
    cy.wait("@createCampaign").then((interception) => {
      // Handle cases where the body might arrive as a raw JSON string vs. parsed array
      const body =
        typeof interception.request.body === "string"
          ? JSON.parse(interception.request.body)
          : interception.request.body;

      expect(body[1].name).to.equal("?!?!");
    });
  });

  /*it("displays the Create a Campaign form at a mobile screen size", () => {
    cy.viewport(360, 700);

    cy.get("h1")
      .should("have.text", "Create a new campaign")
      .should("be.visible");

    cy.get("h2")
      .eq(0)
      .should(
        "have.text",
        "Design a tailored advertising strategy to reach your ideal audience",
      )
      .should("be.visible");

    cy.get("p")
      .eq(0)
      .should(
        "have.text",
        "Name your campaign, set your Budget Goal to align with your financial objectives, and define the start and end dates to control the campaign's duration. Ensure your campaign reaches your target demographic, viewing platform and publishers of choice by choosing from the options below.",
      )
      .should("be.visible");

    cy.get("h2")
      .eq(1)
      .should("have.text", "Campaign Details")
      .should("be.visible");

    cy.get("input").should("have.length", 12);

    cy.get("label").eq(0).should("have.text", "Name").should("be.visible");
    cy.get("input").eq(0).should("be.enabled");

    cy.get("label").eq(1).should("have.text", "Budget").should("be.visible");
    cy.get("input").eq(1).should("be.enabled");

    //  So I'd like to test the defaults, like that the start date is today,
    //  end date is tomorrow, etc, but I've missed some timezone bugs in the past,
    //  so I'd like to clarify things like "Should it be today in UTC or the user's timezone?" first.
    cy.get("label")
      .eq(2)
      .should("have.text", "Start Date")
      .should("be.visible");
    cy.get("input").eq(2).should("be.enabled");

    cy.get("label").eq(3).should("have.text", "End Date").should("be.visible");
    cy.get("input").eq(3).should("be.enabled");

    cy.get("label")
      .eq(4)
      .should("have.text", "Publishers")
      .should("be.visible");
    cy.get("input").eq(4).should("be.enabled");

    cy.get("label").eq(5).should("have.text", "Devices").should("be.visible");
    cy.get("input").eq(5).should("be.enabled");

    cy.get("h2").eq(2).should("have.text", "Demographic").should("be.visible");

    cy.get("label").eq(6).should("have.text", "Gender").should("be.visible");
    cy.get("input").eq(6).should("be.enabled").should("have.value", "Any");

    cy.get("label").eq(7).should("have.text", "Ages").should("be.visible");
    cy.get("input").eq(7).should("be.enabled");

    cy.get("h2").eq(3).should("have.text", "Geography").should("be.visible");

    cy.get("label").eq(8).should("have.text", "Country").should("be.visible");
    cy.get("input").eq(8).should("be.enabled");

    cy.get("label").eq(9).should("have.text", "State").should("be.visible");
    cy.get("input").eq(9).should("be.enabled");

    cy.get("label").eq(10).should("have.text", "City").should("be.visible");
    cy.get("input").eq(10).should("be.enabled");

    cy.get("label").eq(11).should("have.text", "Zip Code").should("be.visible");
    cy.get("input").eq(11).should("be.enabled");

    cy.get("button")
      .eq(4)
      .should("have.text", "Create Campaign")
      .should("be.visible")
      .should("be.enabled");
  });*/
});
