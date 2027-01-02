import React, { useState, useEffect } from "react";
import {
  ListGroup,
  ListGroupItem,
  Container,
  Row,
  Col,
  Button,
  Form,
} from "react-bootstrap";

function App() {
  const [tasks, setTask] = useState(() => {
    const savedTask = localStorage.getItem("tasks");
    return savedTask ? JSON.parse(savedTask) : [];
  });

  const [newTask, setNewTask] = useState("");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (newTask.trim() === "") return;
    setTask([...tasks, { text: newTask, completed: false }]);
    setNewTask(""); // clear the input after adding
  };

  const toggleTask = (index) => {
    const newTasks = tasks.map((task, i) =>
      i === index ? { ...task, completed: !task.completed } : task
    );
    setTask(newTasks);
  };

  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTask(newTasks);
  };

  return (
    <>
      <Container>
        <Row className="justify-content-md-center">
          <Col md="6">
            <h1 className="text-center"> todo list app </h1>
            <Form
              onSubmit={(e) => {
                e.preventDefault();
                addTask();
              }}
            >
              <Form.Group controlId="formNewTask">
                <Form.Control
                  type="text"
                  placeholder="Enter a new task"
                  value={newTask}
                  onChange={(e) => setNewTask(e.target.value)}
                />
              </Form.Group>

              <Button variant="success" type="submit" className="w-100 mt-2">
                Add task
              </Button>
            </Form>

            <ListGroup className="mt-4">
              {tasks.map((task, index) => (
                <ListGroupItem
                  key={index}
                  className="d-flex justify-content-between align-items-center"
                >
                  <span
                    style={{
                      textDecoration: task.completed ? "line-through" : "none",
                    }}
                  >
                    {task.text}
                  </span>
                  <div>
                    <Button
                      variant={task.completed ? "secondary" : "success"}
                      size="sm"
                      onClick={() => toggleTask(index)}
                    >
                      {task.completed ? "undo" : "complete"}
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      className="ms-2"
                      onClick={() => deleteTask(index)}
                    >
                      delete
                    </Button>
                  </div>
                </ListGroupItem>
              ))}
            </ListGroup>
          </Col>
        </Row>
      </Container>
    </>
  );
}

export default App;