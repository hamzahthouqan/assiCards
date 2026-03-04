import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Carousel, Container } from 'react-bootstrap';
import StudentCard from './components/StudentCard';

function App() {
  const students = [
    {
      id: '1',
      name: 'ahmad',
      image: '/img/ahmad.jpeg'
    },
    {
      id: '2',
      name: 'hamzaimg',
      image: '/img/hamzaimg.jpeg'
    },
    {
      id: '3',
      name: 'lele',
      image: '/img/lele.jpeg'
    }
  ];

  return (
    <Container className="py-5">
      <h1 className="text-center mb-5">Student Information Carousel</h1>
      <Carousel interval={null} className="bg-light p-5 rounded shadow">
        {students.map((student) => (
          <Carousel.Item key={student.id}>
            <StudentCard student={student} />
          </Carousel.Item>
        ))}
      </Carousel>
    </Container>
  );
}

export default App;
