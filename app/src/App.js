import React,{useState,useEffect} from 'react'
import {ListGroup,ListGroupItem,Container,Row,Col,Button,Form} from 'react-bootstrap'

function App() {
  const [tasks,setTask]= useState(()=>{
    const savedTask=localStorage.getItem('tasks');
    return savedTask?JSON.parse(savedTask):[];
  })

  const [newTask,setNewTask]=useState('')
  
  useEffect(()=>{
    localStorage.setItem('tasks',JSON.stringify(tasks))
  },[tasks])


  const addTask=()=>{
    if(newTask.trim()==='') return;
    setTask([...tasks,{text:newTask,completed:false}])
  }

  const toggleTask=(index)=>{
    const newTasks=[...tasks];
    newTasks[index].completed=!newTasks[index].completed,
    setTask(newTask)
  }

  const deleteTask=(index)=>{
   const newTasks=tasks.filter((_,i)=>i!==index)
   setTask(newTask)
  
  }
  return (
    <>
    <Container>
      <Row className='justifiy-content-md-center'>
        <Col md="6">
        <h1 className='text-center'> todo list app </h1>        
        <Form onSubmit={(e)=>{e.preventDefault();addTask();}}>
          <Form.Group controlId='formNewTask'>
              <Form.Control
              type='text'
              placeholder='Enter a new task'
              value={newtask}
              onChange={(e)=>setNewTask(e.target.value)}>
              </Form.Control>
          </Form.Group>

          <Button variant='success' type='submit' className='w-100'>Add task</Button>
        </Form>
        
        <ListGroup className='mt-4'>
          {tasks.map((task,index)=>{
            <ListGroupItem key={index} className='d-flex justify-content-between align-items-center'>
              <span 
              style={{textdecoration:tasks,completed?'line-through':none}>
              {tasks.text}
              </span>
              <div>
                <Button variant={task.completed?'secondary':'success'} size='sm' onClick={()=>toggleTask(index)} className='mt-2'>
                  {task.completed?"undo":'complete'}
                </Button>
                <Button variant='denger' size='sm' onClick={()=>deleteTask(index)}>
                  delete
                </Button>
              </div>
            </ListGroupItem>
          })}
        </ListGroup>
        
        </Col>

      </Row>





    </Container>
    
    
    
    </>
  )
}

export default App