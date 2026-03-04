import React, { useState } from 'react';
import { Card } from 'react-bootstrap';
import Counter from './Counter';

const StudentCard = ({ student }) => {
    const [count, setCount] = useState(0);

    const handleIncrement = () => {
        setCount(prevCount => prevCount + 1);
    };

    return (
        <Card className="mx-auto" style={{ width: '18rem', marginBottom: '20px' }}>
            <Card.Img variant="top" src={student.image} alt={student.name} style={{ height: '200px', objectFit: 'cover' }} />
            <Card.Body>
                <Card.Title>{student.name}</Card.Title>
                <Card.Text>
                    ID: {student.id}
                </Card.Text>
                <Card.Text className="font-weight-bold">
                    Count: {count}
                </Card.Text>
                <Counter onIncrement={handleIncrement} />
            </Card.Body>
        </Card>
    );
};

export default StudentCard;
