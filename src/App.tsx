
import './css/App.css'
import Challenges from './challenges';
import React from "react";

class App extends React.Component<{}, { enteredName: boolean, name: string }> {
   constructor(props: any) {
     super(props)
     this.state = { enteredName: false, name: "" }
   }
  
  

  render() {
    const nameButton = () => (
      <>
       <p data-testid="date" id="game-title">{`Hello future Mr President today is ${currentDate.toDateString()}`}</p>
      <p data-testid="name-prompt">
        {!this.state.name && `Please type your name to start the game. As you type, 
        your name will appear and when you press the button the game will begin.`}</p>
       
        <p data-testid="greeting">
          {this.state.name &&`Welcome Mr President ${this.state.name}. This is a simple game with questions to measure 
          how good of a future president you could be. You will be given 5 questions about current events and you will 
          have to choose a posible action you would chose. Each answer is worth points. 
          As you answer the questions you can see your score. At the end of the 5 question your total score will be displayed. Good luck!`}</p>
        <input value={this.state.name} 
               onChange={(e) => this.setState({ name: e.target.value })} 
               placeholder="Enter name" 
               data-testid="name-input"
               key="name-input"/>
        
        <p>
        <div>
          <button onClick={() => this.setState({ enteredName: true })}
                  data-testid="name-button">
          Click to begin the game 
        </button>
        
        </div>
        </p>
      </>
    );
    const currentDate = new Date();
    
    return (
      <>
        <div className="my-picture"></div>
        {this.state.enteredName === false && nameButton()} 
        <div className="card"> 
          {this.state.enteredName === true && <Challenges/>}
        </div>
      </>
    )
  }
}

export default App
