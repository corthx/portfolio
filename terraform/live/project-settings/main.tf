terraform {
  required_version = ">=1.9, <2.0.0"

  backend "http" {}

  required_providers {
    gitlab = {
      source  = "gitlabhq/gitlab"
      version = "19.7.0"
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

# The release job creates its tag with the rights of the user who triggered the
# pipeline, which is the Renovate bot, a Developer, when it automerges.
resource "gitlab_tag_protection" "release" {
  project             = local.project
  tag                 = "*.*.*"
  create_access_level = "developer"
}
