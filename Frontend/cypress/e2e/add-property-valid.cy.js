describe("Testimi i regjistrimit te pronave", () => {
  it("Add property me te dhena valide", () => {
    cy.visit("http://localhost:5173/");

    cy.get('input[name="email"]').type("arlindKamberi1@ubt-uni.net");
    cy.get('input[name="password"]').type("Arlindi!34444");
    cy.get('button[type="submit"]').click();

    cy.location("pathname", { timeout: 5000 }).should("eq", "/dashboard");

    cy.get('[data-cy="open-sidebar"]').click();
    cy.get('[data-cy="add-property"]').click();

    cy.contains("Add New Property").should("be.visible");

    cy.get('input[name="title"]').type("Shtepi Super luksoze");
    cy.get('textarea[name="description"]').type(
      "Shtepi super luksoze ne Prishtine me kushte perfekte",
    );
    cy.get('input[name="address"]').type("Prishtine, Lakrishte");
    cy.get('input[name="price"]').type("120000");

    cy.get('input[name="image"]').selectFile("cypress/fixtures/shtepia1.webp", {
      force: true,
    });

    cy.get("form").within(() => {
      cy.contains("button", "Add Property").click();
    });

    cy.contains("Add New Property", { timeout: 8000 }).should("not.exist");
  });
});
