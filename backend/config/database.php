<?php

class Database
{
    private $host = "localhost";
    private $username = "root";
    private $password = "";
    private $db = "task_manager";

    public $conn;

    public function connect()
    {
        $this->conn = new mysqli(
            $this->host,
            $this->username,
            $this->password,
            $this->db
        );

        if (!$this->conn) {
            die("Database connection failed");
        }

        return $this->conn;
    }
}