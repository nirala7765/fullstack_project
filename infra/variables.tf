variable "aws_region" {
  default = "eu-north-1"
}

variable "project_name" {
  default = "meeting-app"
}

variable "vpc_cidr" {
  default = "10.0.0.0/16"
}

variable "public_subnet_cidrs" {
  default = ["10.0.1.0/24", "10.0.2.0/24"]
}

variable "private_subnet_cidrs" {
  default = ["10.0.101.0/24", "10.0.102.0/24"]
}

variable "availability_zones" {
  default = ["eu-north-1a", "eu-north-1b"]
}

variable "allowed_cidr" {
  default = "10.0.0.0/16" # ECS / ALB traffic
}


//db Varuables

variable "db_name" {
  description = "Name of the PostgreSQL database"
  default     = "meetingdb"  # must start with a letter, only letters/numbers/underscores
}

variable "db_username" {
  description = "Database username"
  default     = "pgadmin"
}

variable "db_password" {
  description = "Database password"
  default     = "YourStrongPassword123!"
  sensitive   = true
}

variable "db_endpoint" {
    description = "Database endpoint"
    default     = "meeting-app-db.crwwmwmckjnw.eu-north-1.rds.amazonaws.com"
    
}
variable "db_port" {
  description = "Database port"
  default     = "5432"
}
