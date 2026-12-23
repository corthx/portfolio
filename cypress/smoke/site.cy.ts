// Runs on production: a failure rolls the release back. Don't rely on feature flags.
describe("Smoke tests", () => {
  for (const { lang, home, projects } of [
    { lang: "en", home: "/", projects: "/projects/" },
    { lang: "fr", home: "/fr/", projects: "/fr/projets/" },
  ]) {
    context(`In ${lang}`, () => {
      it("should display the home page", () => {
        cy.visit(home);

        cy.get("html").should("have.attr", "lang", lang);
        cy.getByData("profile").should("be.visible");
        cy.getByData("about").should("be.visible");
        cy.getByData("experience").should("have.length.gt", 0);
        cy.getByData("project").should("have.length.gt", 0);
      });

      it("should display the projects archive", () => {
        cy.visit(projects);

        cy.get("html").should("have.attr", "lang", lang);
        cy.get("tbody tr").should("have.length.gt", 0);
      });
    });
  }

  it("should highlight the section in the navigation when moving to it", () => {
    cy.viewport(1920, 600);
    cy.visit("/");

    cy.getByData("anchor-experience").click();
    cy.getByData("anchor-experience").should("have.class", "font-bold");
  });
});
