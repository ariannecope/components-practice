import './App.css';
import PersonCard from './components/PersonCard.jsx';
import QuoteCard from './components/QuoteCard.jsx';
import Button from './components/Button.jsx';

function App() {
  return (
     <div className="cards-background">
      <PersonCard name="Penelope Potter" age={85} occupation="Knitting Instructor" image="https://media.istockphoto.com/id/2216831599/photo/old-grandmother-knits-with-needles-at-home.jpg?s=2048x2048&w=is&k=20&c=cTboMletqZluE-63wsknX53Qa7GUdIqcjnQtN93UeTk="/>
      <PersonCard name="Mother Goose" age={83} occupation="Grandma" image="https://media.istockphoto.com/id/124139615/vector/goose-and-i.jpg?s=2048x2048&w=is&k=20&c=w0vl4AVoENpmHVLyoqHZtappYpf0H41R2kLYM4wc1Bc="/>
      <PersonCard name="Peter Rabbit" age={6} occupation="Cabbage Thief"  image="https://media.istockphoto.com/id/1298295905/vector/watercolor-vintage-cartoon-bunny-rabbit-in-costume-with-gold-pocket-watch.jpg?s=2048x2048&w=is&k=20&c=l2LcFhnqWG_myadBCwVZdKs0Yz7EmyUsrzHtFF-h5Kk="/>
 <QuoteCard
        quote="Knitting is the art of turning yarn into love."
        author="Penelope Potter"
      />
      {/* Add button here */}
      <Button text="Click Me!" />
    </div>
  );
}

export default App;
