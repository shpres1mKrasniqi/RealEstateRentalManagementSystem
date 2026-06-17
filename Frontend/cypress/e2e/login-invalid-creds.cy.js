describe("Testimi i Login", () => {
  it("Testimi i login me kredenciale te pavlefshme per klientin", () => {
    cy.visit("http://localhost:5173/");

    cy.get('input[name="email"]').type("florentbraha00@ubt-uni.net");
    cy.get('input[name="password"]').type("florentBrahaj123");

    cy.get('button[type="submit"]').click();

    cy.url({ timeout: 5000 }).should(
      "include",
      "http://localhost:5173/ClientDashboard",
    );
  });
});
