describe("Displaying home page", () => {
  beforeEach(() => {
    cy.viewport(1920, 600);
    cy.visit("/");
  });

  context("Profile", () => {
    it("should display profile details", () => {
      cy.getByData("profile").should("be.visible");
    });

    it("should display social links", () => {
      cy.getByData("social-link").should("have.length.gt", 0);
    });

    it("should be sticky on large screens", () => {
      cy.viewport(1050, 700);

      // When dealing with positions checks, Cypress seems to have a hard time
      // eslint-disable-next-line cypress/no-unnecessary-waiting
      cy.wait(500);

      let initialPosition: JQuery.Coordinates;

      cy.getByData("profile").then((el) => {
        initialPosition = el.position();
      });

      cy.scrollTo("bottom", { duration: 50 });

      cy.getByData("profile").should((el) => {
        // Should not be equal because sticky elements have offsets equivalent to the scroll amount
        expect(el.position()).not.deep.equal(initialPosition);
      });
    });
  });

  context("NavBar", () => {
    it("Should move to anchor when clicking on it", () => {
      // When dealing with positions checks, Cypress seems to have a hard time
      // eslint-disable-next-line cypress/no-unnecessary-waiting
      cy.wait(500);

      cy.getByData("anchor-experience").should("be.visible").click();
      cy.hash().should("eq", "#experience");
      cy.getByData("anchor-experience").should("be.visible").should("have.class", "font-bold");
      cy.getByData("anchor-about").should("be.visible").should("not.have.class", "font-bold");
      cy.get("#experience").should(($el) => {
        expect($el[0]?.getBoundingClientRect().top).equal(0);
      });

      cy.getByData("anchor-about").should("be.visible").click();
      cy.hash({ timeout: 10000 }).should("eq", "#about");
      cy.getByData("anchor-about").should("be.visible").should("have.class", "font-bold");
      cy.getByData("anchor-experience").should("be.visible").should("not.have.class", "font-bold");
      cy.get("#about").should(($el) => {
        expect($el[0]?.getBoundingClientRect().top).equal(0);
      });
    });

    it("should highlight the section when moving to it before the page is ready", () => {
      cy.intercept("/_nuxt/*.js", (req) => req.on("response", (res) => void res.setDelay(500)));
      cy.visit("/", {
        onBeforeLoad: ({ document }) => {
          // "interactive" fires before the deferred scripts run.
          document.addEventListener(
            "readystatechange",
            () => document.querySelector<HTMLElement>("[data-test='anchor-experience']")?.click(),
            { once: true },
          );
        },
      });

      cy.getByData("anchor-experience").should("have.class", "font-bold");
      cy.getByData("anchor-about").should("not.have.class", "font-bold");
    });
  });

  context("About", () => {
    it("should display description", () => {
      cy.getByData("about").should("be.visible");
    });
  });

  context("Experiences", () => {
    it("should display experiences", () => {
      cy.getByData("experience").should("have.length.gt", 0);
    });
  });

  context("Projects preview", () => {
    it("should display projects preview", () => {
      cy.getByData("project").should("have.length.gt", 0);
    });

    it("should redirect to projects archive", () => {
      cy.getByData("projects-archive-button").click();

      cy.location("pathname").should("eq", "/projects");
    });
  });

  context("Eyes popup", () => {
    beforeEach(() => {
      cy.wait("@unleash");
    });

    it("should be able to show and hide popup when clicking on it", () => {
      cy.getByData("popup").should(($el) => {
        expect($el[0]?.getBoundingClientRect().right).to.be.at.most(0);
      });

      cy.getByData("eyes").click();
      cy.getByData("popup").should(($el) => {
        expect($el[0]?.getBoundingClientRect().left).to.equal(0);
      });

      cy.getByData("eyes").click();
      cy.getByData("popup").should(($el) => {
        expect($el[0]?.getBoundingClientRect().right).to.be.at.most(0);
      });
    });

    context("Language switcher", () => {
      it("should change language when selecting", () => {
        cy.getByData("eyes").click();

        cy.getByData("lang-en").should("have.attr", "aria-current", "true");
        cy.getByData("lang-fr").should("not.have.attr", "aria-current");

        cy.getByData("lang-fr").click();

        cy.getByData("lang-en").should("not.have.attr", "aria-current");
        cy.getByData("lang-fr").should("have.attr", "aria-current", "true");
        cy.getCookie("i18n_redirected").should("have.property", "value", "fr");
        cy.location("pathname").should("eq", "/fr");
      });

      it("should automatically detect language from cookies", () => {
        cy.setCookie("i18n_redirected", "fr");
        cy.visit("/");
        cy.wait("@unleash");

        cy.getByData("lang-en").should("not.have.attr", "aria-current");
        cy.getByData("lang-fr").should("have.attr", "aria-current", "true");
        cy.getCookie("i18n_redirected").should("have.property", "value", "fr");
        cy.location("pathname").should("eq", "/fr");
      });
    });

    context("Theme switcher", () => {
      it("should change theme when selecting", () => {
        cy.getByData("eyes").click();

        cy.getByData("theme-system").should("have.attr", "aria-pressed", "true");
        cy.getByData("theme-dark").click();
        cy.getByData("theme-dark").should("have.attr", "aria-pressed", "true");
        cy.get("html").should("have.class", "dark");
        cy.getByData("theme-light").click();
        cy.getByData("theme-light").should("have.attr", "aria-pressed", "true");
        cy.get("html").should("have.class", "light");
      });
    });
  });
});
