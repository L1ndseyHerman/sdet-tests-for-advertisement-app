describe("update-a-campaign-page", () => {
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

  it("displays the Edit a Campaign form for the campaign you selected", () => {
    cy.get("table tbody td a").eq(0).should("have.text", "Campaign One");

    cy.get("table tbody td a").eq(0).click();

    cy.url({ timeout: 50000 }).should(
      "equal",
      "http://localhost:3000/customer/campaigns/1",
    );

    cy.get("h1").should("have.text", "Edit campaign").should("be.visible");

    cy.get("h2")
      .eq(0)
      .should(
        "have.text",
        "Make quick adjustments or overhaul your strategy—your campaign, your control",
      )
      .should("be.visible");

    cy.get("p")
      .eq(0)
      .should(
        "have.text",
        "This page allows you to fine-tune your existing campaigns for optimal performance. Update key details, or adjust your Target Demographic and Geo to better reach your audience. Modify your desired Publishers or change target Devices to ensure your ads are displayed where they matter most.",
      )
      .should("be.visible");

    cy.get("h2")
      .eq(1)
      .should("have.text", "Campaign Details")
      .should("be.visible");

    cy.get("input").should("have.length", 12);

    cy.get("label").eq(0).should("have.text", "Name").should("be.visible");
    cy.get("input")
      .eq(0)
      .should("be.enabled")
      .should("have.value", "Campaign One");

    cy.get("label").eq(1).should("have.text", "Budget").should("be.visible");
    cy.get("input").eq(1).should("be.enabled").should("have.value", "1000");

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
    cy.get("[role='combobox']")
      .eq(0)
      .find(".MuiChip-root")
      .should("have.length", 2)
      //  Does the order of these chips matter? I don't think it would?
      .and("contain.text", "Hulu")
      .and("contain.text", "ABC");

    cy.get("label").eq(5).should("have.text", "Devices").should("be.visible");
    cy.get("input").eq(5).should("be.enabled");
    cy.get("[role='combobox']")
      .eq(1)
      .find(".MuiChip-root")
      .should("have.length", 1)
      .and("contain.text", "Web Browser");

    cy.get("h2").eq(2).should("have.text", "Demographic").should("be.visible");

    cy.get("label").eq(6).should("have.text", "Gender").should("be.visible");
    cy.get("input").eq(6).should("be.enabled").should("have.value", "Male");

    cy.get("label").eq(7).should("have.text", "Ages").should("be.visible");
    cy.get("input").eq(7).should("be.enabled");
    cy.get("[role='combobox']")
      .eq(3)
      .find(".MuiChip-root")
      .should("have.length", 1)
      .and("contain.text", "6 yrs - 12 yrs");

    cy.get("h2").eq(3).should("have.text", "Geography").should("be.visible");

    cy.get("label").eq(8).should("have.text", "Country").should("be.visible");
    cy.get("input")
      .eq(8)
      .should("be.enabled")
      .should("have.value", "United States");

    cy.get("label").eq(9).should("have.text", "State").should("be.visible");
    cy.get("input").eq(9).should("be.enabled").should("have.value", "Colorado");

    cy.get("label").eq(10).should("have.text", "City").should("be.visible");
    cy.get("input").eq(10).should("be.enabled").should("have.value", "Parker");

    cy.get("label").eq(11).should("have.text", "Zip Code").should("be.visible");
    cy.get("input").eq(11).should("be.enabled").should("have.value", "80134");

    cy.get("button")
      .eq(4)
      .should("have.text", "Save Campaign")
      .should("be.visible")
      .should("be.enabled");
  });

  //  Could maybe write another test for the second or third campaign,
  //  but let's pretend there's not time.

  it("displays the Edit a Campaign form for the campaign you selected at a phone screen size", () => {
    cy.viewport(360, 700);

    cy.get("table tbody td a").eq(0).should("have.text", "Campaign One");

    cy.get("table tbody td a").eq(0).click();

    cy.url({ timeout: 50000 }).should(
      "equal",
      "http://localhost:3000/customer/campaigns/1",
    );

    cy.get("h1").should("have.text", "Edit campaign").should("be.visible");

    cy.get("h2")
      .eq(0)
      .should(
        "have.text",
        "Make quick adjustments or overhaul your strategy—your campaign, your control",
      )
      .should("be.visible");

    cy.get("p")
      .eq(0)
      .should(
        "have.text",
        "This page allows you to fine-tune your existing campaigns for optimal performance. Update key details, or adjust your Target Demographic and Geo to better reach your audience. Modify your desired Publishers or change target Devices to ensure your ads are displayed where they matter most.",
      )
      .should("be.visible");

    cy.get("h2")
      .eq(1)
      .should("have.text", "Campaign Details")
      .should("be.visible");

    cy.get("input").should("have.length", 12);

    cy.get("label").eq(0).should("have.text", "Name").should("be.visible");
    cy.get("input")
      .eq(0)
      .should("be.enabled")
      .should("have.value", "Campaign One");

    cy.get("label").eq(1).should("have.text", "Budget").should("be.visible");
    cy.get("input").eq(1).should("be.enabled").should("have.value", "1000");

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
    cy.get("[role='combobox']")
      .eq(0)
      .find(".MuiChip-root")
      .should("have.length", 2)
      //  Does the order of these chips matter? I don't think it would?
      .and("contain.text", "Hulu")
      .and("contain.text", "ABC");

    cy.get("label").eq(5).should("have.text", "Devices").should("be.visible");
    cy.get("input").eq(5).should("be.enabled");
    cy.get("[role='combobox']")
      .eq(1)
      .find(".MuiChip-root")
      .should("have.length", 1)
      .and("contain.text", "Web Browser");

    cy.get("h2").eq(2).should("have.text", "Demographic").should("be.visible");

    cy.get("label").eq(6).should("have.text", "Gender").should("be.visible");
    cy.get("input").eq(6).should("be.enabled").should("have.value", "Male");

    cy.get("label").eq(7).should("have.text", "Ages").should("be.visible");
    cy.get("input").eq(7).should("be.enabled");
    cy.get("[role='combobox']")
      .eq(3)
      .find(".MuiChip-root")
      .should("have.length", 1)
      .and("contain.text", "6 yrs - 12 yrs");

    cy.get("h2").eq(3).should("have.text", "Geography").should("be.visible");

    cy.get("label").eq(8).should("have.text", "Country").should("be.visible");
    cy.get("input")
      .eq(8)
      .should("be.enabled")
      .should("have.value", "United States");

    cy.get("label").eq(9).should("have.text", "State").should("be.visible");
    cy.get("input").eq(9).should("be.enabled").should("have.value", "Colorado");

    cy.get("label").eq(10).should("have.text", "City").should("be.visible");
    cy.get("input").eq(10).should("be.enabled").should("have.value", "Parker");

    cy.get("label").eq(11).should("have.text", "Zip Code").should("be.visible");
    cy.get("input").eq(11).should("be.enabled").should("have.value", "80134");

    cy.get("button")
      .eq(4)
      .should("have.text", "Save Campaign")
      .should("be.visible")
      .should("be.enabled");
  });
});
