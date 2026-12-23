terraform {
  required_version = ">=1.9, <2.0.0"

  backend "http" {}

  required_providers {
    gitlab = {
      source  = "gitlabhq/gitlab"
      version = "19.6.0"
    }
  }
}

locals {
  project = "corthx/portfolio"
}

provider "gitlab" {
  base_url = "https://gitlab.com"
}

module "project_settings" {
  source  = "gitlab.com/corthx/project-settings/gitlab"
  version = "0.0.12"

  project          = local.project
  name             = "Portfolio"
  description      = "My personal portfolio website"
  topics           = ["nuxtjs", "portfolio", "vuejs"]
  visibility_level = "public"
  # The site's own icon, so the project and the website stay in sync.
  avatar_path = "${path.module}/../../../public/icon-192x192-black.png"
  # The commit convention, which the squash commit takes from the MR title.
  mr_title_template = "<type>: %%{issue_title} #%%{issue_id}"
  standard_badges   = ["pipeline", "release"]

  features = {
    pages    = "enabled"
    releases = "enabled"
    # The site reads its flags from GitLab through the Unleash client.
    feature_flags = "private"
    # Error tracking shows the Sentry issues there.
    monitor = "enabled"
    # Releases hold the built site there, which pages deploys.
    package_registry = "private"
  }
}
