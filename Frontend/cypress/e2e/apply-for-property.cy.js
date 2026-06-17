describe("Testimi i Aplikimeve per qera te pronave", () => {
  it("Testimi per aplikim te marrjes me qera te prones nga ana e klientit", () => {
    cy.visit("http://localhost:5173/");

    cy.get('input[name="email"]').type("florentbrahaj100@ubt-uni.net");
    cy.get('input[name="password"]').type("florentBrahaj123!34444");

    cy.get('button[type="submit"]').click();

    cy.url({ timeout: 5000 }).should(
      "include",
      "http://localhost:5173/ClientDashboard",
    );

    cy.get('[data-cy="browse-properties"]').click();

    cy.get('[data-cy^="property-card-7"]').click();

    cy.contains("Apply Now").click();
  });
});
