describe("Testimi i Login", () => {
  it("Testimi i login me kredenciale te vlefshme per klientin", () => {
    cy.visit("http://localhost:5173/");

    cy.get('input[name="email"]').type("florentbrahaj100@ubt-uni.net");
    cy.get('input[name="password"]').type("florentBrahaj123!34444");

    cy.get('button[type="submit"]').click();

    cy.url({ timeout: 5000 }).should(
      "include",
      "http://localhost:5173/ClientDashboard",
    );
  });
});
