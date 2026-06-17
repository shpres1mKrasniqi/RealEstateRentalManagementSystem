describe("Testimi i Menaxhimit te aplikimeve nga Pronari", () => {
  it("Testimi per pranimin e aplikimeve nga pronari qe kane kryer klientet", () => {
    cy.visit("http://localhost:5173/");

    cy.get('input[name="email"]').type("arlindKamberi1@ubt-uni.net");
    cy.get('input[name="password"]').type("Arlindi!34444");
    cy.get('button[type="submit"]').click();

    cy.location("pathname", { timeout: 5000 }).should("eq", "/dashboard");

    cy.get('[data-cy="open-sidebar"]').click();
    cy.get('[data-cy="applications"]').click();

    cy.get("body").click("topRight");

    cy.contains("Accept").should("be.visible");
    cy.get('[data-cy="accept-property-application"]').first().click();
  });
}); //testimi i aplikimeve
