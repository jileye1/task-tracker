import React from "react";
import { Icon } from "@iconify/react";

class ClickButton extends React.Component {

    render() {
        return (
          <div>
            <button className="button"
              onClick={() => this.props.onClick()}
            >
            <i className="icon">
              <Icon icon={this.props.icon}/>
            </i>
            <span>{this.props.text}</span>
            </button>
          </div>
        );
    }


}


export default ClickButton;
