import React from "react";

class ClickButton extends React.Component {

    render() {
        return (
          <div>
            <button
              onClick={() => this.props.onClick()}
            >
              {this.props.text}
            </button>
          </div>
        );
    }


}


export default ClickButton;
