describe("Testimi per kontratat", () => {
  it("Testimi rreth funksionalitetit per krijimin e kontratave nga pronari", () => {
    cy.visit("http://localhost:5173/");

    cy.get('input[name="email"]').type("arlindKamberi1@ubt-uni.net");
    cy.get('input[name="password"]').type("Arlindi!34444");
    cy.get('button[type="submit"]').click();

    cy.location("pathname", { timeout: 5000 }).should("eq", "/dashboard");

    cy.get('[data-cy="open-sidebar"]').click();
    cy.get('[data-cy="KrijoKontrate"]').click();

    cy.get("body").click("topRight");

    cy.contains("Krijo Kontrate").should("be.visible");
    cy.get('[data-cy="Krijo-Kont"]').first().click();

    cy.get('[data-cy="description"]').type("Kontrate marreveshjeje banesore");
    cy.get('[data-cy="dataFillimit"]').type("2026-12-12");
    cy.get('[data-cy="dataMbarimit"]').type("2027-12-12");

    cy.get('[data-cy="klikoKrijimin"]').click();
  });
});
