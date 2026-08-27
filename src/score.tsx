import './css/App.css'
import React from "react";

interface Props { score: number, answeredQuestions: number }

class score extends React.Component<Props> {

    constructor(props: Props) {
    super(props)
    }

    render() {    return (
         <>
         <div>
         {this.props.answeredQuestions < 6 && this.props.answeredQuestions > 0 &&
        <><div className={this.props.score && this.props.score > 10 ? "score-high" : "score-low"}
                    data-testid="score">
                    Your score is: {this.props.score}
                </div><div>{(this.props.score < 10 && this.props.score != 0) ? "Keep trying!" : "Great job!"}</div></>
        }
        {this.props.answeredQuestions === 6 && <><h1>Your final score is {this.props.score}</h1>
        <button data-testid="restart-button">Restart Game</button>
        <button data-testid="previous-scores-button">view previous scores</button>    
        </>}
        </div>
        
        </>
    )
    
}
}

export default score