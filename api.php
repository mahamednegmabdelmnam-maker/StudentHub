<?php
// REST-like JSON endpoint for fetching, adding, and deleting student records
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS");

require_once "db.php";

$method = $_SERVER['REQUEST_METHOD'];

// GET: Retrieve all students including grade and attendance
if ($method === 'GET') {
    $sql = "SELECT id, name, department, course, grade, attendance, photo, created_at FROM students ORDER BY id DESC";
    $result = $conn->query($sql);
    $students = [];

    if ($result && $result->num_rows > 0) {
        while ($row = $result->fetch_assoc()) {
            $students[] = $row;
        }
    }

    echo json_encode($students);

// POST: Add a new student record including grade
} elseif ($method === 'POST') {
    $name = trim($_POST['name'] ?? '');
    $department = trim($_POST['department'] ?? '');
    $course = trim($_POST['course'] ?? '');
    $grade = trim($_POST['grade'] ?? 'N/A');
    $attendance = trim($_POST['attendance'] ?? 'Present');
    $photoPath = "";

    // Optional photo upload handling
    if (isset($_FILES['photo']) && $_FILES['photo']['error'] === UPLOAD_ERR_OK) {
        $uploadDir = "uploads/";
        if (!is_dir($uploadDir)) {
            mkdir($uploadDir, 0777, true);
        }
        $fileName = time() . "_" . basename($_FILES['photo']['name']);
        $targetFile = $uploadDir . $fileName;
        if (move_uploaded_file($_FILES['photo']['tmp_name'], $targetFile)) {
            $photoPath = $targetFile;
        }
    }

    if ($name !== '' && $department !== '' && $course !== '') {
        $stmt = $conn->prepare("INSERT INTO students (name, department, course, grade, attendance, photo) VALUES (?, ?, ?, ?, ?, ?)");
        $stmt->bind_param("ssssss", $name, $department, $course, $grade, $attendance, $photoPath);

        if ($stmt->execute()) {
            echo json_encode(["success" => true, "id" => $stmt->insert_id]);
        } else {
            echo json_encode(["success" => false, "error" => $stmt->error]);
        }
        $stmt->close();
    } else {
        echo json_encode(["success" => false, "error" => "Missing required fields"]);
    }

// DELETE: Remove student record by ID
} elseif ($method === 'DELETE') {
    $id = intval($_GET['id'] ?? 0);
    if ($id > 0) {
        $stmt = $conn->prepare("DELETE FROM students WHERE id = ?");
        $stmt->bind_param("i", $id);
        if ($stmt->execute()) {
            echo json_encode(["success" => true]);
        } else {
            echo json_encode(["success" => false, "error" => $stmt->error]);
        }
        $stmt->close();
    } else {
        echo json_encode(["success" => false, "error" => "Invalid ID"]);
    }
}

$conn->close();
?>