import './css/App.css' 
import React from "react";
import Score from './score';
import { options } from './data/questions.ts'

interface Props {}

class challenges extends React.Component<Props, { radioSelected: boolean[], score: number, questionCount: number}> {
  constructor(props: Props) {
    super(props)
    this.state = { radioSelected: [false,false,false], 
                   score: 0, 
                   questionCount: 0 }
  }
   
  
  render() {

    const randomFactor = Math.floor(Math.random() * 3);


    const randomIndex = Math.floor(Math.random() * options.questions.length);
    //console.log(this.state.radioSelected)
    return (
      <>
        <div className="card" data-testid="challenge">
          
          {/* <form> */}
            {this.state.questionCount < 6 &&
              <>
            <h3 data-testid="question-title">If you were president how would you handle this situation</h3>
          <div>
            <p data-testid="question">{options.questions[randomIndex].question}</p>
             </div>
               {options.questions[randomIndex].options.map((issue, index) => (
               <div>        
                <div key={index} className='questions'>
                  <input type="radio" 
                         key={index} 
                         data-testid={`option-${index}-radiobutton`} 
                         name="question" 
                         aria-selected={this.state.radioSelected[index]} 
                         checked={this.state.radioSelected[index]}
                         onClick={() => {this.setState(
                                        {radioSelected: this.state.radioSelected.map((v,i) => i === index ? true : false),
                                         score: issue.score+this.state.score + randomFactor,
                                         questionCount: this.state.questionCount + 1,
                                         });
                                         //alert(`You have answered ${this.state.questionCount + 1} questions.`);
                                         console.log(this.state.radioSelected);
                                         console.log("radomIndex "+randomIndex);
                                         //console.log(this.state.questionCount);
                                         //console.log("value of v" + v);
                                         //randomIndex = Math.floor(Math.random() * options.questions.length);
                                        }
                                  }  
                                                 onLoad={() => {
                          console.log("Radio button loaded");
                        }} 
                        // onChange={() => {
                        //   console.log("Radio button changed");
                        //   this.setState(
                        //                           {radioSelected: Array(options.questions[randomIndex].options.length).fill(false)}
                        //                           )
                        // }}   
                               onSubmit={() => {
                          console.log("Radio button submitted");
                        }} 
                   />
                
                  
                  <label  className='questions'
                         htmlFor="question"
                         data-testid={`option-${index}-label`} > {issue.option} </label>  
                </div>       
               </div>
              ))}
              </>}
                  {/* <button  onClick={() => {this.setState(
                                        {radioSelected: this.state.radioSelected.map((v,i) => i === index ? true : false),
                                         score: issue.score+this.state.score + randomFactor,
                                         questionCount: this.state.questionCount + 1,
                                         });
                                         //alert(`You have answered ${this.state.questionCount + 1} questions.`);
                                         console.log(this.state.radioSelected);
                                         console.log("radomIndex "+randomIndex);
                                         //console.log(this.state.questionCount);
                                         //console.log("value of v" + v);
                                         //randomIndex = Math.floor(Math.random() * options.questions.length);
                                        }
                                  }>
                    Next question
                  </button> */}
            <Score score={this.state.score} answeredQuestions={this.state.questionCount}/>
          {/* </form> */}
        </div>
        
      </>
    )
  }
}

export default challenges