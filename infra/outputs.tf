output "db_endpoint" {
  value = aws_db_instance.postgres.endpoint
}

output "db_port" {
  value = aws_db_instance.postgres.port
}

output "backend_sg_id" {
  value = aws_security_group.backend_sg.id
}
