<?php

header("Content-Type: application/json");

require_once "../config/database.php";

$database = new Database();
$conn = $database->connect();

$sql = "SELECT 
            tasks.id,
            tasks.title,
            tasks.description,
            tasks.task_status,
            tasks.priority,
            tasks.due_date,
            tasks.user_id,
            users.name AS assigned_member
        FROM tasks
        INNER JOIN users ON tasks.user_id = users.id
        WHERE tasks.status = 'active'
        AND users.status = 'active'
        ORDER BY tasks.id DESC";

$result = $conn->query($sql);

if ($result) {
    $tasks = [];

    while ($row = $result->fetch_assoc()) {
        $tasks[] = $row;
    }

    echo json_encode([
        "status" => true,
        "data" => $tasks
    ]);
} else {
    http_response_code(500);

    echo json_encode([
        "status" => false,
        "message" => "Failed to fetch tasks"
    ]);
}

$conn->close();