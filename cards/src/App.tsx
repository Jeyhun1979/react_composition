import Card from './components/CardComponent';
import './App.css';

function App() {
  return (
    <div className="container mt-3">
      <Card>
        <Card.Image src="https://i.postimg.cc/LXc6Xhqf/Saly-1_(1).png" />
        <Card.Body>
          <Card.Title>Card 1</Card.Title>
          <Card.Text>This is the first card</Card.Text>
          <button className="btn btn-primary">Go somewhere</button>
        </Card.Body>
      </Card>

      <Card>
        <Card.Image src="https://via.placeholder.com/150" />
        <Card.Body>
          <Card.Title>Card 2</Card.Title>
          <Card.Text>This is the second card</Card.Text>
          <button className="btn btn-primary">Go somewhere</button>
        </Card.Body>
      </Card>
    </div>
  );
}

export default App;