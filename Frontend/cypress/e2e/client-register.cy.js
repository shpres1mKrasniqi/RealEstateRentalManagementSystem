describe("Real Estate Testing ", () => {
  it("Funksioni regjistrimit te Client", () => {
    cy.visit("http://localhost:5173/register-client");

    cy.get('input[name="name"]').type("Florent Brahaj");
    cy.get('input[name="profession"]').type("Student");
    cy.get('input[name="email"]').type("florentbrahaj100@ubt-uni.net");
    cy.get('input[name="password"]').type("florentBrahaj123!34444");

    cy.get('button[type="submit"]').click();

    cy.url({ timeout: 5000 }).should("eq", "http://localhost:5173/");
  });
});
