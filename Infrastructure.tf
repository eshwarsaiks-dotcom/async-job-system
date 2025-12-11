###############################
# Infrastructure for Job System
# Providers: Hetzner + Azure
# Note: This IaC is not executed.
###############################

terraform {
  required_providers {
    hcloud = {
      source  = "hetznercloud/hcloud"
      version = "~> 1.45"
    }
    azurerm = {
      source  = "hashicorp/azurerm"
      version = "~> 3.0"
    }
  }

  required_version = ">= 1.3.0"
}

###############################
# Provider Configurations
###############################

provider "hcloud" {
  token = var.hcloud_token
}

provider "azurerm" {
  features {}
}

###############################
# Variables
###############################

variable "hcloud_token" {
  description = "API token for Hetzner Cloud"
  type        = string
}

variable "azure_location" {
  description = "Azure region for OpenAI service"
  type        = string
  default     = "East US"
}

variable "resource_group_name" {
  description = "Name of Azure Resource Group"
  type        = string
  default     = "job-processor-rg"
}

###############################
# Hetzner Cloud Server
###############################

resource "hcloud_server" "app_server" {
  name        = "async-job-server"
  image       = "ubuntu-22.04"
  server_type = "cx21"
  location    = "sin"  # Singapore region
}

###############################
# Azure Resource Group
###############################

resource "azurerm_resource_group" "rg" {
  name     = var.resource_group_name
  location = var.azure_location
}

###############################
# Azure OpenAI Resource
###############################

resource "azurerm_cognitive_account" "openai" {
  name                = "jobai-openai"
  location            = azurerm_resource_group.rg.location
  resource_group_name = azurerm_resource_group.rg.name

  kind     = "OpenAI"
  sku_name = "S0"

  custom_subdomain_name = "jobai-endpoint"
}

###############################
# Outputs
###############################

output "server_ip" {
  value = hcloud_server.app_server.ipv4_address
}

output "azure_openai_endpoint" {
  value = azurerm_cognitive_account.openai.endpoint
}

output "azure_openai_resource_group" {
  value = azurerm_resource_group.rg.name
}
