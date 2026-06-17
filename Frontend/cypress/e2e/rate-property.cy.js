describe("Testimi i nenshkrimit te kontrates", () => {
  it("Testimi i nenshkrimit te kontrates nga klienti pas krijimit te saj nga pronari", () => {
    cy.visit("http://localhost:5173/");

    cy.get('input[name="email"]').type("florentbrahaj100@ubt-uni.net");
    cy.get('input[name="password"]').type("florentBrahaj123!34444");

    cy.get('button[type="submit"]').click();

    cy.url({ timeout: 5000 }).should(
      "include",
      "http://localhost:5173/ClientDashboard",
    );

    cy.get('[data-cy="browse-properties"]').click();

    cy.get('[data-cy="rate-this-property"]').first().click();

    cy.get('[ data-cy="your-review"]').type(
      "Prone shume e pershtatshme dhe adekuate per banim",
    );

    cy.get('[data-cy="submit-review"]').click();
  });
});
