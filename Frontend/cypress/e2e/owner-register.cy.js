describe("Real Estate Registration Testing ", () => {
  it("Funksioni regjistrimit te Pronarit", () => {
    cy.visit("http://localhost:5173/register-owner");

    cy.get('input[name="name"]').type("Arlind Kamberi");
    cy.get('input[name="company"]').type("Viral Real Estate");
    cy.get('input[name="email"]').type("arlindKamberi1@ubt-uni.net");
    cy.get('input[name="password"]').type("Arlindi!34444");

    cy.get('button[type="submit"]').click();

    cy.url({ timeout: 5000 }).should("eq", "http://localhost:5173/");
  });
});
